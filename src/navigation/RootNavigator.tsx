import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabNavigator } from './TabNavigator';
import { RestaurantDetailScreen } from '../features/restaurants/screens/RestaurantDetailScreen';
import { CheckoutScreen } from '../features/checkout/screens/CheckoutScreen';
import { OrderTrackingScreen } from '../features/orders/screens/OrderTrackingScreen';
import { OrderDetailScreen } from '../features/orders/screens/OrderDetailScreen';
import { SavedAddressesScreen } from '../features/profile/screens/SavedAddressesScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
      <Stack.Screen name="SavedAddresses" component={SavedAddressesScreen} />
    </Stack.Navigator>
  );
}
