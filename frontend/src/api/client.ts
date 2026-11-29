import type { AuthData } from "../utils/types/authTypes";

const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  "http://localhost:5000/api";

const TOKEN_STORAGE_KEY = "token";
const REFRESH_TOKEN_STORAGE_KEY = "refreshToken";

export interface FieldError {
  field: string;
  message: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: FieldError[];
  pagination?: Pagination;
}

export class ApiError extends Error {
  status: number;
  errors?: FieldError[];

  constructor(status: number, message: string, errors?: FieldError[]) {
    super(message);

    this.status = status;
    this.errors = errors;
  }
}

export const getStoredToken = (): string | null =>
  localStorage.getItem(TOKEN_STORAGE_KEY);

export const setStoredToken = (token: string | null): void => {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    return;
  }

  localStorage.removeItem(TOKEN_STORAGE_KEY);
};

export const getStoredRefreshToken = (): string | null =>
  localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY);

export const setStoredRefreshToken = (token: string | null): void => {
  if (token) {
    localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, token);
    return;
  }

  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
};

const refreshAccessToken = async (): Promise<string | null> => {
  const refreshToken = getStoredRefreshToken();

  if (!refreshToken) {
    return null;
  }

  const authData = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${refreshToken}`,
    },
  }).then(async (response) => {
    const payload = (await response
      .json()
      .catch(() => null)) as ApiResponse<AuthData> | null;

    if (!response.ok || !payload || payload.success === false) {
      throw new Error(payload?.message ?? "Unable to refresh session.");
    }

    return payload.data as AuthData;
  });

  setStoredToken(authData.token);
  setStoredRefreshToken(authData.refreshToken);

  return authData.token;
};

interface RequestConfig {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  token?: string | null;
  body?: unknown;
}

export const apiRequest = async <T>(
  path: string,
  config: RequestConfig = {},
): Promise<T> => {
  const token = config.token === undefined ? getStoredToken() : config.token;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: config.method ?? "GET",
    headers: {
      ...(config.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: config.body ? JSON.stringify(config.body) : undefined,
  });

  const payload = (await response
    .json()
    .catch(() => null)) as ApiResponse<T> | null;

  if (!response.ok || !payload || payload.success === false) {
    if (response.status === 401) {
      const newToken = await refreshAccessToken().catch(() => null);

      if (newToken) {
        return apiRequest<T>(path, { ...config, token: newToken });
      }
    }

    throw new ApiError(
      response.status,
      payload?.message ?? "Request failed.",
      payload?.errors,
    );
  }

  return payload.data as T;
};

export const apiRequestWithPagination = async <T>(
  path: string,
  config: RequestConfig = {},
): Promise<ApiResponse<T>> => {
  const token = config.token === undefined ? getStoredToken() : config.token;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: config.method ?? "GET",
    headers: {
      ...(config.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: config.body ? JSON.stringify(config.body) : undefined,
  });

  const payload = (await response
    .json()
    .catch(() => null)) as ApiResponse<T> | null;

  if (!response.ok || !payload || payload.success === false) {
    throw new ApiError(
      response.status,
      payload?.message ?? "Request failed.",
      payload?.errors,
    );
  }

  return payload;
};
