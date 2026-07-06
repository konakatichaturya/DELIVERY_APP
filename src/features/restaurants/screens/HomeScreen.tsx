import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, RefreshControl, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { EmptyState } from '../../../design-system/EmptyState';
import { RestaurantCardSkeleton } from '../../../design-system/Skeleton';
import { RestaurantCard } from '../components/RestaurantCard';
import { DishRailCard } from '../components/DishRailCard';
import { PromoCarousel } from '../components/PromoCarousel';
import { useRestaurantStore } from '../store/useRestaurantStore';
import { RootStackParamList } from '../../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'RestaurantDetail'>;

const CUISINE_FILTERS = ['All', 'Indian', 'Japanese', 'Italian', 'American', 'Healthy', 'Mexican'];

export function HomeScreen({ navigation }: any) {
  const { colors, spacing, radii } = useTheme();
  const insets = useSafeAreaInsets();
  const { restaurants, menuItems, status, errorMessage, fetchRestaurants } = useRestaurantStore();
  const [query, setQuery] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All');

  useEffect(() => {
    if (status === 'idle') fetchRestaurants();
  }, [status, fetchRestaurants]);

  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesQuery =
        query.trim().length === 0 ||
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.cuisines.some((c) => c.toLowerCase().includes(query.toLowerCase()));
      const matchesCuisine = activeCuisine === 'All' || r.cuisines.includes(activeCuisine);
      return matchesQuery && matchesCuisine;
    });
  }, [restaurants, query, activeCuisine]);

  const restaurantById = useMemo(() => new Map(restaurants.map((r) => [r.id, r])), [restaurants]);

  // Dishes from restaurants matching the selected cuisine, popular ones first.
  const dishRailItems = useMemo(() => {
    if (activeCuisine === 'All') return [];
    const matchingRestaurantIds = new Set(restaurants.filter((r) => r.cuisines.includes(activeCuisine)).map((r) => r.id));
    return menuItems
      .filter((item) => matchingRestaurantIds.has(item.restaurantId))
      .sort((a, b) => Number(b.isPopular ?? false) - Number(a.isPopular ?? false))
      .slice(0, 10);
  }, [menuItems, restaurants, activeCuisine]);

  const isLoading = status === 'loading' || status === 'idle';
  const isError = status === 'error';

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: insets.top + spacing.sm, paddingHorizontal: spacing.lg, paddingBottom: spacing.md, gap: spacing.md }}>
        <View>
          <Text variant="caption" color="secondary">
            Deliver to
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="location" size={16} color={colors.primary} />
            <Text variant="h2">Home · 221B Baker St</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.surfaceElevated,
            borderRadius: radii.md,
            paddingHorizontal: spacing.md,
            height: 46,
            gap: spacing.sm,
          }}
        >
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search restaurants or cuisines"
            placeholderTextColor={colors.textTertiary}
            style={{ flex: 1, color: colors.textPrimary, fontSize: 15 }}
          />
        </View>
      </View>

      <View style={{ paddingHorizontal: spacing.lg }}>
        <PromoCarousel />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.md }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CUISINE_FILTERS}
          keyExtractor={(item) => item}
          contentContainerStyle={{ gap: spacing.sm }}
          renderItem={({ item }) => {
            const active = item === activeCuisine;
            return (
              <Pressable
                onPress={() => setActiveCuisine(item)}
                style={({ pressed }) => ({
                  paddingVertical: spacing.sm,
                  paddingHorizontal: spacing.md,
                  borderRadius: radii.pill,
                  backgroundColor: active ? colors.primary : colors.surfaceElevated,
                  opacity: pressed ? 0.8 : 1,
                })}
              >
                <Text variant="caption" weight="semibold" color={active ? 'inverse' : 'secondary'}>
                  {item}
                </Text>
              </Pressable>
            );
          }}
        />
      </View>

      {isLoading && (
        <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md }}>
          {[1, 2, 3].map((i) => (
            <RestaurantCardSkeleton key={i} />
          ))}
        </View>
      )}

      {isError && (
        <EmptyState
          icon="cloud-offline-outline"
          title="Something went wrong"
          message={errorMessage ?? 'Please try again.'}
          actionLabel="Retry"
          onAction={fetchRestaurants}
          tone="danger"
        />
      )}

      {!isLoading && !isError && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.huge }}
          refreshControl={<RefreshControl refreshing={false} onRefresh={fetchRestaurants} tintColor={colors.primary} />}
          renderItem={({ item }) => (
            <RestaurantCard restaurant={item} onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: item.id })} />
          )}
          ListHeaderComponent={
            dishRailItems.length > 0 ? (
              <View style={{ marginBottom: spacing.sm }}>
                <Text variant="h3" style={{ marginBottom: spacing.sm }}>
                  Popular {activeCuisine} dishes
                </Text>
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={dishRailItems}
                  keyExtractor={(item) => item.id}
                  contentContainerStyle={{ gap: spacing.md, paddingRight: spacing.sm, paddingTop: spacing.xs }}
                  renderItem={({ item }) => {
                    const dishRestaurant = restaurantById.get(item.restaurantId);
                    if (!dishRestaurant) return null;
                    return (
                      <DishRailCard
                        item={item}
                        restaurant={dishRestaurant}
                        onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: item.restaurantId })}
                      />
                    );
                  }}
                />
              </View>
            ) : null
          }
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="No restaurants found"
              message="Try a different search term or cuisine filter."
            />
          }
        />
      )}
    </View>
  );
}
