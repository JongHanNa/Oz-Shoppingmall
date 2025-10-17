import { create } from 'zustand';
import { User } from '@/lib/api';
import { getToken, removeToken, saveToken } from '@/lib/helpers';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  login: (token: string, user: User) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  login: (token, user) => {
    saveToken(token);
    set({ user, isAuthenticated: true });
  },

  logout: () => {
    removeToken();
    set({ user: null, isAuthenticated: false });
  },

  checkAuth: () => {
    const token = getToken();
    set({ isAuthenticated: !!token });
  },
}));
