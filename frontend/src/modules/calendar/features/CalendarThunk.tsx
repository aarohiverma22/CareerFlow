import { createRequestThunk } from "../../../utils/interceptor/requestThunk";
import type { InterviewData } from "../../../utils/types/interviewTypes";
import { fetchInterviews } from "../../interviews/features/InterviewThunk";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  interview: InterviewData;
}

export const fetchCalendarEvents = createRequestThunk<CalendarEvent[], void>(
  "calendar/fetchEvents",
  async (_arg, { dispatch }) => {
    const response = await dispatch(
      fetchInterviews({
        limit: 100,
      }),
    ).unwrap();

    const interviews = response.data ?? [];

    return interviews
      .filter((interview) => {
        return (
          interview.scheduledAt &&
          !Number.isNaN(Date.parse(interview.scheduledAt))
        );
      })
      .map((interview) => {
        const startDate = new Date(interview.scheduledAt);

        const duration = interview.durationMinutes || 30;

        const endDate = new Date(startDate.getTime() + duration * 60 * 1000);

        return {
          id: interview._id,
          title: `${interview.company} - ${interview.title}`,
          start: startDate.toISOString(),
          end: endDate.toISOString(),
          interview,
        };
      });
  },
);
