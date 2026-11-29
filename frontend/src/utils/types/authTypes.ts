export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthData {
  user: AuthUser;
  token: string;
  refreshToken: string;
}

export interface MessageData {
  message: string;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isError: boolean;
  error: string | null;
}
