import { create } from 'zustand';
import { restaurants as mockRestaurants, menuItems as mockMenuItems } from '../api/mockData';
import { MenuItem, Restaurant } from '../../../types/domain';

type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

interface RestaurantState {
  restaurants: Restaurant[];
  menuItems: MenuItem[];
  status: LoadStatus;
  errorMessage: string | null;
  fetchRestaurants: () => Promise<void>;
}

const SIMULATED_LATENCY_MS = 900;
// Small chance of a simulated network failure so the error state is reachable in practice.
const SIMULATED_FAILURE_RATE = 0.08;

export const useRestaurantStore = create<RestaurantState>((set) => ({
  restaurants: [],
  menuItems: [],
  status: 'idle',
  errorMessage: null,

  fetchRestaurants: async () => {
    set({ status: 'loading', errorMessage: null });

    await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));

    if (Math.random() < SIMULATED_FAILURE_RATE) {
      set({ status: 'error', errorMessage: "Couldn't load restaurants. Check your connection and try again." });
      return;
    }

    set({ restaurants: mockRestaurants, menuItems: mockMenuItems, status: 'success' });
  },
}));
