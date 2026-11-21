import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../modules/auth/auth.slice";
import applicationsReducer from "../modules/applications/applications.slice";
import interviewsReducer from "../modules/interviews/interviews.slice";
import dashboardReducer from "../modules/dashboard/dashboard.slice";
import profileReducer from "../modules/profile/profile.slice";
import settingsReducer from "../modules/settings/settings.slice";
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
