import { create } from 'zustand';
import { authStorage } from '@/services/api/client';
import { AuthUser } from '../types/auth.types';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  setSession: (token: string, user: AuthUser) => void;
  setUser: (user: AuthUser) => void;
  clearSession: () => void;
}

const readUser = (): AuthUser | null => {
  try {
    const raw = localStorage.getItem(authStorage.getUserKey);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
};

const initialToken = authStorage.getToken();

export const useAuthStore = create<AuthState>((set) => ({
  token: initialToken,
  user: readUser(),
  isAuthenticated: Boolean(initialToken),
  setSession: (token, user) => {
    authStorage.setToken(token);
    localStorage.setItem(authStorage.getUserKey, JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },
  setUser: (user) => {
    localStorage.setItem(authStorage.getUserKey, JSON.stringify(user));
    set({ user });
  },
  clearSession: () => {
    authStorage.clear();
    set({ token: null, user: null, isAuthenticated: false });
  },
}));
