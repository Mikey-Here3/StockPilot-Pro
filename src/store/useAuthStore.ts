import { create } from "zustand";
import type { AuthState } from "@/types/auth.types";
import { authService } from "@/services/authService";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const user = await authService.login(credentials);
      set({ user, isAuthenticated: true, isLoading: false });
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      set({ error: message, isLoading: false });
      return false;
    }
  },

  logout: () => {
    authService.logout();
    set({ user: null, isAuthenticated: false, error: null });
  },

  hydrateFromStorage: () => {
    const user = authService.getStoredUser();
    if (user) {
      set({ user, isAuthenticated: true });
    }
  },
}));