import { createRequestThunk } from "../../../utils/interceptor/requestThunk";
import axiosInstance from "../../../utils/interceptor/axiosInstance";
import { API_LOGIN_PATHS_NEW } from "../../../utils/constants/api_constants";
import type { ApiResponse } from "../../../utils/interceptor/axiosInstance";
import type {
  ChangePasswordPayloadI,
  ChangePasswordResponseI,
  ForgotPasswordRequestI,
  ForgotPasswordResponseI,
  LoginRequestI,
  LoginResponseI,
  LogoutPayloadI,
  LogoutResponseI,
  ResetPasswordRequestI,
  ResetPasswordResponseI,
  SignupRequestI,
} from "../../../utils/type/login.type";

export const userLogin = createRequestThunk<LoginResponseI, LoginRequestI>(
  "auth/login",
  async (data) => {
    const response = await axiosInstance.post<ApiResponse<LoginResponseI>>(
      API_LOGIN_PATHS_NEW.login,
      data,
    );
    const authData = response?.data?.data;
    if (!authData) {
      throw new Error("Login response data is missing.");
    }
    return authData;
  },
);

export const userSignup = createRequestThunk<LoginResponseI, SignupRequestI>(
  "auth/signup",
  async (data) => {
    const response = await axiosInstance.post<ApiResponse<LoginResponseI>>(
      API_LOGIN_PATHS_NEW.signup,
      data,
    );
    const authData = response?.data?.data;
    if (!authData) {
      throw new Error("Signup response data is missing.");
    }
    return authData;
  },
);

export const logout = createRequestThunk<LogoutResponseI, LogoutPayloadI>(
  "auth/logout",
  async (payload) => {
    const response = await axiosInstance.post<LogoutResponseI>(
      API_LOGIN_PATHS_NEW.logout,
      null,
      {
        headers: { Authorization: `Bearer ${payload.refreshToken}` },
      },
    );
    return response.data;
  },
);

export const refreshUser = createRequestThunk<
  LoginResponseI,
  { refreshToken: string }
>("auth/refresh", async (data) => {
  const response = await axiosInstance.post<ApiResponse<LoginResponseI>>(
    API_LOGIN_PATHS_NEW.refresh,
    null,
    {
      headers: { Authorization: `Bearer ${data.refreshToken}` },
    },
  );
  const authData = response?.data?.data;
  if (!authData) {
    throw new Error("Refresh token response data is missing.");
  }
  return authData;
});

export const forgotPasswordRequest = createRequestThunk<
  ForgotPasswordResponseI,
  ForgotPasswordRequestI
>("auth/forgotPasswordRequest", async (data) => {
  const response = await axiosInstance.post<
    ApiResponse<ForgotPasswordResponseI>
  >(API_LOGIN_PATHS_NEW.forgotPasswordRequest, data);

  return response?.data;
});

export const resetPassword = createRequestThunk<
  ResetPasswordResponseI,
  ResetPasswordRequestI
>("auth/resetPassword", async (data) => {
  const response = await axiosInstance.post<
    ApiResponse<ResetPasswordResponseI>
  >(API_LOGIN_PATHS_NEW.resetPassword, data);

  return response?.data;
});

export const changePassword = createRequestThunk<
  ChangePasswordResponseI,
  ChangePasswordPayloadI
>("auth/changePassword", async (data) => {
  const response = await axiosInstance.post<
    ApiResponse<ChangePasswordResponseI>
  >(API_LOGIN_PATHS_NEW.changePassword, data);

  return response?.data;
});
