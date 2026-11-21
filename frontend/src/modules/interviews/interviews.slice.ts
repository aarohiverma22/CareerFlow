import { createSlice } from "@reduxjs/toolkit";
import { createInterview, deleteInterview, fetchInterviews, fetchInterviewAnalytics, updateInterview } from "./interviews.thunk";
import type { InterviewData, InterviewAnalytics, Pagination } from "./interviews.types";

interface InterviewsState {
  interviews: InterviewData[];
  pagination: Pagination | null;
  analytics: InterviewAnalytics | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: InterviewsState = {
  interviews: [],
  pagination: null,
  analytics: null,
  status: "idle",
  error: null,
};

const interviewsSlice = createSlice({
  name: "interviews",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createInterview.fulfilled, () => initialState)
      .addCase(createInterview.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to add interview.";
      })
      .addCase(fetchInterviews.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchInterviews.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.interviews = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchInterviews.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to fetch interviews.";
      })
      .addCase(fetchInterviewAnalytics.fulfilled, (state, action) => {
        state.analytics = action.payload;
      })
      .addCase(fetchInterviewAnalytics.rejected, (state, action) => {
        state.error = action.error?.message ?? "Unable to fetch interviews analytics.";
      })
      .addCase(updateInterview.fulfilled, () => initialState)
      .addCase(updateInterview.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to update interview.";
      })
      .addCase(deleteInterview.fulfilled, () => initialState)
      .addCase(deleteInterview.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Unable to delete interview.";
      });
  },
});

export default interviewsSlice.reducer;
