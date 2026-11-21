import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiRequest } from "../../api/client";
import type { SettingsData } from "./settings.types";

export const fetchSettings = createAsyncThunk<SettingsData, void>(
  "settings/fetch",
  async () => {
    return await apiRequest<SettingsData>("/settings");
  },
);

export const updateSettings = createAsyncThunk<SettingsData, Partial<SettingsData>>(
  "settings/update",
  async (data) => {
    return await apiRequest<SettingsData>("/settings", {
      method: "PATCH",
      body: data,
    });
  },
);
