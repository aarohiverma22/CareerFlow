import { api } from "./axios";
import type { ApiResponse } from "./client";

export interface SettingsData {
  theme: "light" | "dark" | "system";
  dateFormat: string;
  emailNotifications: boolean;
  interviewReminders: boolean;
  applicationUpdates: boolean;
  defaultPageSize: number;
}

export const getSettings = async (): Promise<SettingsData> => {
  const response = await api.get<ApiResponse<SettingsData>>("/settings");

  return response.data.data as SettingsData;
};

export const updateSettings = async (
  data: Partial<SettingsData>,
): Promise<SettingsData> => {
  const response = await api.patch<ApiResponse<SettingsData>>("/settings", data);

  return response.data.data as SettingsData;
};
