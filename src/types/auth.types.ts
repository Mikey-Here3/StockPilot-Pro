export interface AdminCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin";
  avatarUrl: string | null;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: AdminCredentials) => Promise<boolean>;
  logout: () => void;
  hydrateFromStorage: () => void;
}