import { createRequestThunk } from "../../../utils/interceptor/requestThunk";
import axiosInstance from "../../../utils/interceptor/axiosInstance";
import { API_DASHBOARD_PATHS_NEW } from "../../../utils/constants/api_constants";
import type { ApiResponse } from "../../../utils/interceptor/axiosInstance";
import type { DashboardAnalytics } from "../../../utils/types/dashboardTypes";

export const fetchDashboardAnalytics = createRequestThunk<
  DashboardAnalytics,
  void
>("dashboard/analytics", async () => {
  const response = await axiosInstance.get<ApiResponse<DashboardAnalytics>>(
    API_DASHBOARD_PATHS_NEW.analytics,
  );

  return response.data.data as DashboardAnalytics;
});

export const fetchDashboardPipeline = createRequestThunk<
  Record<string, number>,
  void
>("dashboard/pipeline", async () => {
  const response = await axiosInstance.get<ApiResponse<Record<string, number>>>(
    API_DASHBOARD_PATHS_NEW.pipeline,
  );

  return response.data.data as Record<string, number>;
});

export const fetchUpcomingInterviews = createRequestThunk<
  unknown[],
  void
>("dashboard/upcoming-interviews", async () => {
  const response = await axiosInstance.get<ApiResponse<unknown[]>>(
    API_DASHBOARD_PATHS_NEW.upcomingInterviews,
  );

  return response.data.data as unknown[];
});

export const fetchRecentApplications = createRequestThunk<
  unknown[],
  void
>("dashboard/recent-applications", async () => {
  const response = await axiosInstance.get<ApiResponse<unknown[]>>(
    API_DASHBOARD_PATHS_NEW.recentApplications,
  );

  return response.data.data as unknown[];
});
