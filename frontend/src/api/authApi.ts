import { api } from "./axios";
import type { ApiResponse } from "./client";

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

export const signup = async (payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthData> => {
  const response = await api.post<ApiResponse<AuthData>>("/auth/signup", payload);
  return response.data.data as AuthData;
};

export const login = async (payload: {
  email: string;
  password: string;
}): Promise<AuthData> => {
  const response = await api.post<ApiResponse<AuthData>>("/auth/login", payload);
  return response.data.data as AuthData;
};

export const logout = async (refreshToken: string): Promise<null> => {
  const response = await api.post<ApiResponse<null>>("/auth/logout", null, {
    headers: { Authorization: `Bearer ${refreshToken}` },
  });

  return response.data.data as null;
};

export const refreshToken = async (refreshToken: string): Promise<RefreshData> => {
  const response = await api.post<ApiResponse<RefreshData>>("/auth/refresh", null, {
    headers: { Authorization: `Bearer ${refreshToken}` },
  });

  return response.data.data as RefreshData;
};

export const forgotPassword = async (email: string): Promise<MessageData> => {
  const response = await api.post<ApiResponse<MessageData>>(
    "/auth/forgot-password",
    { email },
  );

  return response.data.data as MessageData;
};

export const resetPassword = async (
  token: string,
  password: string,
): Promise<MessageData> => {
  const response = await api.post<ApiResponse<MessageData>>(
    "/auth/reset-password",
    { token, password },
  );

  return response.data.data as MessageData;
};

export const changePassword = async (data: {
  currentPassword: string;
  newPassword: string;
}): Promise<RefreshData> => {
  const response = await api.post<ApiResponse<RefreshData>>(
    "/auth/change-password",
    data,
  );

  return response.data.data as RefreshData;
};
