import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Badge } from '../../../design-system/Badge';
import { Restaurant } from '../../../types/domain';
import { RestaurantImageCarousel } from './RestaurantImageCarousel';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: () => void;
}

const THUMBNAIL_SIZE = 92;

function RestaurantCardBase({ restaurant, onPress }: RestaurantCardProps) {
  const { colors, radii, spacing, shadow } = useTheme();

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
          opacity: pressed ? 0.95 : 1,
        },
        shadow.sm,
      ]}
    >
      <View style={{ borderRadius: radii.md, overflow: 'hidden' }}>
        <RestaurantImageCarousel images={restaurant.galleryImageUrls} size={THUMBNAIL_SIZE} showDots={false} />
      </View>

      <View style={{ flex: 1, gap: 3 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text variant="h3" numberOfLines={1} style={{ flex: 1, marginRight: spacing.sm }}>
            {restaurant.name}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Ionicons name="star" size={13} color={colors.warning} />
            <Text variant="caption" weight="semibold">
              {restaurant.rating.toFixed(1)}
            </Text>
          </View>
        </View>

        <Text variant="caption" color="secondary" numberOfLines={1}>
          {restaurant.cuisines.join(' · ')}
        </Text>

        {restaurant.promoted && (
          <Badge label="Promoted" tone="brand" />
        )}

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: 2 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Ionicons name="time-outline" size={12} color={colors.textTertiary} />
            <Text variant="tiny" color="tertiary">
              {restaurant.deliveryTimeMinutes} min
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Ionicons name="bicycle-outline" size={12} color={colors.textTertiary} />
            <Text variant="tiny" color="tertiary">
              {restaurant.deliveryFee === 0 ? 'Free' : `$${restaurant.deliveryFee.toFixed(2)}`}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Ionicons name="location-outline" size={12} color={colors.textTertiary} />
            <Text variant="tiny" color="tertiary">
              {restaurant.distanceKm} km
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export const RestaurantCard = memo(RestaurantCardBase);
