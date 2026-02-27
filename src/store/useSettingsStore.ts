import { create } from "zustand";
import type { SettingsState } from "@/types/settings.types";

const STORAGE_KEY = "stockpilot_settings";

function loadSettings(): Partial<SettingsState> {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
}

function persistSettings(state: Partial<SettingsState>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  currency: "USD",
  theme: "dark",
  business: {
    businessName: "StockPilot Pro",
    email: "admin@stockpilot.com",
    phone: "+1 (555) 123-4567",
    address: "123 Enterprise Blvd, San Francisco, CA 94105",
    taxRate: 8,
  },
  ...loadSettings(),

  setCurrency: (currency) => {
    set({ currency });
    persistSettings({ ...get(), currency });
  },

  setTheme: (theme) => {
    set({ theme });
    persistSettings({ ...get(), theme });
  },

  updateBusiness: (settings) => {
    const business = { ...get().business, ...settings };
    set({ business });
    persistSettings({ ...get(), business });
  },
}));