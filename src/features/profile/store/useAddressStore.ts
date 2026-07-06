import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SavedAddress } from '../../../types/domain';

interface AddressState {
  addresses: SavedAddress[];
  addAddress: (label: string, address: string) => void;
  removeAddress: (id: string) => void;
}

function generateAddressId(): string {
  return `addr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set) => ({
      addresses: [{ id: 'addr_default', label: 'Home', address: '221B Baker Street, London' }],

      addAddress: (label, address) => {
        set((state) => ({
          addresses: [...state.addresses, { id: generateAddressId(), label: label.trim(), address: address.trim() }],
        }));
      },

      removeAddress: (id) => {
        set((state) => ({ addresses: state.addresses.filter((a) => a.id !== id) }));
      },
    }),
    {
      name: 'foodtrack-addresses',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
