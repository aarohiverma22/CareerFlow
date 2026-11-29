import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProfileData } from "../../../utils/types/profileTypes";
import { fetchProfile, updateProfile } from "./ProfileThunk";
interface ProfileState {
  profile: ProfileData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  isError: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profile: null,
  status: "idle",
  isError: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<ProfileData>) => {
      state.profile = action.payload;
      state.status = "succeeded";
      state.isError = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.status = "loading";
        state.isError = false;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = "failed";
        state.isError = true;
        state.error = action.error?.message ?? "Unable to fetch profile.";
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.profile = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.status = "failed";
        state.isError = true;
        state.error = action.error?.message ?? "Unable to update profile.";
      });
  },
});

export const { setProfile } = profileSlice.actions;

export default profileSlice.reducer;
