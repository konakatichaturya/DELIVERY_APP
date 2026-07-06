import React from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Button } from '../../../design-system/Button';
import { EmptyState } from '../../../design-system/EmptyState';
import { CartItemRow } from '../components/CartItemRow';
import { CartSummary } from '../components/CartSummary';
import { useCartStore } from '../store/useCartStore';
import { useRestaurantStore } from '../../restaurants/store/useRestaurantStore';
import { toast } from '../../../design-system/toastStore';

export function CartScreen() {
  const navigation = useNavigation<any>();
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  const items = useCartStore((s) => s.items);
  const restaurantId = useCartStore((s) => s.restaurantId);
  const restaurantName = useCartStore((s) => s.restaurantName);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const restaurant = useRestaurantStore((s) => s.restaurants.find((r) => r.id === restaurantId));

  const deliveryFee = restaurant?.deliveryFee ?? 0;
  const total = subtotal + deliveryFee;
  const isEmpty = items.length === 0;

  const handleCheckout = () => {
    if (isEmpty) {
      toast.warning('Your cart is empty', 'Add items from a restaurant before checking out.');
      return;
    }
    navigation.navigate('Checkout');
  };

  if (isEmpty) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top }}>
        <View style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}>
          <Text variant="h1">Your Cart</Text>
        </View>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <EmptyState
            icon="cart-outline"
            title="Your cart is empty"
            message="Looks like you haven't added anything yet. Browse restaurants and find something delicious."
            actionLabel="Browse restaurants"
            onAction={() => navigation.navigate('Home')}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top }}>
      <View
        style={{
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text variant="h1">Your Cart</Text>
          <Text variant="caption" color="secondary">
            {restaurantName}
          </Text>
        </View>
        <Button label="Clear" variant="ghost" size="sm" onPress={clearCart} />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.menuItemId}
        contentContainerStyle={{ paddingHorizontal: spacing.lg }}
        renderItem={({ item }) => <CartItemRow item={item} />}
      />

      <View
        style={{
          padding: spacing.lg,
          paddingBottom: insets.bottom + spacing.md,
          borderTopWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
          gap: spacing.lg,
        }}
      >
        <CartSummary subtotal={subtotal} deliveryFee={deliveryFee} total={total} />
        <Button label={`Proceed to Checkout · $${total.toFixed(2)}`} onPress={handleCheckout} disabled={isEmpty} fullWidth />
      </View>
    </View>
  );
}
