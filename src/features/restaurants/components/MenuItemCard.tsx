import React, { memo } from 'react';
import { Image, Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { QuantityStepper } from '../../../design-system/QuantityStepper';
import { MenuItem, Restaurant } from '../../../types/domain';
import { useCartStore } from '../../cart/store/useCartStore';
import { formatCurrency } from '../../../utils/formatting';

interface MenuItemCardProps {
  item: MenuItem;
  restaurant: Restaurant;
}

function VegIndicator({ isVeg }: { isVeg: boolean }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        width: 14,
        height: 14,
        borderWidth: 1.5,
        borderColor: isVeg ? colors.success : colors.danger,
        borderRadius: 3,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: isVeg ? colors.success : colors.danger }} />
    </View>
  );
}

function MenuItemCardBase({ item, restaurant }: MenuItemCardProps) {
  const { colors, radii, spacing } = useTheme();
  const quantity = useCartStore((s) => s.getQuantity(item.id));
  const addItem = useCartStore((s) => s.addItem);
  const increment = useCartStore((s) => s.incrementItem);
  const decrement = useCartStore((s) => s.decrementItem);

  const imageScale = useSharedValue(1);
  const animatedImageStyle = useAnimatedStyle(() => ({ transform: [{ scale: imageScale.value }] }));

  const handleAdd = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    imageScale.value = withSequence(withTiming(1.08, { duration: 120 }), withTiming(1, { duration: 160 }));
    addItem(item, restaurant);
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        gap: spacing.md,
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <VegIndicator isVeg={item.isVeg} />
          {item.isPopular && (
            <Text variant="tiny" color="warning" weight="semibold">
              ★ POPULAR
            </Text>
          )}
        </View>
        <Text variant="bodyMedium">{item.name}</Text>
        <Text variant="caption" color="secondary" numberOfLines={2}>
          {item.description}
        </Text>
        <Text variant="bodyMedium" color="brand" style={{ marginTop: 2 }}>
          {formatCurrency(item.price)}
        </Text>
      </View>

      <View style={{ alignItems: 'center', gap: spacing.sm }}>
        <Animated.View style={animatedImageStyle}>
          <Image source={{ uri: item.imageUrl }} style={{ width: 88, height: 88, borderRadius: radii.md }} resizeMode="cover" />
        </Animated.View>

        {quantity === 0 ? (
          <Pressable
            onPress={handleAdd}
            style={({ pressed }) => ({
              backgroundColor: colors.surface,
              borderWidth: 1.5,
              borderColor: colors.primary,
              borderRadius: radii.sm,
              paddingVertical: 6,
              paddingHorizontal: 18,
              marginTop: -14,
              transform: [{ scale: pressed ? 0.95 : 1 }],
            })}
          >
            <Text variant="caption" color="brand" weight="bold">
              ADD
            </Text>
          </Pressable>
        ) : (
          <View style={{ marginTop: -14 }}>
            <QuantityStepper
              quantity={quantity}
              onIncrement={() => increment(item.id)}
              onDecrement={() => decrement(item.id)}
              size="sm"
            />
          </View>
        )}
      </View>
    </View>
  );
}

export const MenuItemCard = memo(MenuItemCardBase);
