import {
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  TrendingUp,
  Plus,
} from "lucide-react";
import Button from "../../../componenets/reusable/Button";
import StatCard from "../../../componenets/reusable/StatCard";
import { useAppSelector } from "../../../store/hooks";
import AddApplicationModal from "./AddApplicationModal";
import type { ApplicationData } from "../../../utils/types/applicationTypes";

interface ApplicationHeaderProps {
  isOpen: boolean;
  onClose: () => void;
  isEdit?: boolean;
  initialValues?: ApplicationData | null;
  onAddApplication: () => void;
}

const ApplicationHeader = ({
  isOpen,
  onClose,
  isEdit = false,
  initialValues = null,
  onAddApplication,
}: ApplicationHeaderProps) => {
  const analytics = useAppSelector((state) => state?.applications?.analytics);

  return (
    <section className="w-full">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Applications
          </h1>

          <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Manage and track your job application pipeline and interview status.
          </p>
        </div>

        <div className="shrink-0">
          <Button
            text="Add Application"
            icon={<Plus size={18} />}
            className="w-full sm:w-auto"
            onClick={onAddApplication}
          />
        </div>
      </div>

      {/* Statistic Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={analytics?.totalApplications ?? 0}
          subtitle="All recorded applications"
          icon={<BriefcaseBusiness size={20} />}
        />

        <StatCard
          title="Active Interviews"
          value={analytics?.activeInterviews ?? 0}
          subtitle="Interviews in progress"
          icon={<CalendarDays size={20} />}
        />

        <StatCard
          title="Pending Offers"
          value={analytics?.pendingOffers ?? 0}
          subtitle="Offers pending"
          icon={<Clock3 size={20} />}
        />

        <StatCard
          title="Response Rate"
          value={`${analytics?.responseRate ?? 0}%`}
          subtitle="Applications with a response"
          icon={<TrendingUp size={20} />}
        />
      </div>

      {/* Add / Edit Application Modal */}
      <AddApplicationModal
        isOpen={isOpen}
        onClose={onClose}
        isEdit={isEdit}
        initialValues={initialValues}
      />
    </section>
  );
};

export default ApplicationHeader;
