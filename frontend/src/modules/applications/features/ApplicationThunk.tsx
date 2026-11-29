import { createAsyncThunk } from "@reduxjs/toolkit";
import type {
  ApplicationData,
  ApplicationListData,
} from "../../../api/applicationsApi";
import type {
  ApplicationAnalytics,
  CreateApplicationPayload,
  ListApplicationsParams,
} from "../../../utils/types/applicationTypes";
import { apiRequest, apiRequestWithPagination } from "../../../api/client";

export const createApplication = createAsyncThunk<
  ApplicationData,
  CreateApplicationPayload
>("applications/create", async (payload) => {
  const application = await apiRequest<ApplicationData>("/applications", {
    method: "POST",
    body: payload,
  });

  return application;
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

  const response = await apiRequestWithPagination<ApplicationData[]>(
    `/applications${queryString ? `?${queryString}` : ""}`,
  );

  return {
    data: response.data ?? [],
    pagination: response.pagination!,
  };
});

export const fetchApplicationsAnalytics = createAsyncThunk<
  ApplicationAnalytics,
  void
>("applications/analytics", async () => {
  return await apiRequest<ApplicationAnalytics>("/applications/analytics");
});

export const fetchApplicationsPipeline = createAsyncThunk<
  Record<string, number>,
  void
>("applications/pipeline", async () => {
  return await apiRequest<Record<string, number>>("/applications/pipeline");
});

export const updateApplication = createAsyncThunk<
  ApplicationData,
  { id: string; data: Partial<CreateApplicationPayload> }
>("applications/update", async ({ id, data }) => {
  const application = await apiRequest<ApplicationData>(`/applications/${id}`, {
    method: "PATCH",
    body: data,
  });

  return application;
});

export const deleteApplication = createAsyncThunk<void, string>(
  "applications/delete",
  async (id) => {
    await apiRequest<null>(`/applications/${id}`, {
      method: "DELETE",
    });
  },
);
