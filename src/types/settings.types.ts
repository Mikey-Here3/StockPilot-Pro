export type Currency = "USD" | "EUR" | "GBP" | "JPY" | "CAD" | "AUD";
export type ThemeMode = "dark" | "light";

export interface BusinessSettings {
  businessName: string;
  email: string;
  phone: string;
  address: string;
  taxRate: number;
}

export interface SettingsState {
  currency: Currency;
  theme: ThemeMode;
  business: BusinessSettings;
  setCurrency: (currency: Currency) => void;
  setTheme: (theme: ThemeMode) => void;
  updateBusiness: (settings: Partial<BusinessSettings>) => void;
}