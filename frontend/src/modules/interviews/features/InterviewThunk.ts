import { createRequestThunk } from "../../../utils/interceptor/requestThunk";
import axiosInstance from "../../../utils/interceptor/axiosInstance";
import { API_INTERVIEWS_PATHS_NEW } from "../../../utils/constants/api_constants";
import type { ApiResponse } from "../../../utils/interceptor/axiosInstance";
import type {
  InterviewAnalytics,
  InterviewData,
  InterviewListData,
  ListInterviewsParams,
  Pagination,
} from "../../../utils/types/interviewTypes";

export const createInterview = createRequestThunk<
  InterviewData,
  Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">
>("interviews/create", async (payload) => {
  const response = await axiosInstance.post<ApiResponse<InterviewData>>(
    API_INTERVIEWS_PATHS_NEW.base,
    payload,
  );

  return response.data.data as InterviewData;
});

export const fetchInterviews = createRequestThunk<
  InterviewListData,
  ListInterviewsParams | undefined
>("interviews/fetch", async (params) => {
  const query = new URLSearchParams();

  if (params?.page) query.set("page", String(params.page));
  if (params?.limit) query.set("limit", String(params.limit));
  if (params?.status) query.set("status", params.status);
  if (params?.search) query.set("search", params.search);
  if (params?.from) query.set("from", params.from);
  if (params?.to) query.set("to", params.to);
  if (params?.sort) query.set("sort", params.sort);

  const queryString = query.toString();

  interface InterviewApiResponse {
    success: boolean;
    data: InterviewData[];
    pagination: Pagination;
  }

  const response = await axiosInstance.get<InterviewApiResponse>(
    `${API_INTERVIEWS_PATHS_NEW.base}${queryString ? `?${queryString}` : ""}`,
  );

  return {
    data: response.data.data ?? [],
    pagination: response.data.pagination ?? {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    },
  };
});

export const fetchInterviewAnalytics = createRequestThunk<
  InterviewAnalytics,
  void
>("interviews/analytics", async () => {
  const response = await axiosInstance.get<ApiResponse<InterviewAnalytics>>(
    API_INTERVIEWS_PATHS_NEW.analytics,
  );

  return response.data.data as InterviewAnalytics;
});

export const updateInterview = createRequestThunk<
  InterviewData,
  {
    id: string;
    data: Partial<
      Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">
    >;
  }
>("interviews/update", async ({ id, data }) => {
  const response = await axiosInstance.patch<ApiResponse<InterviewData>>(
    `${API_INTERVIEWS_PATHS_NEW.base}/${id}`,
    data,
  );

  return response.data.data as InterviewData;
});

export const deleteInterview = createRequestThunk<void, string>(
  "interviews/delete",
  async (id) => {
    await axiosInstance.delete(`${API_INTERVIEWS_PATHS_NEW.base}/${id}`);
  },
);
