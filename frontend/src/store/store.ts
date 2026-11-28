import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../modules/auth/features/LoginSlice";
import applicationsReducer from "../modules/applications/features/ApplicationSlice";
import interviewsReducer from "../modules/interviews/features/InterviewSlice";
import dashboardReducer from "../modules/dashboard/features/DashboardSlice";
import profileReducer from "../modules/profile/features/ProfileSlice";
import settingsReducer from "../modules/settings/features/SettingsSlice";
import calendarReducer from "../modules/calendar/features/CalendarSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    applications: applicationsReducer,
    interviews: interviewsReducer,
    dashboard: dashboardReducer,
    profile: profileReducer,
    settings: settingsReducer,
    calendar: calendarReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
