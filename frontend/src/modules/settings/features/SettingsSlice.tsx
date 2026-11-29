import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SettingsData } from "../../../utils/types/settingsTypes";
import { fetchSettings, updateSettings } from "./SettingsThunk";

interface SettingsState {
  settings: SettingsData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: SettingsState = {
  settings: null,
  status: "idle",
  error: null,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setSettings: (state, action: PayloadAction<SettingsData>) => {
      state.settings = action.payload;
      state.status = "succeeded";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.settings = action.payload;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to fetch settings.";
      })
      .addCase(updateSettings.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.settings = action.payload;
      })
      .addCase(updateSettings.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to update settings.";
      });
  },
});

export const { setSettings } = settingsSlice.actions;

export default settingsSlice.reducer;
