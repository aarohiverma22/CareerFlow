import { api } from "./axios";
import type { ApiResponse } from "./client";

export const INTERVIEW_TYPES = [
  "Phone",
  "Video",
  "In-person",
  "Technical",
  "HR",
  "Other",
] as const;

export const INTERVIEW_STATUSES = [
  "Scheduled",
  "Completed",
  "Cancelled",
  "Rescheduled",
] as const;

export interface InterviewData {
  _id: string;
  userId: string;
  applicationId: string | null;
  title: string;
  company: string;
  type: string;
  status: string;
  scheduledAt: string;
  durationMinutes: number;
  location: string;
  meetingUrl: string;
  interviewerName: string;
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface InterviewListData {
  data: InterviewData[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

interface ListInterviewsParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  from?: string;
  to?: string;
  sort?: "upcoming" | "oldest" | "newest";
}

export const createInterview = async (
  data: Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">,
): Promise<InterviewData> => {
  const response = await api.post<ApiResponse<InterviewData>>("/interviews", data);

  return response.data.data as InterviewData;
};

export const getInterviews = async (
  params?: ListInterviewsParams,
): Promise<InterviewListData> => {
  const query = new URLSearchParams();

  if (params?.page) {
    query.set("page", String(params.page));
  }

  if (params?.limit) {
    query.set("limit", String(params.limit));
  }

  if (params?.status) {
    query.set("status", params.status);
  }

  if (params?.search) {
    query.set("search", params.search);
  }

  if (params?.from) {
    query.set("from", params.from);
  }

  if (params?.to) {
    query.set("to", params.to);
  }

  if (params?.sort) {
    query.set("sort", params.sort);
  }

  const queryString = query.toString();

  const response = await api.get<ApiResponse<InterviewListData>>(
    `/interviews${queryString ? `?${queryString}` : ""}`,
  );

  return response.data.data as InterviewListData;
};

export const getInterview = async (id: string): Promise<InterviewData> => {
  const response = await api.get<ApiResponse<InterviewData>>(`/interviews/${id}`);

  return response.data.data as InterviewData;
};

export const updateInterview = async (
  id: string,
  data: Partial<Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">>,
): Promise<InterviewData> => {
  const response = await api.patch<ApiResponse<InterviewData>>(
    `/interviews/${id}`,
    data,
  );

  return response.data.data as InterviewData;
};

export const deleteInterview = async (id: string): Promise<null> => {
  const response = await api.delete<ApiResponse<null>>(`/interviews/${id}`);

  return response.data.data as null;
};

export const getInterviewAnalytics = async (): Promise<{
  totalInterviews: number;
  pendingInterviews: number;
  completedInterviews: number;
}> => {
  const response = await api.get<
    ApiResponse<{
      totalInterviews: number;
      pendingInterviews: number;
      completedInterviews: number;
    }>
  >("/interviews/analytics");

  return response.data.data as {
    totalInterviews: number;
    pendingInterviews: number;
    completedInterviews: number;
  };
};
