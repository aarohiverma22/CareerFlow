import { apiRequest } from "./client";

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

export interface RefreshData {
  token: string;
  refreshToken: string;
}

export interface MessageData {
  message: string;
}

export const signup = (payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthData> =>
  apiRequest<AuthData>("/auth/signup", {
    method: "POST",
    body: payload,
  });

export const login = (payload: {
  email: string;
  password: string;
}): Promise<AuthData> =>
  apiRequest<AuthData>("/auth/login", {
    method: "POST",
    body: payload,
  });

export const logout = (refreshToken: string): Promise<null> =>
  apiRequest<null>("/auth/logout", {
    method: "POST",
    token: refreshToken,
  });

export const refreshToken = (refreshToken: string): Promise<RefreshData> =>
  apiRequest<RefreshData>("/auth/refresh", {
    method: "POST",
    token: refreshToken,
  });

export const forgotPassword = (email: string): Promise<MessageData> =>
  apiRequest<MessageData>("/auth/forgot-password", {
    method: "POST",
    body: { email },
  });

export const resetPassword = (token: string, password: string): Promise<MessageData> =>
  apiRequest<MessageData>("/auth/reset-password", {
    method: "POST",
    body: { token, password },
  });

export const changePassword = (data: {
  currentPassword: string;
  newPassword: string;
}): Promise<RefreshData> =>
  apiRequest<RefreshData>("/auth/change-password", {
    method: "POST",
    body: data,
  });
