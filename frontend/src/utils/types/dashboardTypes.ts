export type ApplicationStatus =
  | "Applied"
  | "Screening"
  | "Interview"
  | "Offer"
  | "Rejected"
  | "Withdrawn";

export interface ApplicationRecord {
  id: number;
  company: string;
  jobTitle: string;
  status: ApplicationStatus;
  dateApplied: string;
}

export interface InterviewRecord {
  id: number;
  company: string;
  jobTitle: string;
  interviewType: string;
  date: string;
  time: string;
}

export interface DashboardAnalytics {
  totalApplications: number;
  upcomingInterviews: number;
  offersReceived: number;
  responseRate: number;
}

export interface DashboardPipeline {
  [status: string]: number;
}

export interface UpcomingInterview {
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

export interface RecentApplication {
  _id: string;
  userId: string;
  company: string;
  jobTitle: string;
  status: string;
  dateApplied: string;
  location: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
  jobUrl?: string | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardState {
  analytics: DashboardAnalytics | null;
  pipeline: DashboardPipeline | null;
  upcomingInterviews: UpcomingInterview[];
  recentApplications: RecentApplication[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}
