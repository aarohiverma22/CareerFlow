import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ProfileData } from "../../../api/profileApi";
import { apiRequest } from "../../../api/client";

export const fetchProfile = createAsyncThunk<ProfileData, void>(
  "profile/fetch",
  async () => {
    return await apiRequest<ProfileData>("/profile");
  },
);

export const updateProfile = createAsyncThunk<
  ProfileData,
  Partial<Omit<ProfileData, "userId" | "name" | "email">>
>("profile/update", async (data) => {
  return await apiRequest<ProfileData>("/profile", {
    method: "PATCH",
    body: data,
  });
});
