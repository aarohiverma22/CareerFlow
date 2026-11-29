import { api } from "./axios";
import type { ApiResponse } from "./client";

export const APPLICATION_STATUSES = [
  "Applied",
  "Screening",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface ApplicationData {
  _id: string;
  userId: string;
  company: string;
  jobTitle: string;
  status: ApplicationStatus;
  dateApplied: string;
  location: string;
  salaryMin?: number;
  salaryMax?: number;
  jobUrl?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApplicationListData {
  data: ApplicationData[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

interface ListApplicationsParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sort?: "newest" | "oldest";
}

export const createApplication = async (
  data: Omit<ApplicationData, "_id" | "userId" | "createdAt" | "updatedAt">,
): Promise<ApplicationData> => {
  const response = await api.post<ApiResponse<ApplicationData>>(
    "/applications",
    data,
  );

  return response.data.data as ApplicationData;
};

export const getApplications = async (
  params?: ListApplicationsParams,
): Promise<ApplicationListData> => {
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

  if (params?.sort) {
    query.set("sort", params.sort);
  }

  const queryString = query.toString();

  const response = await api.get<ApiResponse<ApplicationData[]>>(
    `/applications${queryString ? `?${queryString}` : ""}`,
  );

  return {
    data: response.data.data ?? [],
    pagination: response.data.pagination!,
  };
};

export const getApplication = async (id: string): Promise<ApplicationData> => {
  const response = await api.get<ApiResponse<ApplicationData>>(
    `/applications/${id}`,
  );

  return response.data.data as ApplicationData;
};

export const updateApplication = async (
  id: string,
  data: Partial<Omit<ApplicationData, "_id" | "userId" | "createdAt" | "updatedAt">>,
): Promise<ApplicationData> => {
  const response = await api.patch<ApiResponse<ApplicationData>>(
    `/applications/${id}`,
    data,
  );

  return response.data.data as ApplicationData;
};

export const deleteApplication = async (id: string): Promise<null> => {
  const response = await api.delete<ApiResponse<null>>(`/applications/${id}`);

  return response.data.data as null;
};

export const getApplicationsAnalytics = async (): Promise<{
  totalApplications: number;
  activeInterviews: number;
  pendingOffers: number;
  responseRate: number;
}> => {
  const response = await api.get<
    ApiResponse<{
      totalApplications: number;
      activeInterviews: number;
      pendingOffers: number;
      responseRate: number;
    }>
  >("/applications/analytics");

  return response.data.data as {
    totalApplications: number;
    activeInterviews: number;
    pendingOffers: number;
    responseRate: number;
  };
};

export const getApplicationPipeline = async (): Promise<
  Record<string, number>
> => {
  const response = await api.get<ApiResponse<Record<string, number>>>(
    "/applications/pipeline",
  );

  return response.data.data as Record<string, number>;
};
