import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiResponse } from "../../../api/client";
import type {
  InterviewData,
  InterviewListData,
} from "../../../api/interviewsApi";
import { api } from "../../../api/axios";
import type {
  InterviewAnalytics,
  ListInterviewsParams,
} from "../../../utils/types/interviewTypes";

export const createInterview = createAsyncThunk<
  InterviewData,
  Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">
>("interviews/create", async (payload) => {
  const response = await api.post<ApiResponse<InterviewData>>("/interviews", payload);

  return response.data.data as InterviewData;
});

export const fetchInterviews = createAsyncThunk<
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

  const response = await api.get<ApiResponse<InterviewListData>>(
    `/interviews${queryString ? `?${queryString}` : ""}`,
  );

  return response.data.data as InterviewListData;
});

export const fetchInterviewAnalytics = createAsyncThunk<
  InterviewAnalytics,
  void
>("interviews/analytics", async () => {
  const response = await api.get<ApiResponse<InterviewAnalytics>>(
    "/interviews/analytics",
  );

  return response.data.data as InterviewAnalytics;
});

export const updateInterview = createAsyncThunk<
  InterviewData,
  {
    id: string;
    data: Partial<
      Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">
    >;
  }
>("interviews/update", async ({ id, data }) => {
  const response = await api.patch<ApiResponse<InterviewData>>(
    `/interviews/${id}`,
    data,
  );

  return response.data.data as InterviewData;
});

export const deleteInterview = createAsyncThunk<void, string>(
  "interviews/delete",
  async (id) => {
    await api.delete(`/interviews/${id}`);
  },
);
