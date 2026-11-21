import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchInterviews } from "../../interviews/interviews.thunk";
import type { InterviewData } from "../../interviews/interviews.types";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
}

export const fetchCalendarEvents = createAsyncThunk<
  CalendarEvent[],
  void
>("calendar/fetchEvents", async (_arg, { dispatch }) => {
  const result = await dispatch(fetchInterviews({ sort: "upcoming", limit: 100 })).unwrap();

  const interviews: InterviewData[] = result.data;

  return interviews.map((interview) => ({
    id: interview._id,
    title: interview.title,
    start: interview.scheduledAt ? interview.scheduledAt.split("T")[0] : "",
  }));
});
