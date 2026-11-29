import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiResponse } from "../../../api/client";
import type { DashboardAnalytics } from "../../../utils/types/dashboardTypes";
import { api } from "../../../api/axios";

export const fetchDashboardAnalytics = createAsyncThunk<
  DashboardAnalytics,
  void
>("dashboard/analytics", async () => {
  const response = await api.get<ApiResponse<DashboardAnalytics>>(
    "/dashboard/analytics",
  );

  return response.data.data as DashboardAnalytics;
});

export const fetchDashboardPipeline = createAsyncThunk<
  Record<string, number>,
  void
>("dashboard/pipeline", async () => {
  const response = await api.get<ApiResponse<Record<string, number>>>(
    "/dashboard/pipeline",
  );

  return response.data.data as Record<string, number>;
});

export const fetchUpcomingInterviews = createAsyncThunk<
  unknown[],
  void
>("dashboard/upcoming-interviews", async () => {
  const response = await api.get<ApiResponse<unknown[]>>(
    "/dashboard/upcoming-interviews",
  );

  return response.data.data as unknown[];
});

export const fetchRecentApplications = createAsyncThunk<
  unknown[],
  void
>("dashboard/recent-applications", async () => {
  const response = await api.get<ApiResponse<unknown[]>>(
    "/dashboard/recent-applications",
  );

  return response.data.data as unknown[];
});
