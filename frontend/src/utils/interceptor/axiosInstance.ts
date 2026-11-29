import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { showToast } from "../toastService";
import { store } from "@redux/store";
import { ENV } from "@constants/env";
import {
  clearSessionState,
  getStoredRefreshToken,
  getStoredToken,
  redirectToLogin,
  setStoredRefreshToken,
  setStoredToken,
} from "@utils/authSession";
import { API_LOGIN_PATHS_NEW } from "@utils/constants/api_constants";
import type { LoginResponseI } from "@utils/type/login.type";

export interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApiResponse<T = unknown> {
  success?: boolean;
  message?: string;
  error?: string;
  data?: T;
  pagination?: PaginationData;
  errors?: unknown;
  statusCode?: number;
  showToast?: boolean;
}

const axiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

const attachAuthHeader = (
  config: InternalAxiosRequestConfig,
): InternalAxiosRequestConfig => {
  const state = store.getState() as {
    login?: {
      loginData?: { data?: { token?: string; isRemember?: boolean } };
    };
  };

  const hasRememberMe = state?.login?.loginData?.data?.isRemember;
  const accessToken = hasRememberMe
    ? state?.login?.loginData?.data?.token
    : (getStoredToken() ?? state?.login?.loginData?.data?.token);

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
};

const handleSuccessResponse = (
  response: AxiosResponse<ApiResponse>,
): AxiosResponse<ApiResponse> => {
  const statusCode = response?.data?.statusCode;
  const statusMsg = response?.data?.message;
  const isToastShow = response?.data?.showToast;

  if (statusMsg && isToastShow && statusCode) {
    if (statusCode === 200 || statusCode === 201) {
      showToast(statusMsg, "success");
    } else {
      showToast(statusMsg, "error");
    }
  }

  const message = response?.data?.message;
  if (response?.data?.success && message) {
    showToast(message, "success");
  }

  if (response?.status === 419) {
    clearSessionState();
    redirectToLogin();
  } else if (response?.status === 500) {
    showToast(
      "Something went wrong. This functionality is currently unavailable. Please try again later.",
      "error",
    );
    redirectToLogin();
  }

  return response;
};

const handleResponseError = async (
  error: AxiosError<ApiResponse>,
): Promise<never> => {
  const statusCode = error.response?.status;
  const message = error.response?.data?.message || error.response?.data?.error;

  // API did not respond within 10 seconds.
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    showToast(
      "Something went wrong. The server is taking too long to respond. Please try again later.",
      "error",
    );
    return Promise.reject(error);
  }

  // Network failure or no HTTP response.
  if (!error.response) {
    showToast("Something went wrong. Please try again later.", "error");
    return Promise.reject(error);
  }

  if (message) {
    showToast(message, "error");
  }

  const config = error.config as
    | (InternalAxiosRequestConfig & { _retry?: boolean })
    | undefined;

  if (statusCode === 401 && config && !config._retry) {
    config._retry = true;

    const storedRefreshToken = getStoredRefreshToken();

    if (storedRefreshToken) {
      try {
        const refreshResponse = await axiosInstance.post(
          API_LOGIN_PATHS_NEW.refresh,
          null,
          {
            headers: { Authorization: `Bearer ${storedRefreshToken}` },
          },
        );

        const refreshData = refreshResponse?.data as LoginResponseI | undefined;
        const token = refreshData?.data?.token;
        const newRefreshToken = refreshData?.data?.refreshToken;

        if (token) {
          setStoredToken(token);
          setStoredRefreshToken(newRefreshToken ?? null);

          config.headers.Authorization = `Bearer ${token}`;
          return axiosInstance.request(config);
        }
      } catch {
        // Refresh failed — fall through and reject with the original error.
      }
    }
  }

  if (statusCode === 401) {
    clearSessionState();
    redirectToLogin();
  }

  return Promise.reject(error);
};

axiosInstance.interceptors.request.use(attachAuthHeader, (error) => {
  Promise.reject(error);
});

axiosInstance.interceptors.response.use(
  handleSuccessResponse,
  handleResponseError,
);

export default axiosInstance;
