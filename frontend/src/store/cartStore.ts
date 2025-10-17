import { create } from 'zustand';
import { cartApi, CartItem } from '@/lib/api';

interface CartState {
  items: CartItem[];
  total: number;
  loading: boolean;
  error: string | null;
  fetchCart: () => Promise<void>;
  addItem: (productId: number, quantity: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  loading: false,
  error: null,

  fetchCart: async () => {
    set({ loading: true, error: null });
    try {
      const data = await cartApi.getCart();
      set({ items: data.items, total: data.total, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to fetch cart', loading: false });
    }
  },

  addItem: async (productId, quantity) => {
    set({ loading: true, error: null });
    try {
      await cartApi.addItem(productId, quantity);
      await get().fetchCart();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to add item', loading: false });
      throw error;
    }
  },

  updateQuantity: async (productId, quantity) => {
    set({ loading: true, error: null });
    try {
      await cartApi.updateItem(productId, quantity);
      await get().fetchCart();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to update item', loading: false });
      throw error;
    }
  },

  removeItem: async (productId) => {
    set({ loading: true, error: null });
    try {
      await cartApi.removeItem(productId);
      await get().fetchCart();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to remove item', loading: false });
      throw error;
    }
  },

  clearCart: async () => {
    set({ loading: true, error: null });
    try {
      await cartApi.clearCart();
      set({ items: [], total: 0, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to clear cart', loading: false });
      throw error;
    }
  },
}));
