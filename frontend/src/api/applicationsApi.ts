import { apiRequest } from "./client";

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

export const createApplication = (
  data: Omit<ApplicationData, "_id" | "userId" | "createdAt" | "updatedAt">,
): Promise<ApplicationData> =>
  apiRequest<ApplicationData>("/applications", {
    method: "POST",
    body: data,
  });

export const getApplications = (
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

  return apiRequest<ApplicationListData>(
    `/applications${queryString ? `?${queryString}` : ""}`,
  );
};

export const getApplication = (id: string): Promise<ApplicationData> =>
  apiRequest<ApplicationData>(`/applications/${id}`);

export const updateApplication = (
  id: string,
  data: Partial<Omit<ApplicationData, "_id" | "userId" | "createdAt" | "updatedAt">>,
): Promise<ApplicationData> =>
  apiRequest<ApplicationData>(`/applications/${id}`, {
    method: "PATCH",
    body: data,
  });

export const deleteApplication = (id: string): Promise<null> =>
  apiRequest<null>(`/applications/${id}`, {
    method: "DELETE",
  });

export const getApplicationsAnalytics = (): Promise<{
  totalApplications: number;
  activeInterviews: number;
  pendingOffers: number;
  responseRate: number;
}> =>
  apiRequest<{
    totalApplications: number;
    activeInterviews: number;
    pendingOffers: number;
    responseRate: number;
  }>("/applications/analytics");

export const getApplicationPipeline = (): Promise<Record<string, number>> =>
  apiRequest<Record<string, number>>("/applications/pipeline");
