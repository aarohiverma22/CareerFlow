import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiResponse } from "../../../api/client";
import type { AuthData, MessageData, RefreshData } from "../../../api/authApi";
import { api } from "../../../api/axios";

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export const signupUser = createAsyncThunk<AuthData, SignupPayload>(
  "auth/signup",
  async (payload) => {
    const response = await api.post<ApiResponse<AuthData>>("/auth/signup", payload);

    return response.data.data as AuthData;
  },
);

export const loginUser = createAsyncThunk<AuthData, LoginPayload>(
  "auth/login",
  async (payload) => {
    const response = await api.post<ApiResponse<AuthData>>("/auth/login", payload);

    return response.data.data as AuthData;
  },
);

export const logoutUser = createAsyncThunk<void, { refreshToken: string }>(
  "auth/logout",
  async (_arg) => {
    await api.post("/auth/logout", null, {
      headers: { Authorization: `Bearer ${_arg.refreshToken}` },
    });
  },
);

export const refreshUser = createAsyncThunk<AuthData, { refreshToken: string }>(
  "auth/refresh",
  async (_arg) => {
    const response = await api.post<ApiResponse<AuthData>>("/auth/refresh", null, {
      headers: { Authorization: `Bearer ${_arg.refreshToken}` },
    });

    return response.data.data as AuthData;
  },
);

export const forgotPasswordUser = createAsyncThunk<
  MessageData,
  { email: string }
>("auth/forgot-password", async (payload) => {
  const response = await api.post<ApiResponse<MessageData>>(
    "/auth/forgot-password",
    payload,
  );

  return response.data.data as MessageData;
});

export const resetPasswordUser = createAsyncThunk<
  MessageData,
  ResetPasswordPayload
>("auth/reset-password", async (payload) => {
  const response = await api.post<ApiResponse<MessageData>>(
    "/auth/reset-password",
    payload,
  );

  return response.data.data as MessageData;
});

export const changePasswordUser = createAsyncThunk<
  RefreshData,
  { currentPassword: string; newPassword: string }
>("auth/change-password", async (payload) => {
  const response = await api.post<ApiResponse<RefreshData>>(
    "/auth/change-password",
    payload,
  );

  return response.data.data as RefreshData;
});
