import React, { useEffect } from 'react';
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
import { DeliveryProgressTrack } from '../components/DeliveryProgressTrack';
import { useOrderStore } from '../store/useOrderStore';
import { simulateOrderProgress } from '../../../services/statusSimulator';
import { RootStackParamList } from '../../../navigation/types';
import { ORDER_STATUS_SEQUENCE } from '../../../types/domain';
import { formatCurrency, formatClockTime } from '../../../utils/formatting';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderTracking'>;

export function OrderTrackingScreen({ route, navigation }: Props) {
  const { orderId } = route.params;
  const { colors, spacing, radii } = useTheme();
  const insets = useSafeAreaInsets();

  const order = useOrderStore((s) => s.orders.find((o) => o.id === orderId));

  useEffect(() => {
    simulateOrderProgress(orderId);
  }, [orderId]);

  if (!order) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <Text>Order not found.</Text>
      </View>
    );
  }

  const isDelivered = order.status === 'delivered';
  const isCancelled = order.status === 'cancelled';
  const currentIndex = isCancelled ? 0 : ORDER_STATUS_SEQUENCE.indexOf(order.status as any);
  const progress = isCancelled ? 0 : currentIndex / (ORDER_STATUS_SEQUENCE.length - 1);

  const eta = new Date(new Date(order.createdAt).getTime() + order.estimatedDeliveryMinutes * 60000);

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
        <Text variant="h2">Track Order</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.huge }}>
        <Card style={{ alignItems: 'center', gap: spacing.xs }}>
          {isDelivered ? (
            <>
              <Badge label="Delivered" tone="success" />
              <Text variant="h2" align="center" style={{ marginTop: spacing.sm }}>
                Enjoy your meal! 🎉
              </Text>
              <Text variant="body" color="secondary" align="center">
                Delivered at {formatClockTime(order.statusHistory[order.statusHistory.length - 1].timestamp)}
              </Text>
            </>
          ) : (
            <>
              <Text variant="caption" color="secondary">
                Estimated arrival
              </Text>
              <Text variant="display">{formatClockTime(eta.toISOString())}</Text>
              <Badge label={order.status === 'placed' ? 'Confirmed' : 'In progress'} tone="brand" />
            </>
          )}
        </Card>

        {!isDelivered && (
          <Card>
            <DeliveryProgressTrack progress={progress} />
          </Card>
        )}

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.lg }}>
            <Image source={{ uri: order.restaurantImageUrl }} style={{ width: 48, height: 48, borderRadius: radii.md }} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium">{order.restaurantName}</Text>
              <Text variant="caption" color="secondary">
                {order.items.reduce((n, i) => n + i.quantity, 0)} items · {formatCurrency(order.total)}
              </Text>
            </View>
          </View>
          <OrderStatusStepper order={order} />
        </Card>

        <Card>
          <Text variant="h3" style={{ marginBottom: spacing.sm }}>
            Delivering to
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md }}>
            <Ionicons name="location-outline" size={18} color={colors.textSecondary} />
            <Text variant="body" color="secondary" style={{ flex: 1 }}>
              {order.deliveryAddress}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
            <Ionicons name="card-outline" size={18} color={colors.textSecondary} />
            <Text variant="body" color="secondary">
              {order.payment.brand} ending in {order.payment.last4}
            </Text>
          </View>
        </Card>

        {isDelivered && (
          <Button
            label="Back to Home"
            onPress={() => navigation.navigate('Tabs', { screen: 'Home' })}
            fullWidth
          />
        )}
      </ScrollView>
    </View>
  );
}
