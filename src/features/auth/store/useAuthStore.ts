import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../../../types/domain';

interface RegisteredUser extends User {
  // Demo-only local auth — there is no backend, so this never leaves the device.
  // Do not model real account security on this pattern.
  password: string;
}

interface AuthState {
  currentUser: User | null;
  registeredUsers: RegisteredUser[];
  isSubmitting: boolean;
  errorMessage: string | null;
  signUp: (input: { name: string; email: string; password: string }) => Promise<boolean>;
  logIn: (input: { email: string; password: string }) => Promise<boolean>;
  logOut: () => void;
  clearError: () => void;
}

const DEMO_USER: RegisteredUser = {
  id: 'u1',
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  password: 'password123',
};

function generateUserId(): string {
  return `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      registeredUsers: [DEMO_USER],
      isSubmitting: false,
      errorMessage: null,

      signUp: async ({ name, email, password }) => {
        if (get().isSubmitting) return false;
        set({ isSubmitting: true, errorMessage: null });

        await new Promise((resolve) => setTimeout(resolve, 600));

        const normalizedEmail = email.trim().toLowerCase();
        const exists = get().registeredUsers.some((u) => u.email.toLowerCase() === normalizedEmail);
        if (exists) {
          set({ isSubmitting: false, errorMessage: 'An account with this email already exists.' });
          return false;
        }

        const user: RegisteredUser = { id: generateUserId(), name: name.trim(), email: normalizedEmail, password };
        set((state) => ({
          registeredUsers: [...state.registeredUsers, user],
          currentUser: { id: user.id, name: user.name, email: user.email },
          isSubmitting: false,
        }));
        return true;
      },

      logIn: async ({ email, password }) => {
        if (get().isSubmitting) return false;
        set({ isSubmitting: true, errorMessage: null });

        await new Promise((resolve) => setTimeout(resolve, 600));

        const normalizedEmail = email.trim().toLowerCase();
        const match = get().registeredUsers.find((u) => u.email.toLowerCase() === normalizedEmail && u.password === password);
        if (!match) {
          set({ isSubmitting: false, errorMessage: 'Incorrect email or password.' });
          return false;
        }

        set({ currentUser: { id: match.id, name: match.name, email: match.email }, isSubmitting: false });
        return true;
      },

      logOut: () => set({ currentUser: null }),

      clearError: () => set({ errorMessage: null }),
    }),
    {
      name: 'foodtrack-auth',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ currentUser: state.currentUser, registeredUsers: state.registeredUsers }),
    }
  )
);
