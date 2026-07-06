import { OrderStatus, ORDER_STATUS_SEQUENCE } from '../../types/domain';

// Ordinal position of each status in the happy-path sequence. 'cancelled' is a
// terminal side-state, not part of the sequence, so it has no ordinal.
const ORDINAL: Partial<Record<OrderStatus, number>> = ORDER_STATUS_SEQUENCE.reduce(
  (acc, status, index) => ({ ...acc, [status]: index }),
  {}
);

export function getNextStatus(current: OrderStatus): OrderStatus | null {
  const ordinal = ORDINAL[current];
  if (ordinal === undefined) return null; // cancelled or unknown — no next step
  const next = ORDER_STATUS_SEQUENCE[ordinal + 1];
  return next ?? null;
}

/** Only forward, single-step transitions along the sequence are legal (or cancelling a non-terminal order). */
export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  if (from === 'delivered' || from === 'cancelled') return false;
  if (to === 'cancelled') return true;
  return getNextStatus(from) === to;
}

export function isTerminal(status: OrderStatus): boolean {
  return status === 'delivered' || status === 'cancelled';
}

export const STATUS_LABEL: Record<OrderStatus, string> = {
  placed: 'Order Placed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const STATUS_ICON: Record<OrderStatus, string> = {
  placed: 'receipt-outline',
  preparing: 'restaurant-outline',
  out_for_delivery: 'bicycle-outline',
  delivered: 'checkmark-circle-outline',
  cancelled: 'close-circle-outline',
};
