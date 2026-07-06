import React, { useRef, useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Card } from '../../../design-system/Card';
import { Button } from '../../../design-system/Button';
import { AddressForm } from '../components/AddressForm';
import { CardPaymentForm, CardFormErrors, CardFormValues } from '../components/CardPaymentForm';
import { CartSummary } from '../../cart/components/CartSummary';
import { useCartStore } from '../../cart/store/useCartStore';
import { useRestaurantStore } from '../../restaurants/store/useRestaurantStore';
import { useOrderStore } from '../../orders/store/useOrderStore';
import {
  validateAddress,
  validateCardholderName,
  validateCardExpiry,
  validateCardNumber,
  validateCVV,
  detectCardBrand,
} from '../../../utils/validation';
import { formatCurrency } from '../../../utils/formatting';
import { orderNotifications } from '../../../services/notifications';
import { simulateOrderProgress } from '../../../services/statusSimulator';
import { toast } from '../../../design-system/toastStore';

export function CheckoutScreen() {
  const navigation = useNavigation<any>();
  const { colors, spacing, radii } = useTheme();
  const insets = useSafeAreaInsets();

  const items = useCartStore((s) => s.items);
  const restaurantId = useCartStore((s) => s.restaurantId);
  const restaurantName = useCartStore((s) => s.restaurantName);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const restaurant = useRestaurantStore((s) => s.restaurants.find((r) => r.id === restaurantId));
  const placeOrder = useOrderStore((s) => s.placeOrder);

  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [addressError, setAddressError] = useState<string | null>(null);
  const [card, setCard] = useState<CardFormValues>({ cardholderName: '', cardNumber: '', expiry: '', cvv: '' });
  const [cardErrors, setCardErrors] = useState<CardFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitLock = useRef(false);

  const deliveryFee = restaurant?.deliveryFee ?? 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    // Belt-and-suspenders: ref lock is synchronous (guards the very first re-render
    // frame before React state updates), state drives the UI's disabled/loading look.
    if (submitLock.current || isSubmitting) return;

    if (items.length === 0) {
      toast.warning('Your cart is empty', 'Add items before placing an order.');
      return;
    }

    const addressResult = validateAddress(address);
    if (!addressResult.valid) {
      setAddressError(addressResult.error ?? 'Please enter a valid address.');
    } else {
      setAddressError(null);
    }

    const brand = detectCardBrand(card.cardNumber);
    const nameResult = validateCardholderName(card.cardholderName);
    const numberResult = validateCardNumber(card.cardNumber);
    const expiryResult = validateCardExpiry(card.expiry);
    const cvvResult = validateCVV(card.cvv, brand);
    const nextCardErrors: CardFormErrors = {
      cardholderName: nameResult.valid ? null : nameResult.error,
      cardNumber: numberResult.valid ? null : numberResult.error,
      expiry: expiryResult.valid ? null : expiryResult.error,
      cvv: cvvResult.valid ? null : cvvResult.error,
    };
    setCardErrors(nextCardErrors);

    const isCardValid = nameResult.valid && numberResult.valid && expiryResult.valid && cvvResult.valid;
    if (!addressResult.valid || !isCardValid) return;

    submitLock.current = true;
    setIsSubmitting(true);

    const fullAddress = notes.trim().length > 0 ? `${address.trim()} (Note: ${notes.trim()})` : address.trim();
    const cardDigits = card.cardNumber.replace(/\D/g, '');

    // Simulated network latency so the loading state and duplicate-tap guard are visibly meaningful.
    setTimeout(() => {
      const order = placeOrder({
        restaurantId: restaurant?.id ?? items[0].restaurantId,
        restaurantName: restaurantName ?? 'Restaurant',
        restaurantImageUrl: restaurant?.imageUrl ?? '',
        items,
        subtotal,
        deliveryFee,
        total,
        deliveryAddress: fullAddress,
        payment: { brand, last4: cardDigits.slice(-4) },
      });

      submitLock.current = false;
      setIsSubmitting(false);

      if (!order) {
        toast.danger('Could not place order', 'Please try again in a moment.');
        return;
      }

      clearCart();
      orderNotifications.placed(order.restaurantName);
      simulateOrderProgress(order.id);
      navigation.replace('OrderTracking', { orderId: order.id });
    }, 700);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.md,
          paddingTop: insets.top + spacing.sm,
          paddingHorizontal: spacing.lg,
          paddingBottom: spacing.md,
        }}
      >
        <Ionicons name="arrow-back" size={22} color={colors.textPrimary} onPress={() => navigation.goBack()} />
        <Text variant="h2">Checkout</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.huge }}>
        <Card>
          <Text variant="h3" style={{ marginBottom: spacing.md }}>
            Order summary
          </Text>
          <Text variant="caption" color="secondary" style={{ marginBottom: spacing.sm }}>
            {restaurantName}
          </Text>
          <View style={{ gap: spacing.sm }}>
            {items.map((item) => (
              <View key={item.menuItemId} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <Image source={{ uri: item.imageUrl }} style={{ width: 40, height: 40, borderRadius: radii.sm }} />
                <Text variant="body" style={{ flex: 1 }} numberOfLines={1}>
                  {item.quantity} × {item.name}
                </Text>
                <Text variant="body" color="secondary">
                  {formatCurrency(item.price * item.quantity)}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        <Card>
          <AddressForm
            address={address}
            onChangeAddress={(value) => {
              setAddress(value);
              if (addressError) setAddressError(null);
            }}
            notes={notes}
            onChangeNotes={setNotes}
            error={addressError}
          />
        </Card>

        <Card>
          <Text variant="h3" style={{ marginBottom: spacing.md }}>
            Payment
          </Text>
          <CardPaymentForm
            values={card}
            onChange={(next) => {
              setCard(next);
              if (Object.values(cardErrors).some(Boolean)) setCardErrors({});
            }}
            errors={cardErrors}
          />
        </Card>

        <Card>
          <CartSummary subtotal={subtotal} deliveryFee={deliveryFee} total={total} />
        </Card>
      </ScrollView>

      <View
        style={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.md,
          borderTopWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
        }}
      >
        <Button
          label={isSubmitting ? 'Placing order…' : `Place Order · ${formatCurrency(total)}`}
          onPress={handlePlaceOrder}
          loading={isSubmitting}
          disabled={isSubmitting}
          fullWidth
        />
      </View>
    </View>
  );
}
