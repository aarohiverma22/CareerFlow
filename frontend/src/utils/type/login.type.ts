export interface SignupRequestI {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequestI {
  email: string;
  password: string;
}

export interface LoginResponseI {
  success?: boolean;
  message?: string;
  data?: {
    user?: { id?: string; name?: string; email?: string };
    token?: string;
    refreshToken?: string;
    isRemember?: boolean;
  };
}

export interface ForgotPasswordRequestI {
  email: string;
}

export interface ForgotPasswordResponseI {
  success?: boolean;
  message?: string;
  data?: unknown;
}

export interface ResetPasswordRequestI {
  token: string;
  password: string;
}

export interface ResetPasswordResponseI {
  success?: boolean;
  message?: string;
  data?: unknown;
}

export interface ChangePasswordPayloadI {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponseI {
  success?: boolean;
  message?: string;
  data?: unknown;
}

export interface LogoutPayloadI {
  refreshToken: string;
}

export interface AuthDataI {
  token: string;
  refreshToken: string;
}
