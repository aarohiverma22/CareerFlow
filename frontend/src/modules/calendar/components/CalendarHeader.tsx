import { CalendarDays, Clock3, CircleCheck } from "lucide-react";
import StatCard from "../../../componenets/reusable/StatCard";
import Button from "../../../componenets/reusable/Button";
import { useAppSelector } from "../../../store/hooks";

interface CalendarHeaderProps {
  onAddInterview: () => void;
}

const CalendarHeader = ({ onAddInterview }: CalendarHeaderProps) => {
  const analytics = useAppSelector((state) => state.interviews.analytics);

  return (
    <section className="w-full">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Calendar
          </h1>

          <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Manage your interviews and track your upcoming job activities.
          </p>
        </div>

        <Button
          text="Add Interview"
          icon={<CalendarDays size={18} />}
          className="w-full sm:w-auto"
          onClick={onAddInterview}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Interviews"
          value={analytics?.totalInterviews ?? 0}
          subtitle="Total interviews"
          icon={<CalendarDays size={20} />}
        />

        <StatCard
          title="Pending"
          value={analytics?.pendingInterviews ?? 0}
          subtitle="Awaiting action"
          icon={<Clock3 size={20} />}
        />

        <StatCard
          title="Completed"
          value={analytics?.completedInterviews ?? 0}
          subtitle="Completed interviews"
          icon={<CircleCheck size={20} />}
        />
      </div>
    </section>
  );
};

export default CalendarHeader;
