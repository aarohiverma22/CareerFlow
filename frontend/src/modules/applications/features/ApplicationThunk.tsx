import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiResponse } from "../../../api/client";
import type {
  ApplicationData,
  ApplicationListData,
} from "../../../api/applicationsApi";
import type {
  ApplicationAnalytics,
  CreateApplicationPayload,
  ListApplicationsParams,
} from "../../../utils/types/applicationTypes";
import { api } from "../../../api/axios";

export const createApplication = createAsyncThunk<
  ApplicationData,
  CreateApplicationPayload
>("applications/create", async (payload) => {
  const response = await api.post<ApiResponse<ApplicationData>>(
    "/applications",
    payload,
  );

  return response.data.data as ApplicationData;
});

export const fetchApplications = createAsyncThunk<
  ApplicationListData,
  ListApplicationsParams | undefined
>("applications/fetch", async (params) => {
  const query = new URLSearchParams();

  if (params?.page) query.set("page", String(params.page));
  if (params?.limit) query.set("limit", String(params.limit));
  if (params?.status) query.set("status", params.status);
  if (params?.search) query.set("search", params.search);
  if (params?.sort) query.set("sort", params.sort);

  const queryString = query.toString();

  const response = await api.get<ApiResponse<ApplicationData[]>>(
    `/applications${queryString ? `?${queryString}` : ""}`,
  );

  return {
    data: response.data.data ?? [],
    pagination: response.data.pagination!,
  };
});

export const fetchApplicationsAnalytics = createAsyncThunk<
  ApplicationAnalytics,
  void
>("applications/analytics", async () => {
  const response = await api.get<ApiResponse<ApplicationAnalytics>>(
    "/applications/analytics",
  );

  return response.data.data as ApplicationAnalytics;
});

export const fetchApplicationsPipeline = createAsyncThunk<
  Record<string, number>,
  void
>("applications/pipeline", async () => {
  const response = await api.get<ApiResponse<Record<string, number>>>(
    "/applications/pipeline",
  );

  return response.data.data as Record<string, number>;
});

export const updateApplication = createAsyncThunk<
  ApplicationData,
  { id: string; data: Partial<CreateApplicationPayload> }
>("applications/update", async ({ id, data }) => {
  const response = await api.patch<ApiResponse<ApplicationData>>(
    `/applications/${id}`,
    data,
  );

  return response.data.data as ApplicationData;
});

export const deleteApplication = createAsyncThunk<void, string>(
  "applications/delete",
  async (id) => {
    await api.delete(`/applications/${id}`);
  },
);
