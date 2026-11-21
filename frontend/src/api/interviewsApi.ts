import { apiRequest } from "./client";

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

export const createInterview = (
  data: Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">,
): Promise<InterviewData> =>
  apiRequest<InterviewData>("/interviews", {
    method: "POST",
    body: data,
  });

export const getInterviews = (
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

  return apiRequest<InterviewListData>(
    `/interviews${queryString ? `?${queryString}` : ""}`,
  );
};

export const getInterview = (id: string): Promise<InterviewData> =>
  apiRequest<InterviewData>(`/interviews/${id}`);

export const updateInterview = (
  id: string,
  data: Partial<Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">>,
): Promise<InterviewData> =>
  apiRequest<InterviewData>(`/interviews/${id}`, {
    method: "PATCH",
    body: data,
  });

export const deleteInterview = (id: string): Promise<null> =>
  apiRequest<null>(`/interviews/${id}`, {
    method: "DELETE",
  });

export const getInterviewAnalytics = (): Promise<{
  totalInterviews: number;
  pendingInterviews: number;
  completedInterviews: number;
}> =>
  apiRequest<{
    totalInterviews: number;
    pendingInterviews: number;
    completedInterviews: number;
  }>("/interviews/analytics");
