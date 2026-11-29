import { useAppSelector } from "../../store/hooks";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import type { EventClickArg } from "@fullcalendar/core";
import type { InterviewData } from "../../utils/types/interviewTypes";

interface CalendarViewProps {
  onEventClick?: (interview: InterviewData) => void;
}

const CalendarView = ({ onEventClick }: CalendarViewProps) => {
  const events = useAppSelector((state) => state.calendar.events);

  const handleEventClick = (info: EventClickArg) => {
    const selectedEvent = events.find((event) => event.id === info.event.id);

    if (selectedEvent) {
      onEventClick?.(selectedEvent.interview);
    }
  };

  return (
    <section className="min-w-0 w-full rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="min-w-0">
        <FullCalendar
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          events={events}
          height="auto"
          dayMaxEvents={3}
          eventDisplay="block"
          displayEventTime={false}
          eventClick={handleEventClick}
          eventContent={(arg) => {
            const interview = arg.event.extendedProps
              .interview as InterviewData;

            return (
              <div className="flex min-w-0 flex-col overflow-hidden px-1 py-0.5 text-xs">
                <span className="truncate font-semibold">
                  {interview.company}
                </span>

                <span className="truncate">{interview.title}</span>
              </div>
            );
          }}
        />
      </div>
    </section>
  );
};

export default CalendarView;
