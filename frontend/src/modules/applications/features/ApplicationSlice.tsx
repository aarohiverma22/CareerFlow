import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ApplicationData } from "../../../utils/types/applicationTypes";
import type { Pagination } from "../../../utils/types/interviewTypes";
import type { ApplicationAnalytics } from "../../../utils/types/applicationTypes";
import {
  createApplication,
  deleteApplication,
  fetchApplications,
  fetchApplicationsAnalytics,
  fetchApplicationsPipeline,
  updateApplication,
} from "./ApplicationThunk";

interface ApplicationsState {
  applications: ApplicationData[];
  pagination: Pagination | null;
  analytics: ApplicationAnalytics | null;
  pipeline: Record<string, number> | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ApplicationsState = {
  applications: [],
  pagination: null,
  analytics: null,
  pipeline: null,
  status: "idle",
  error: null,
};

const applicationsSlice = createSlice({
  name: "applications",
  initialState,
  reducers: {
    setApplications: (
      state,
      action: PayloadAction<{
        applications: ApplicationData[];
        pagination: Pagination;
      }>,
    ) => {
      state.applications = action.payload.applications;
      state.pagination = action.payload.pagination;
      state.status = "succeeded";
      state.error = null;
    },
    setAnalytics: (state, action: PayloadAction<ApplicationAnalytics>) => {
      state.analytics = action.payload;
    },
    setPipeline: (state, action: PayloadAction<Record<string, number>>) => {
      state.pipeline = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createApplication.fulfilled, (state, action) => {
        state.status = "idle";
        state.error = null;

        if (action.payload) {
          state.applications = [action.payload, ...(state.applications ?? [])];
        }
      })
      .addCase(createApplication.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to add application.";
      })
      .addCase(fetchApplications.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchApplications.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.applications = action.payload?.data ?? [];
        state.pagination = action.payload?.pagination ?? null;
      })
      .addCase(fetchApplications.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to fetch applications.";
      })
      .addCase(fetchApplicationsAnalytics.fulfilled, (state, action) => {
        state.analytics = action.payload;
      })
      .addCase(fetchApplicationsAnalytics.rejected, (state, action) => {
        state.error =
          action.error?.message ?? "Unable to fetch applications analytics.";
      })
      .addCase(fetchApplicationsPipeline.fulfilled, (state, action) => {
        state.pipeline = action.payload;
      })
      .addCase(fetchApplicationsPipeline.rejected, (state, action) => {
        state.error =
          action.error?.message ?? "Unable to fetch applications pipeline.";
      })
      .addCase(updateApplication.fulfilled, (state, action) => {
        state.status = "idle";
        state.error = null;

        if (action.payload) {
          state.applications = (state.applications ?? []).map((application) =>
            application._id === action.payload._id
              ? action.payload
              : application,
          );
        }
      })
      .addCase(updateApplication.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to update application.";
      })
      .addCase(deleteApplication.fulfilled, (state, action) => {
        state.status = "idle";
        state.error = null;

        state.applications = (state.applications ?? []).filter(
          (application) => application._id !== action.meta.arg,
        );
      })
      .addCase(deleteApplication.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to delete application.";
      });
  },
});

export const { setApplications, setAnalytics, setPipeline } =
  applicationsSlice.actions;

export default applicationsSlice.reducer;
