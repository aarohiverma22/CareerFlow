import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getProfile,
  updateProfile as updateProfileApi,
  type UpdateProfilePayload,
} from "../../../api/profileApi";

export const fetchProfile = createAsyncThunk(
  "profile/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getProfile();
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const updateProfile = createAsyncThunk(
  "profile/updateProfile",
  async (data: UpdateProfilePayload, { rejectWithValue }) => {
    try {
      const response = await updateProfileApi(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
