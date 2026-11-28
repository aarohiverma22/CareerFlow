import { createAsyncThunk } from "@reduxjs/toolkit";
import type { SettingsData } from "../../../api/settingsApi";
import { apiRequest } from "../../../api/client";

export const fetchSettings = createAsyncThunk<SettingsData, void>(
  "settings/fetch",
  async () => {
    return await apiRequest<SettingsData>("/settings");
  },
);

export const updateSettings = createAsyncThunk<
  SettingsData,
  Partial<SettingsData>
>("settings/update", async (data) => {
  return await apiRequest<SettingsData>("/settings", {
    method: "PATCH",
    body: data,
  });
});
