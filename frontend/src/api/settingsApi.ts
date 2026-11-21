import { apiRequest } from "./client";

export interface SettingsData {
  theme: "light" | "dark" | "system";
  dateFormat: string;
  emailNotifications: boolean;
  interviewReminders: boolean;
  applicationUpdates: boolean;
  defaultPageSize: number;
}

export const getSettings = (): Promise<SettingsData> =>
  apiRequest<SettingsData>("/settings");

export const updateSettings = (
  data: Partial<SettingsData>,
): Promise<SettingsData> =>
  apiRequest<SettingsData>("/settings", {
    method: "PATCH",
    body: data,
  });
