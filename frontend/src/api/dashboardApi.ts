import { apiRequest } from "./client";
import type { ApplicationData } from "./applicationsApi";
import type { InterviewData } from "./interviewsApi";

export interface DashboardAnalyticsData {
  totalApplications: number;
  upcomingInterviews: number;
  offersReceived: number;
  responseRate: number;
}

export const getDashboardAnalytics = (): Promise<DashboardAnalyticsData> =>
  apiRequest<DashboardAnalyticsData>("/dashboard/analytics");

export const getDashboardPipeline = (): Promise<Record<string, number>> =>
  apiRequest<Record<string, number>>("/dashboard/pipeline");

export const getUpcomingInterviews = (): Promise<InterviewData[]> =>
  apiRequest<InterviewData[]>("/dashboard/upcoming-interviews");

export const getRecentApplications = (): Promise<ApplicationData[]> =>
  apiRequest<ApplicationData[]>("/dashboard/recent-applications");
