import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  DashboardAnalytics,
  DashboardPipeline,
  RecentApplication,
  UpcomingInterview,
} from "../../../utils/types/dashboardTypes";
import {
  fetchDashboardAnalytics,
  fetchDashboardPipeline,
  fetchRecentApplications,
  fetchUpcomingInterviews,
} from "./DashboardThunk";

interface DashboardState {
  analytics: DashboardAnalytics | null;
  pipeline: DashboardPipeline | null;
  upcomingInterviews: UpcomingInterview[];
  recentApplications: RecentApplication[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: DashboardState = {
  analytics: null,
  pipeline: null,
  upcomingInterviews: [],
  recentApplications: [],
  status: "idle",
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setAnalytics: (state, action: PayloadAction<DashboardAnalytics>) => {
      state.analytics = action.payload;
    },
    setPipeline: (state, action: PayloadAction<DashboardPipeline>) => {
      state.pipeline = action.payload;
    },
    setUpcomingInterviews: (
      state,
      action: PayloadAction<UpcomingInterview[]>,
    ) => {
      state.upcomingInterviews = action.payload;
    },
    setRecentApplications: (
      state,
      action: PayloadAction<RecentApplication[]>,
    ) => {
      state.recentApplications = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardAnalytics.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchDashboardAnalytics.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.analytics = action.payload;
      })
      .addCase(fetchDashboardAnalytics.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.error?.message ?? "Unable to fetch dashboard analytics.";
      })
      .addCase(fetchDashboardPipeline.fulfilled, (state, action) => {
        state.pipeline = action.payload;
      })
      .addCase(fetchDashboardPipeline.rejected, (state, action) => {
        state.error =
          action.error?.message ?? "Unable to fetch dashboard pipeline.";
      })
      .addCase(fetchUpcomingInterviews.fulfilled, (state, action) => {
        state.upcomingInterviews = action.payload as UpcomingInterview[];
      })
      .addCase(fetchUpcomingInterviews.rejected, (state, action) => {
        state.error =
          action.error?.message ?? "Unable to fetch upcoming interviews.";
      })
      .addCase(fetchRecentApplications.fulfilled, (state, action) => {
        state.recentApplications = action.payload as RecentApplication[];
      })
      .addCase(fetchRecentApplications.rejected, (state, action) => {
        state.error =
          action.error?.message ?? "Unable to fetch recent applications.";
      });
  },
});

export const {
  setAnalytics,
  setPipeline,
  setUpcomingInterviews,
  setRecentApplications,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
