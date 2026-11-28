import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchInterviews } from "../../interviews/features/InterviewThunk";
import type { InterviewData } from "../../../api/interviewsApi";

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

  return interviews
    .filter((interview) => Boolean(interview.scheduledAt))
    .map((interview) => ({
      id: interview._id,
      title: interview.title,
      start: interview.scheduledAt as string,
      end: new Date(
        new Date(interview.scheduledAt as string).getTime() + (interview.durationMinutes ?? 30) * 60 * 1000,
      ).toISOString(),
    }));
});
