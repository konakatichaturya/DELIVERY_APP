import React, { memo } from 'react';
import { Image, Pressable, View } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Badge } from '../../../design-system/Badge';
import { Order } from '../../../types/domain';
import { STATUS_LABEL } from '../statusMachine';
import { formatCurrency, formatDate } from '../../../utils/formatting';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

const STATUS_TONE: Record<string, 'brand' | 'warning' | 'info' | 'success' | 'danger'> = {
  placed: 'brand',
  preparing: 'warning',
  out_for_delivery: 'info',
  delivered: 'success',
  cancelled: 'danger',
};

function OrderCardBase({ order, onPress }: OrderCardProps) {
  const { colors, radii, spacing, shadow } = useTheme();
  const itemCount = order.items.reduce((n, i) => n + i.quantity, 0);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: colors.surface,
          borderRadius: radii.lg,
          borderWidth: 1,
          borderColor: colors.border,
          padding: spacing.md,
          flexDirection: 'row',
          gap: spacing.md,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        shadow.sm,
      ]}
    >
      <Image source={{ uri: order.restaurantImageUrl }} style={{ width: 56, height: 56, borderRadius: radii.md }} />
      <View style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Text variant="bodyMedium" numberOfLines={1} style={{ flex: 1, marginRight: spacing.sm }}>
            {order.restaurantName}
          </Text>
          <Badge label={STATUS_LABEL[order.status]} tone={STATUS_TONE[order.status]} />
        </View>
        <Text variant="caption" color="secondary">
          {itemCount} item{itemCount !== 1 ? 's' : ''} · {formatCurrency(order.total)}
        </Text>
        <Text variant="tiny" color="tertiary">
          {formatDate(order.createdAt)}
        </Text>
      </View>
    </Pressable>
  );
}

export const OrderCard = memo(OrderCardBase);
