import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState } from "../../../utils/types/authTypes";
import type { AuthUser } from "../../../api/authApi";
import * as authThunks from "./LoginThunk";

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  isError: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<AuthUser | null>) => {
      state.user = action.payload;
      state.isAuthenticated = Boolean(action.payload);
    },
    setTokens: (
      state,
      action: PayloadAction<{ token: string; refreshToken: string }>,
    ) => {
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = Boolean(state.user);
    },
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.isError = Boolean(action.payload);
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(authThunks.loginUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(authThunks.loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const authData = action.payload;

        if (authData) {
          state.user = authData.user;
          state.token = authData.token;
          state.refreshToken = authData.refreshToken;
          state.isAuthenticated = true;
        }
      })
      .addCase(authThunks.loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.error?.message ?? "Unable to log in.";
      })
      .addCase(authThunks.signupUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(authThunks.signupUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const authData = action.payload;

        if (authData) {
          state.user = authData.user;
          state.token = authData.token;
          state.refreshToken = authData.refreshToken;
          state.isAuthenticated = true;
        }
      })
      .addCase(authThunks.signupUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.error?.message ?? "Unable to create account.";
      })
      .addCase(authThunks.logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
      })
      .addCase(authThunks.logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.error?.message ?? "Unable to log out.";
      })
      .addCase(authThunks.refreshUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const authData = action.payload;
        if (authData) {
          state.token = authData.token;
          state.refreshToken = authData.refreshToken;
          state.isAuthenticated = Boolean(authData.token);
        }
      })
      .addCase(authThunks.refreshUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.error = "Unable to refresh session.";
      })
      .addCase(authThunks.forgotPasswordUser.fulfilled, () => undefined)
      .addCase(authThunks.forgotPasswordUser.rejected, (state, action) => {
        state.isError = true;
        state.error =
          action.error?.message ?? "Unable to request password reset.";
      })
      .addCase(authThunks.resetPasswordUser.fulfilled, () => undefined)
      .addCase(authThunks.resetPasswordUser.rejected, (state, action) => {
        state.isError = true;
        state.error = action.error?.message ?? "Unable to reset password.";
      })
      .addCase(authThunks.changePasswordUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(authThunks.changePasswordUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const tokens = action.payload;

        if (tokens) {
          state.token = tokens.token;
          state.refreshToken = tokens.refreshToken;
        }
      })
      .addCase(authThunks.changePasswordUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.error?.message ?? "Unable to change password.";
      });
  },
});

export const { setUser, setTokens, clearAuth, setLoading, setError } =
  authSlice.actions;

export default authSlice.reducer;
