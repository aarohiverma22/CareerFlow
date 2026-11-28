import { createAsyncThunk } from "@reduxjs/toolkit";
import type {
  InterviewData,
  InterviewListData,
} from "../../../api/interviewsApi";
import { apiRequest } from "../../../api/client";
import type {
  InterviewAnalytics,
  ListInterviewsParams,
} from "../../../utils/types/interviewTypes";

export const createInterview = createAsyncThunk<
  InterviewData,
  Omit<InterviewData, "_id" | "userId" | "createdAt" | "updatedAt">
>("interviews/create", async (payload) => {
  const interview = await apiRequest<InterviewData>("/interviews", {
    method: "POST",
    body: payload,
  });

  return interview;
});

export const fetchInterviews = createAsyncThunk<
  InterviewListData,
  ListInterviewsParams | undefined
>("interviews/fetch", async (params) => {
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

  return await apiRequest<InterviewListData>(
    `/interviews${queryString ? `?${queryString}` : ""}`,
  );
});

export const fetchInterviewAnalytics = createAsyncThunk<
  InterviewAnalytics,
  void
>("interviews/analytics", async () => {
  return await apiRequest<InterviewAnalytics>("/interviews/analytics");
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
  const interview = await apiRequest<InterviewData>(`/interviews/${id}`, {
    method: "PATCH",
    body: data,
  });

  return interview;
});

export const deleteInterview = createAsyncThunk<void, string>(
  "interviews/delete",
  async (id) => {
    await apiRequest<null>(`/interviews/${id}`, {
      method: "DELETE",
    });
  },
);
