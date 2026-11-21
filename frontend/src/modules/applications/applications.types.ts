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
  salaryMin?: number | null;
  salaryMax?: number | null;
  jobUrl?: string | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApplicationListData {
  data: ApplicationData[];
  pagination: Pagination;
}

export interface ApplicationAnalytics {
  totalApplications: number;
  activeInterviews: number;
  pendingOffers: number;
  responseRate: number;
}

export type ApplicationSort = "newest" | "oldest";

export interface ListApplicationsParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sort?: ApplicationSort;
}

export interface CreateApplicationPayload {
  company: string;
  jobTitle: string;
  status?: ApplicationStatus;
  dateApplied: string;
  location?: string;
  salaryMin?: number;
  salaryMax?: number;
  jobUrl?: string;
  notes?: string;
}
