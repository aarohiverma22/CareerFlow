import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getProfile,
  updateProfile as updateProfileApi,
  type ProfileData,
  type UpdateProfilePayload,
} from "../../../api/profileApi";

export const fetchProfile = createAsyncThunk<
  ProfileData,
  void,
  { rejectValue: string }
>("profile/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const profile = await getProfile();
    return profile;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to fetch profile",
    );
  }
});

export const updateProfile = createAsyncThunk<
  ProfileData,
  UpdateProfilePayload,
  { rejectValue: string }
>("profile/updateProfile", async (data, { rejectWithValue }) => {
  try {
    const profile = await updateProfileApi(data);
    return profile;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to update profile",
    );
  }
});
