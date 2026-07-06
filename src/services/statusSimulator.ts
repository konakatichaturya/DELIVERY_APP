import { useOrderStore } from '../features/orders/store/useOrderStore';
import { getNextStatus, isTerminal } from '../features/orders/statusMachine';
import { OrderStatus } from '../types/domain';
import { orderNotifications } from './notifications';

// Milliseconds from order creation at which each status should be reached.
const STATUS_OFFSET_MS: Partial<Record<OrderStatus, number>> = {
  preparing: 6000,
  out_for_delivery: 16000,
  delivered: 30000,
};

// Prevents multiple screens mounting the same order from starting parallel timer chains.
const activeChains = new Set<string>();

function notifyForStatus(status: OrderStatus, restaurantName: string) {
  if (status === 'preparing') orderNotifications.preparing(restaurantName);
  else if (status === 'out_for_delivery') orderNotifications.outForDelivery(restaurantName);
  else if (status === 'delivered') orderNotifications.delivered(restaurantName);
}

function scheduleStep(orderId: string, status: OrderStatus, delayMs: number) {
  setTimeout(() => {
    const order = useOrderStore.getState().getOrderById(orderId);
    if (!order || isTerminal(order.status)) return;

    const success = useOrderStore.getState().transitionStatus(orderId, status);
    if (success) {
      notifyForStatus(status, order.restaurantName);
    }
    scheduleRemaining(orderId);
  }, Math.max(delayMs, 300));
}

function scheduleRemaining(orderId: string) {
  const order = useOrderStore.getState().getOrderById(orderId);
  if (!order || isTerminal(order.status)) {
    activeChains.delete(orderId);
    return;
  }

  const next = getNextStatus(order.status);
  if (!next) {
    activeChains.delete(orderId);
    return;
  }

  const createdAt = new Date(order.createdAt).getTime();
  const targetOffset = STATUS_OFFSET_MS[next] ?? 0;
  const elapsed = Date.now() - createdAt;
  scheduleStep(orderId, next, targetOffset - elapsed);
}

/** Starts (or resumes) the timer chain that drives an order through its status lifecycle. */
export function simulateOrderProgress(orderId: string) {
  if (activeChains.has(orderId)) return;
  activeChains.add(orderId);
  scheduleRemaining(orderId);
}

/** Call once on app start so in-flight orders keep progressing after a reload/restart. */
export function resumeInFlightOrders() {
  useOrderStore.getState().orders.forEach((order) => {
    if (!isTerminal(order.status)) {
      simulateOrderProgress(order.id);
    }
  });
}
