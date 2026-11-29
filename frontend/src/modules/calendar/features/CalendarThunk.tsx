import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchInterviews } from "../../interviews/features/InterviewThunk";
import type { InterviewData } from "../../../api/interviewsApi";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  interview: InterviewData;
}

export const fetchCalendarEvents = createAsyncThunk<
  CalendarEvent[],
  void,
  { rejectValue: string }
>("calendar/fetchEvents", async (_arg, { dispatch, rejectWithValue }) => {
  try {
    const result = await dispatch(
      fetchInterviews({
        sort: "upcoming",
        limit: 100,
      }),
    ).unwrap();

    // apiRequest currently unwraps the API's data property.
    // Therefore, result may already be an array.
    const interviews = (
      Array.isArray(result) ? result : (result?.data ?? [])
    ) as InterviewData[];

    return interviews
      .filter((interview) => {
        if (!interview.scheduledAt) return false;

        return !Number.isNaN(new Date(interview.scheduledAt).getTime());
      })
      .map((interview) => {
        const startDate = new Date(interview.scheduledAt);

        const endDate = new Date(
          startDate.getTime() + (interview.durationMinutes || 30) * 60 * 1000,
        );

        return {
          id: interview._id,
          title: `${interview.company} - ${interview.title}`,
          start: startDate.toISOString(),
          end: endDate.toISOString(),
          interview,
        };
      });
  } catch (error) {
    return rejectWithValue(
      error instanceof Error
        ? error.message
        : "Unable to fetch calendar events.",
    );
  }
});
