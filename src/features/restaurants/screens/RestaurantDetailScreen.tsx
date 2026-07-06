import React, { useMemo } from 'react';
import { Image, Pressable, SectionList, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Button } from '../../../design-system/Button';
import { MenuItemCard } from '../components/MenuItemCard';
import { useRestaurantStore } from '../store/useRestaurantStore';
import { useCartStore } from '../../cart/store/useCartStore';
import { RootStackParamList } from '../../../navigation/types';
import { formatCurrency } from '../../../utils/formatting';

type Props = NativeStackScreenProps<RootStackParamList, 'RestaurantDetail'>;

export function RestaurantDetailScreen({ route, navigation }: Props) {
  const { restaurantId } = route.params;
  const { colors, spacing, radii, shadow } = useTheme();
  const insets = useSafeAreaInsets();

  const restaurant = useRestaurantStore((s) => s.restaurants.find((r) => r.id === restaurantId));
  const allMenuItems = useRestaurantStore((s) => s.menuItems);
  const itemCount = useCartStore((s) => s.getItemCount());
  const subtotal = useCartStore((s) => s.getSubtotal());
  const cartRestaurantId = useCartStore((s) => s.restaurantId);

  const menuItems = useMemo(() => allMenuItems.filter((m) => m.restaurantId === restaurantId), [allMenuItems, restaurantId]);

  const sections = useMemo(() => {
    const byCategory = new Map<string, typeof menuItems>();
    menuItems.forEach((item) => {
      const list = byCategory.get(item.category) ?? [];
      list.push(item);
      byCategory.set(item.category, list);
    });
    return Array.from(byCategory.entries()).map(([title, data]) => ({ title, data }));
  }, [menuItems]);

  if (!restaurant) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <Text>Restaurant not found.</Text>
      </View>
    );
  }

  const showCartBar = cartRestaurantId === restaurant.id && itemCount > 0;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled
        contentContainerStyle={{ paddingBottom: showCartBar ? 100 : spacing.xxl }}
        ListHeaderComponent={
          <View>
            <View style={{ height: 220 }}>
              <Image source={{ uri: restaurant.imageUrl }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '100%',
                  backgroundColor: 'rgba(0,0,0,0.15)',
                }}
              />
              <Pressable
                onPress={() => navigation.goBack()}
                hitSlop={8}
                style={{
                  position: 'absolute',
                  top: insets.top + 8,
                  left: spacing.lg,
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: 'rgba(20,20,26,0.55)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="arrow-back" size={20} color="#fff" />
              </Pressable>
            </View>

            <View style={{ padding: spacing.lg, gap: spacing.sm, borderBottomWidth: 8, borderColor: colors.surfaceSunken }}>
              <Text variant="h1">{restaurant.name}</Text>
              <Text variant="body" color="secondary">
                {restaurant.cuisines.join(' · ')}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg, marginTop: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="star" size={15} color={colors.warning} />
                  <Text variant="bodyMedium">{restaurant.rating}</Text>
                  <Text variant="caption" color="tertiary">
                    ({restaurant.ratingCount})
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="time-outline" size={15} color={colors.textSecondary} />
                  <Text variant="caption" color="secondary">
                    {restaurant.deliveryTimeMinutes} min
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="bicycle-outline" size={15} color={colors.textSecondary} />
                  <Text variant="caption" color="secondary">
                    {restaurant.deliveryFee === 0 ? 'Free' : formatCurrency(restaurant.deliveryFee)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View style={{ backgroundColor: colors.background, paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xs }}>
            <Text variant="h3">{section.title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: spacing.lg }}>
            <MenuItemCard item={item} restaurant={restaurant} />
          </View>
        )}
      />

      {showCartBar && (
        <Animated.View
          entering={FadeInUp.springify().damping(16)}
          style={[
            {
              position: 'absolute',
              left: spacing.lg,
              right: spacing.lg,
              bottom: insets.bottom + spacing.md,
            },
          ]}
        >
          <Pressable
            onPress={() => navigation.navigate('Tabs', { screen: 'Cart' })}
            style={[
              {
                backgroundColor: colors.primary,
                borderRadius: radii.lg,
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.lg,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              },
              shadow.lg,
            ]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <View
                style={{
                  backgroundColor: 'rgba(255,255,255,0.25)',
                  borderRadius: radii.pill,
                  width: 26,
                  height: 26,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text variant="caption" color="inverse" weight="bold">
                  {itemCount}
                </Text>
              </View>
              <Text variant="bodyMedium" color="inverse">
                View Cart
              </Text>
            </View>
            <Text variant="bodyMedium" color="inverse">
              {formatCurrency(subtotal)}
            </Text>
          </Pressable>
        </Animated.View>
      )}
    </View>
  );
}
