import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiRequest } from "../../api/client";
import type { AuthData, MessageData } from "./auth.types";
import type { RefreshData } from "../../api/authApi";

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
    const authData = await apiRequest<AuthData>("/auth/signup", {
      method: "POST",
      body: payload,
    });

    return authData;
  },
);

export const loginUser = createAsyncThunk<AuthData, LoginPayload>(
  "auth/login",
  async (payload) => {
    const authData = await apiRequest<AuthData>("/auth/login", {
      method: "POST",
      body: payload,
    });

    return authData;
  },
);

export const logoutUser = createAsyncThunk<void, { refreshToken: string }>(
  "auth/logout",
  async (_arg) => {
    await apiRequest<null>("/auth/logout", {
      method: "POST",
      token: _arg.refreshToken,
    });
  },
);

export const refreshUser = createAsyncThunk<AuthData, { refreshToken: string }>(
  "auth/refresh",
  async (_arg) => {
    const authData = await apiRequest<AuthData>("/auth/refresh", {
      method: "POST",
      token: _arg.refreshToken,
    });

    return authData;
  },
);

export const forgotPasswordUser = createAsyncThunk<MessageData, { email: string }>(
  "auth/forgot-password",
  async (payload) => {
    return await apiRequest<MessageData>("/auth/forgot-password", {
      method: "POST",
      body: payload,
    });
  },
);

export const resetPasswordUser = createAsyncThunk<MessageData, ResetPasswordPayload>(
  "auth/reset-password",
  async (payload) => {
    return await apiRequest<MessageData>("/auth/reset-password", {
      method: "POST",
      body: payload,
    });
  },
);

export const changePasswordUser = createAsyncThunk<
  RefreshData,
  { currentPassword: string; newPassword: string }
>(
  "auth/change-password",
  async (payload) => {
    return await apiRequest<RefreshData>("/auth/change-password", {
      method: "POST",
      body: payload,
    });
  },
);
