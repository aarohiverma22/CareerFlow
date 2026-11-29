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
    const interviews = await dispatch(
      fetchInterviews({
        limit: 100,
      }),
    ).unwrap();

    return interviews
      .filter(
        (interview) =>
          interview.scheduledAt &&
          !Number.isNaN(new Date(interview.scheduledAt).getTime()),
      )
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
  },
);
