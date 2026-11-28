import { createAsyncThunk } from "@reduxjs/toolkit";
import type { DashboardAnalytics } from "../../../utils/types/dashboardTypes";
import { apiRequest } from "../../../api/client";

export const fetchDashboardAnalytics = createAsyncThunk<
  DashboardAnalytics,
  void
>("dashboard/analytics", async () => {
  return await apiRequest<DashboardAnalytics>("/dashboard/analytics");
});

export const fetchDashboardPipeline = createAsyncThunk<
  Record<string, number>,
  void
>("dashboard/pipeline", async () => {
  return await apiRequest<Record<string, number>>("/dashboard/pipeline");
});

export const fetchUpcomingInterviews = createAsyncThunk<unknown[], void>(
  "dashboard/upcoming-interviews",
  async () => {
    return await apiRequest<unknown[]>("/dashboard/upcoming-interviews");
  },
);

export const fetchRecentApplications = createAsyncThunk<unknown[], void>(
  "dashboard/recent-applications",
  async () => {
    return await apiRequest<unknown[]>("/dashboard/recent-applications");
  },
);
