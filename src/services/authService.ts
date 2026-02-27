import type { AdminCredentials, AuthUser } from "@/types/auth.types";

const MOCK_ADMIN: AuthUser = {
  id: "admin-001",
  name: "Alex Morgan",
  email: "admin@stockpilot.com",
  role: "admin",
  avatarUrl: null,
};

const VALID_PASSWORD = "admin123";

const AUTH_STORAGE_KEY = "stockpilot_auth";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const authService = {
  async login(credentials: AdminCredentials): Promise<AuthUser> {
    await delay(800);

    if (
      credentials.email === MOCK_ADMIN.email &&
      credentials.password === VALID_PASSWORD
    ) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(MOCK_ADMIN));
      return MOCK_ADMIN;
    }

    throw new Error("Invalid email or password");
  },

  logout(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  },

  getStoredUser(): AuthUser | null {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored) as AuthUser;
    } catch {
      return null;
    }
  },
};