import { createSlice } from "@reduxjs/toolkit";
import type {
  ForgotPasswordResponseI,
  LoginResponseI,
} from "../../../utils/type/login.type";
import {
  changePassword,
  forgotPasswordRequest,
  logout,
  refreshUser,
  resetPassword,
  userLogin,
  userSignup,
} from "./LoginThunk";

interface InitialState {
  loginData: LoginResponseI | null;
  forgotPasswordData: ForgotPasswordResponseI | null;
  email: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: InitialState = {
  loginData: null,
  forgotPasswordData: null,
  email: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    clearAuthState: (state) => {
      state.loginData = null;
      state.forgotPasswordData = null;
      state.email = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.loginData = action.payload;
      })
      .addCase(userLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Login failed.";
      })
      .addCase(userSignup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userSignup.fulfilled, (state, action) => {
        state.loading = false;
        state.loginData = action.payload;
      })
      .addCase(userSignup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Signup failed.";
      })
      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.loginData = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Logout failed.";
      })
      .addCase(refreshUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.loading = false;
        state.loginData = action.payload;
      })
      .addCase(refreshUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Unable to refresh session.";
      })
      .addCase(forgotPasswordRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgotPasswordRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.forgotPasswordData = action.payload;
      })
      .addCase(forgotPasswordRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Unable to request password reset.";
      })
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Unable to reset password.";
      })
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Unable to change password.";
      });
  },
});

export const { clearAuthState } = authSlice.actions;

export default authSlice.reducer;
