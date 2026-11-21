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

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface InterviewListData {
  data: InterviewData[];
  pagination: Pagination;
}

export interface InterviewAnalytics {
  totalInterviews: number;
  pendingInterviews: number;
  completedInterviews: number;
}

export interface ListInterviewsParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  from?: string;
  to?: string;
  sort?: string;
}
