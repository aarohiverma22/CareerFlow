export interface SettingsData {
  theme: "light" | "dark" | "system";
  dateFormat: string;
  emailNotifications: boolean;
  interviewReminders: boolean;
  applicationUpdates: boolean;
  defaultPageSize: number;
}
