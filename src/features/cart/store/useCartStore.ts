import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, MenuItem, Restaurant } from '../../../types/domain';
import { toast } from '../../../design-system/toastStore';

interface CartState {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  addItem: (menuItem: MenuItem, restaurant: Restaurant) => void;
  incrementItem: (menuItemId: string) => void;
  decrementItem: (menuItemId: string) => void;
  removeItem: (menuItemId: string) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  getQuantity: (menuItemId: string) => number;
  getSubtotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      restaurantName: null,

      addItem: (menuItem, restaurant) => {
        const { items, restaurantId } = get();

        // Switching restaurants: a single cart can't mix items from two kitchens.
        if (restaurantId && restaurantId !== restaurant.id) {
          set({
            items: [{ menuItemId: menuItem.id, restaurantId: restaurant.id, name: menuItem.name, price: menuItem.price, imageUrl: menuItem.imageUrl, quantity: 1 }],
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
          });
          toast.info('Cart updated', `Started a new cart for ${restaurant.name}.`);
          return;
        }

        const existing = items.find((i) => i.menuItemId === menuItem.id);
        if (existing) {
          set({
            items: items.map((i) => (i.menuItemId === menuItem.id ? { ...i, quantity: i.quantity + 1 } : i)),
          });
        } else {
          set({
            items: [...items, { menuItemId: menuItem.id, restaurantId: restaurant.id, name: menuItem.name, price: menuItem.price, imageUrl: menuItem.imageUrl, quantity: 1 }],
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
          });
        }
      },

      incrementItem: (menuItemId) => {
        set({
          items: get().items.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity: Math.min(i.quantity + 1, 99) } : i)),
        });
      },

      decrementItem: (menuItemId) => {
        const items = get().items;
        const target = items.find((i) => i.menuItemId === menuItemId);
        if (!target) return;

        if (target.quantity <= 1) {
          get().removeItem(menuItemId);
          return;
        }

        set({ items: items.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity: i.quantity - 1 } : i)) });
      },

      setQuantity: (menuItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(menuItemId);
          return;
        }
        const clamped = Math.min(Math.max(quantity, 1), 99);
        set({ items: get().items.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity: clamped } : i)) });
      },

      removeItem: (menuItemId) => {
        const remaining = get().items.filter((i) => i.menuItemId !== menuItemId);
        set({
          items: remaining,
          restaurantId: remaining.length > 0 ? get().restaurantId : null,
          restaurantName: remaining.length > 0 ? get().restaurantName : null,
        });
      },

      clearCart: () => set({ items: [], restaurantId: null, restaurantName: null }),

      getQuantity: (menuItemId) => get().items.find((i) => i.menuItemId === menuItemId)?.quantity ?? 0,

      getSubtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: 'foodtrack-cart',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items, restaurantId: state.restaurantId, restaurantName: state.restaurantName }),
    }
  )
);
