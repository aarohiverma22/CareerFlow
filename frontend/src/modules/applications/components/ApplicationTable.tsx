import { Pencil, Trash2 } from "lucide-react";
import GenericTable, {
  type Column,
} from "../../../componenets/reusable/GenericTable";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { deleteApplication, fetchApplicationsAnalytics } from "../features/ApplicationThunk";
import type { ApplicationData } from "../../../utils/types/applicationTypes";

interface ApplicationRow {
  id: string;
  companyRole: string;
  status: string;
  dateApplied: string;
  location: string;
  salaryRange: string;
  actions: string;
}

interface ApplicationTableProps {
  onEditApplication?: (application: ApplicationData) => void;
}

const ApplicationTable = ({ onEditApplication }: ApplicationTableProps) => {
  const dispatch = useAppDispatch();
  const applications = useAppSelector(
    (state) => state?.applications?.applications,
  );

  const rows: ApplicationRow[] = applications?.map((application) => ({
    id: application._id,
    companyRole: `${application.company} • ${application.jobTitle}`,
    status: application.status,
    dateApplied: new Date(application.dateApplied).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    location: application.location || "-",
    salaryRange:
      application.salaryMin != null || application.salaryMax != null
        ? `${application.salaryMin ?? "-"} - ${application.salaryMax ?? "-"}`
        : "-",
    actions: "actions",
  }));

  const columns: Column<ApplicationRow>[] = [
    {
      key: "companyRole",
      header: "Company & Role",
    },
    {
      key: "status",
      header: "Status",
    },
    {
      key: "dateApplied",
      header: "Date Applied",
    },
    {
      key: "location",
      header: "Location",
    },
    {
      key: "salaryRange",
      header: "Salary Range",
    },
    {
      key: "actions",
      header: "Actions",
      render: (_value, row) => {
        const application = applications.find((item) => item._id === row.id);

        if (!application) {
          return null;
        }

        const handleDelete = async () => {
          await dispatch(deleteApplication(application._id)).unwrap();
          dispatch(fetchApplicationsAnalytics());
        };

        return (
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="rounded-md p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
              aria-label="Edit application"
              onClick={() => onEditApplication?.(application)}
            >
              <Pencil size={16} />
            </button>

            <button
              type="button"
              className="rounded-md p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
              aria-label="Delete application"
              onClick={handleDelete}
            >
              <Trash2 size={16} />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <section className="min-w-0 w-full">
      <GenericTable columns={columns} data={rows} />
    </section>
  );
};

export default ApplicationTable;
