import React, { memo } from 'react';
import { Image, View } from 'react-native';
import Animated, { FadeOutLeft, Layout } from 'react-native-reanimated';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { QuantityStepper } from '../../../design-system/QuantityStepper';
import { CartItem } from '../../../types/domain';
import { formatCurrency } from '../../../utils/formatting';
import { useCartStore } from '../store/useCartStore';

interface CartItemRowProps {
  item: CartItem;
}

function CartItemRowBase({ item }: CartItemRowProps) {
  const { colors, radii, spacing } = useTheme();
  const increment = useCartStore((s) => s.incrementItem);
  const decrement = useCartStore((s) => s.decrementItem);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <Animated.View
      exiting={FadeOutLeft}
      layout={Layout}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Image source={{ uri: item.imageUrl }} style={{ width: 64, height: 64, borderRadius: radii.md }} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodyMedium" numberOfLines={1}>
          {item.name}
        </Text>
        <Text variant="caption" color="secondary">
          {formatCurrency(item.price)} each
        </Text>
        <Text variant="bodyMedium" color="brand">
          {formatCurrency(item.price * item.quantity)}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end', gap: spacing.sm }}>
        <Pressable onPress={() => removeItem(item.menuItemId)} hitSlop={8}>
          <Ionicons name="trash-outline" size={18} color={colors.textTertiary} />
        </Pressable>
        <QuantityStepper
          quantity={item.quantity}
          onIncrement={() => increment(item.menuItemId)}
          onDecrement={() => decrement(item.menuItemId)}
          size="sm"
        />
      </View>
    </Animated.View>
  );
}

export const CartItemRow = memo(CartItemRowBase);
