import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, Order, OrderStatus, PaymentInfo } from '../../../types/domain';
import { canTransition } from '../statusMachine';

export interface PlaceOrderInput {
  restaurantId: string;
  restaurantName: string;
  restaurantImageUrl: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryAddress: string;
  payment: PaymentInfo;
}

interface OrderState {
  orders: Order[];
  isSubmitting: boolean;
  placeOrder: (input: PlaceOrderInput) => Order | null;
  transitionStatus: (orderId: string, to: OrderStatus) => boolean;
  getOrderById: (orderId: string) => Order | undefined;
}

function generateOrderId(): string {
  return `ord_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      isSubmitting: false,

      placeOrder: (input) => {
        // Store-level lock: even if the UI's own debounce fails, a second call
        // while one is in flight is a no-op instead of creating a duplicate order.
        if (get().isSubmitting) return null;
        if (input.items.length === 0) return null;

        set({ isSubmitting: true });

        const now = new Date().toISOString();
        const order: Order = {
          id: generateOrderId(),
          restaurantId: input.restaurantId,
          restaurantName: input.restaurantName,
          restaurantImageUrl: input.restaurantImageUrl,
          items: input.items,
          subtotal: input.subtotal,
          deliveryFee: input.deliveryFee,
          total: input.total,
          deliveryAddress: input.deliveryAddress,
          payment: input.payment,
          status: 'placed',
          statusHistory: [{ status: 'placed', timestamp: now }],
          createdAt: now,
          estimatedDeliveryMinutes: 35,
        };

        set((state) => ({ orders: [order, ...state.orders], isSubmitting: false }));
        return order;
      },

      transitionStatus: (orderId, to) => {
        const order = get().orders.find((o) => o.id === orderId);
        if (!order) return false;
        if (!canTransition(order.status, to)) return false;

        const timestamp = new Date().toISOString();
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status: to, statusHistory: [...o.statusHistory, { status: to, timestamp }] } : o
          ),
        }));
        return true;
      },

      getOrderById: (orderId) => get().orders.find((o) => o.id === orderId),
    }),
    {
      name: 'foodtrack-orders',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ orders: state.orders }),
    }
  )
);
