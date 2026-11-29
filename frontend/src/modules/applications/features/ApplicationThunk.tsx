import { createRequestThunk } from "../../../utils/interceptor/requestThunk";
import axiosInstance from "../../../utils/interceptor/axiosInstance";
import { API_APPLICATIONS_PATHS_NEW } from "../../../utils/constants/api_constants";
import type { ApiResponse } from "../../../utils/interceptor/axiosInstance";
import type {
  ApplicationAnalytics,
  ApplicationData,
  ApplicationListData,
  CreateApplicationPayload,
  ListApplicationsParams,
} from "../../../utils/types/applicationTypes";

export const createApplication = createRequestThunk<
  ApplicationData,
  CreateApplicationPayload
>("applications/create", async (payload) => {
  const response = await axiosInstance.post<ApiResponse<ApplicationData>>(
    API_APPLICATIONS_PATHS_NEW.base,
    payload,
  );

  return response.data.data as ApplicationData;
});

export const fetchApplications = createRequestThunk<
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

  const response = await axiosInstance.get<ApiResponse<ApplicationData[]>>(
    `${API_APPLICATIONS_PATHS_NEW.base}${queryString ? `?${queryString}` : ""}`,
  );

  const responseData = response.data;

  return {
    data: responseData.data ?? [],
    pagination: responseData.pagination ?? {
      page: params?.page ?? 1,
      limit: params?.limit ?? 10,
      total: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    },
  };
});

export const fetchApplicationsAnalytics = createRequestThunk<
  ApplicationAnalytics,
  void
>("applications/analytics", async () => {
  const response = await axiosInstance.get<ApiResponse<ApplicationAnalytics>>(
    API_APPLICATIONS_PATHS_NEW.analytics,
  );

  return response.data.data as ApplicationAnalytics;
});

export const fetchApplicationsPipeline = createRequestThunk<
  Record<string, number>,
  void
>("applications/pipeline", async () => {
  const response = await axiosInstance.get<ApiResponse<Record<string, number>>>(
    API_APPLICATIONS_PATHS_NEW.pipeline,
  );

  return response.data.data as Record<string, number>;
});

export const updateApplication = createRequestThunk<
  ApplicationData,
  { id: string; data: Partial<CreateApplicationPayload> }
>("applications/update", async ({ id, data }) => {
  const response = await axiosInstance.patch<ApiResponse<ApplicationData>>(
    `${API_APPLICATIONS_PATHS_NEW.base}/${id}`,
    data,
  );

  return response.data.data as ApplicationData;
});

export const deleteApplication = createRequestThunk<void, string>(
  "applications/delete",
  async (id) => {
    await axiosInstance.delete(`${API_APPLICATIONS_PATHS_NEW.base}/${id}`);
  },
);
