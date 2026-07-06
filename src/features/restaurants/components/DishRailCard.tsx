import React, { memo } from 'react';
import { Image, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { MenuItem, Restaurant } from '../../../types/domain';
import { useCartStore } from '../../cart/store/useCartStore';
import { formatCurrency } from '../../../utils/formatting';

interface DishRailCardProps {
  item: MenuItem;
  restaurant: Restaurant;
  onPress: () => void;
}

function DishRailCardBase({ item, restaurant, onPress }: DishRailCardProps) {
  const { colors, radii, spacing, shadow } = useTheme();
  const addItem = useCartStore((s) => s.addItem);

  const handleQuickAdd = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    addItem(item, restaurant);
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: 148,
          backgroundColor: colors.surface,
          borderRadius: radii.lg,
          borderWidth: 1,
          borderColor: colors.border,
          overflow: 'hidden',
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
        shadow.sm,
      ]}
    >
      <View>
        <Image source={{ uri: item.imageUrl }} style={{ width: '100%', height: 100 }} resizeMode="cover" />
        {item.isPopular && (
          <View style={{ position: 'absolute', top: spacing.xs, left: spacing.xs }}>
            <View
              style={{
                backgroundColor: 'rgba(20,20,26,0.72)',
                borderRadius: radii.pill,
                paddingVertical: 2,
                paddingHorizontal: 6,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Ionicons name="star" size={9} color="#FFC93C" />
              <Text variant="tiny" color="inverse" weight="semibold" style={{ fontSize: 9 }}>
                POPULAR
              </Text>
            </View>
          </View>
        )}
        <Pressable
          onPress={handleQuickAdd}
          hitSlop={6}
          accessibilityLabel={`Add ${item.name} to cart`}
          accessibilityRole="button"
          style={{
            position: 'absolute',
            bottom: spacing.xs,
            right: spacing.xs,
            width: 28,
            height: 28,
            borderRadius: 14,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 2,
            borderColor: colors.surface,
          }}
        >
          <Ionicons name="add" size={16} color={colors.onPrimary} />
        </Pressable>
      </View>

      <View style={{ padding: spacing.sm, paddingTop: spacing.md, gap: 2 }}>
        <Text variant="caption" weight="semibold" numberOfLines={1}>
          {item.name}
        </Text>
        <Text variant="tiny" color="tertiary" numberOfLines={1}>
          {restaurant.name}
        </Text>
        <Text variant="caption" color="brand" weight="semibold" style={{ marginTop: 2 }}>
          {formatCurrency(item.price)}
        </Text>
      </View>
    </Pressable>
  );
}

export const DishRailCard = memo(DishRailCardBase);
