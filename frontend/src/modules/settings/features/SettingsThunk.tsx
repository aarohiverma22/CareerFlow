import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiResponse } from "../../../api/client";
import type { SettingsData } from "../../../api/settingsApi";
import { api } from "../../../api/axios";

export const fetchSettings = createAsyncThunk<SettingsData, void>(
  "settings/fetch",
  async () => {
    const response = await api.get<ApiResponse<SettingsData>>("/settings");

    return response.data.data as SettingsData;
  },
);

export const updateSettings = createAsyncThunk<
  SettingsData,
  Partial<SettingsData>
>("settings/update", async (data) => {
  const response = await api.patch<ApiResponse<SettingsData>>("/settings", data);

  return response.data.data as SettingsData;
});
