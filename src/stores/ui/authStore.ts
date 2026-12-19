import { create } from 'zustand';
import type { User } from '@/types/auth.types';

interface AuthState {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  updateUserProfile: (profile: User['profile']) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  hasRole: (role: 'admin' | 'hr' | 'user') => boolean;
  _hasHydrated: boolean;
  hydrateAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  _hasHydrated: false,
  hydrateAuth: () => {
    if (typeof window === 'undefined') return;

    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    let user: User | null = null;

    if (storedUser) {
      try {
        user = JSON.parse(storedUser) as User;
      } catch (error) {
        console.warn('[auth-debug] authStore: invalid stored user, clearing it', error);
        localStorage.removeItem('user');
      }
    }

    set({ token, user, _hasHydrated: true });
  },
  setAuth: (token, user) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    set({ token, user });
  },
  updateUserProfile: (profile) => {
    set((state) => {
      if (!state.user) return state;
      const user = { ...state.user, profile };
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(user));
      }
      return { user };
    });
  },
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    set({ token: null, user: null });
  },
  isAuthenticated: () => !!get().token || !!get().user,
  hasRole: (role) => get().user?.role === role,
}));
