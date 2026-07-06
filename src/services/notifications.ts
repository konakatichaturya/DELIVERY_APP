import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { toast } from '../design-system/toastStore';

let handlerConfigured = false;
let permissionRequested = false;

function configureHandler() {
  if (handlerConfigured) return;
  handlerConfigured = true;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

async function ensurePermission(): Promise<boolean> {
  configureHandler();
  if (permissionRequested) {
    const { status } = await Notifications.getPermissionsAsync();
    return status === 'granted';
  }
  permissionRequested = true;
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
}

interface NotifyOptions {
  title: string;
  body: string;
  tone?: 'success' | 'info' | 'warning' | 'danger';
}

export async function notify({ title, body, tone = 'info' }: NotifyOptions): Promise<void> {
  // Always surface an in-app toast so feedback is instant and works everywhere
  // (Expo Go / simulators / web have inconsistent local push support).
  toast[tone](title, body);

  if (Platform.OS === 'web') return;

  try {
    const granted = await ensurePermission();
    if (!granted) return;
    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: null,
    });
  } catch {
    // Silently ignore — the in-app toast already informed the user.
  }
}

export const orderNotifications = {
  placed: (restaurantName: string) =>
    notify({ title: 'Order placed! 🎉', body: `Your order from ${restaurantName} has been sent to the kitchen.`, tone: 'success' }),
  preparing: (restaurantName: string) =>
    notify({ title: 'Preparing your food', body: `${restaurantName} is now preparing your order.`, tone: 'info' }),
  outForDelivery: (restaurantName: string) =>
    notify({ title: 'Out for delivery 🚴', body: `Your order from ${restaurantName} is on its way!`, tone: 'info' }),
  delivered: (restaurantName: string) =>
    notify({ title: 'Delivered! 🎊', body: `Enjoy your meal from ${restaurantName}.`, tone: 'success' }),
};
