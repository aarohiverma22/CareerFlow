import { store } from "@redux/store";
import { clearAuthState } from "../modules/auth/features/LoginSlice";

const TOKEN_STORAGE_KEY = "token";
const REFRESH_TOKEN_STORAGE_KEY = "refreshToken";

export const getStoredToken = (): string | null =>
  localStorage.getItem(TOKEN_STORAGE_KEY);

export const setStoredToken = (token: string | null): void => {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
};

export const getStoredRefreshToken = (): string | null =>
  localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY);

export const setStoredRefreshToken = (token: string | null): void => {
  if (token) {
    localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
  }
};

export const clearSessionState = (): void => {
  setStoredToken(null);
  setStoredRefreshToken(null);
  store.dispatch(clearAuthState());
};

export const redirectToLogin = (): void => {
  if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
};

export default { clearSessionState, redirectToLogin };
