import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '../context/ThemeContext';
import { Text } from '../design-system/Text';
import { HomeScreen } from '../features/restaurants/screens/HomeScreen';
import { OrderHistoryScreen } from '../features/orders/screens/OrderHistoryScreen';
import { CartScreen } from '../features/cart/screens/CartScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { useCartStore } from '../features/cart/store/useCartStore';
import { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Orders: { active: 'receipt', inactive: 'receipt-outline' },
  Cart: { active: 'bag', inactive: 'bag-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
};

function CartIconWithBadge({ color, size, focused }: { color: string; size: number; focused: boolean }) {
  const { colors } = useTheme();
  const itemCount = useCartStore((s) => s.getItemCount());

  return (
    <View>
      <Ionicons name={focused ? ICONS.Cart.active : ICONS.Cart.inactive} size={size} color={color} />
      {itemCount > 0 && (
        <View
          style={{
            position: 'absolute',
            top: -4,
            right: -8,
            minWidth: 16,
            height: 16,
            borderRadius: 8,
            backgroundColor: colors.danger,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 3,
            borderWidth: 1.5,
            borderColor: colors.surface,
          }}
        >
          <Text variant="tiny" color="inverse" weight="bold" style={{ fontSize: 9, lineHeight: 11 }}>
            {itemCount > 9 ? '9+' : itemCount}
          </Text>
        </View>
      )}
    </View>
  );
}

export function TabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === 'Cart') {
            return <CartIconWithBadge color={color} size={size} focused={focused} />;
          }
          const iconSet = ICONS[route.name as keyof TabParamList];
          return <Ionicons name={focused ? iconSet.active : iconSet.inactive} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Orders" component={OrderHistoryScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
