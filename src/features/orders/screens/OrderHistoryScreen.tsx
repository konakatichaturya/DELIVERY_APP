import React, { useMemo } from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { EmptyState } from '../../../design-system/EmptyState';
import { OrderCard } from '../components/OrderCard';
import { useOrderStore } from '../store/useOrderStore';

export function OrderHistoryScreen() {
  const navigation = useNavigation<any>();
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const orders = useOrderStore((s) => s.orders);

  const sorted = useMemo(() => [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [orders]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top }}>
      <View style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}>
        <Text variant="h1">Your Orders</Text>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, flexGrow: 1 }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            onPress={() =>
              item.status === 'delivered' || item.status === 'cancelled'
                ? navigation.navigate('OrderDetail', { orderId: item.id })
                : navigation.navigate('OrderTracking', { orderId: item.id })
            }
          />
        )}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <EmptyState
              icon="receipt-outline"
              title="No orders yet"
              message="Your placed orders will show up here so you can track and re-view them anytime."
            />
          </View>
        }
      />
    </View>
  );
}
