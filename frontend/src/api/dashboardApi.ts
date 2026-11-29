import { api } from "./axios";
import type { ApiResponse } from "./client";
import type { ApplicationData } from "./applicationsApi";
import type { InterviewData } from "./interviewsApi";

export interface DashboardAnalyticsData {
  totalApplications: number;
  upcomingInterviews: number;
  offersReceived: number;
  responseRate: number;
}

export const getDashboardAnalytics = async (): Promise<DashboardAnalyticsData> => {
  const response = await api.get<ApiResponse<DashboardAnalyticsData>>(
    "/dashboard/analytics",
  );

  return response.data.data as DashboardAnalyticsData;
};

export const getDashboardPipeline = async (): Promise<
  Record<string, number>
> => {
  const response = await api.get<ApiResponse<Record<string, number>>>(
    "/dashboard/pipeline",
  );

  return response.data.data as Record<string, number>;
};

export const getUpcomingInterviews = async (): Promise<InterviewData[]> => {
  const response = await api.get<ApiResponse<InterviewData[]>>(
    "/dashboard/upcoming-interviews",
  );

  return response.data.data as InterviewData[];
};

export const getRecentApplications = async (): Promise<ApplicationData[]> => {
  const response = await api.get<ApiResponse<ApplicationData[]>>(
    "/dashboard/recent-applications",
  );

  return response.data.data as ApplicationData[];
};
