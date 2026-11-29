import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import {
  getStoredToken,
  getStoredRefreshToken,
  setStoredToken,
  setStoredRefreshToken,
} from "./client";
import { ApiError, type ApiResponse } from "./client";
import type { RefreshData } from "./authApi";

const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();

  if (token && !config.headers?.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiResponse<unknown>>) => {
    const config = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;
    const status = error.response?.status;

    if (status === 401 && config && !config._retry) {
      config._retry = true;

      const storedRefreshToken = getStoredRefreshToken();

      if (storedRefreshToken) {
        try {
          const refreshResponse = await axios.post<ApiResponse<RefreshData>>(
            "/auth/refresh",
            null,
            {
              baseURL: API_BASE_URL,
              headers: { Authorization: `Bearer ${storedRefreshToken}` },
            },
          );

          const token = refreshResponse.data?.data?.token;
          const newRefreshToken = refreshResponse.data?.data?.refreshToken;

          if (token) {
            setStoredToken(token);
            setStoredRefreshToken(newRefreshToken ?? null);

            config.headers.Authorization = `Bearer ${token}`;
            return api.request(config);
          }
        } catch {
          // Refresh failed — fall through and reject with the original error.
        }
      }
    }

    const data = error.response?.data as ApiResponse<unknown> | undefined;
    const message = data?.message ?? error.message ?? "Request failed.";
    const errors = data?.errors;

    return Promise.reject(new ApiError(status ?? 500, message, errors));
  },
);

export default api;
