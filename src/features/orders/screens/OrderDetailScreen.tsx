import React from 'react';
import { Image, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Card } from '../../../design-system/Card';
import { Badge } from '../../../design-system/Badge';
import { Button } from '../../../design-system/Button';
import { OrderStatusStepper } from '../components/OrderStatusStepper';
import { useOrderStore } from '../store/useOrderStore';
import { RootStackParamList } from '../../../navigation/types';
import { STATUS_LABEL } from '../statusMachine';
import { formatCurrency, formatDate } from '../../../utils/formatting';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderDetail'>;

const STATUS_TONE: Record<string, 'brand' | 'warning' | 'info' | 'success' | 'danger'> = {
  placed: 'brand',
  preparing: 'warning',
  out_for_delivery: 'info',
  delivered: 'success',
  cancelled: 'danger',
};

export function OrderDetailScreen({ route, navigation }: Props) {
  const { orderId } = route.params;
  const { colors, spacing, radii } = useTheme();
  const insets = useSafeAreaInsets();
  const order = useOrderStore((s) => s.orders.find((o) => o.id === orderId));

  if (!order) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <Text>Order not found.</Text>
      </View>
    );
  }

  const isActive = order.status !== 'delivered' && order.status !== 'cancelled';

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
        <Text variant="h2">Order Details</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.huge }}>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md }}>
            <Image source={{ uri: order.restaurantImageUrl }} style={{ width: 52, height: 52, borderRadius: radii.md }} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium">{order.restaurantName}</Text>
              <Text variant="caption" color="secondary">
                {formatDate(order.createdAt)}
              </Text>
            </View>
            <Badge label={STATUS_LABEL[order.status]} tone={STATUS_TONE[order.status]} />
          </View>

          {isActive && (
            <Button label="Track live order" onPress={() => navigation.replace('OrderTracking', { orderId: order.id })} fullWidth />
          )}
        </Card>

        <Card>
          <Text variant="h3" style={{ marginBottom: spacing.md }}>
            Timeline
          </Text>
          <OrderStatusStepper order={order} />
        </Card>

        <Card>
          <Text variant="h3" style={{ marginBottom: spacing.md }}>
            Items
          </Text>
          <View style={{ gap: spacing.sm }}>
            {order.items.map((item) => (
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
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.md }} />
          <View style={{ gap: spacing.xs }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="body" color="secondary">
                Subtotal
              </Text>
              <Text variant="body">{formatCurrency(order.subtotal)}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="body" color="secondary">
                Delivery fee
              </Text>
              <Text variant="body">{order.deliveryFee === 0 ? 'Free' : formatCurrency(order.deliveryFee)}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
              <Text variant="bodyMedium">Total</Text>
              <Text variant="h3">{formatCurrency(order.total)}</Text>
            </View>
          </View>
        </Card>

        <Card>
          <Text variant="h3" style={{ marginBottom: spacing.sm }}>
            Delivered to
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <Ionicons name="location-outline" size={18} color={colors.textSecondary} />
            <Text variant="body" color="secondary" style={{ flex: 1 }}>
              {order.deliveryAddress}
            </Text>
          </View>
        </Card>

        <Card>
          <Text variant="h3" style={{ marginBottom: spacing.sm }}>
            Payment
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
            <Ionicons name="card-outline" size={18} color={colors.textSecondary} />
            <Text variant="body" color="secondary">
              {order.payment.brand} ending in {order.payment.last4}
            </Text>
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}
