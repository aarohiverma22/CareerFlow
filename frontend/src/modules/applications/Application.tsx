import { useEffect, useState } from "react";
import ApplicationHeader from "./components/ApplicationHeader";
import ApplicationTable from "./components/ApplicationTable";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import Pagination from "../../componenets/reusable/GenericPagination";
import {
  APPLICATION_STATUSES,
  type ApplicationData,
} from "../../utils/types/applicationTypes";
import {
  fetchApplications,
  fetchApplicationsAnalytics,
  fetchApplicationsPipeline,
} from "./features/ApplicationThunk";

const Application = () => {
  const dispatch = useAppDispatch();
  const pagination = useAppSelector((state) => state.applications.pagination);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] =
    useState<ApplicationData | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    dispatch(
      fetchApplications({
        page,
        limit,
        status: status || undefined,
        search: search || undefined,
        sort,
      }),
    );
    dispatch(fetchApplicationsAnalytics());
    dispatch(fetchApplicationsPipeline());
  }, [dispatch, page, limit, status, search, sort]);

  const openAdd = () => {
    setEditingApplication(null);
    setIsModalOpen(true);
  };

  const openEdit = (application: ApplicationData) => {
    setEditingApplication(application);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="flex min-w-0 flex-col gap-6 m-5">
      <ApplicationHeader
        isOpen={isModalOpen}
        onClose={closeModal}
        isEdit={Boolean(editingApplication)}
        initialValues={editingApplication}
        onAddApplication={openAdd}
      />

      <ApplicationTable onEditApplication={openEdit} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            aria-label="Filter applications by status"
            className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20"
          >
            <option value="">All Statuses</option>
            {APPLICATION_STATUSES?.map((applicationStatus) => (
              <option key={applicationStatus} value={applicationStatus}>
                {applicationStatus}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as "newest" | "oldest");
              setPage(1);
            }}
            aria-label="Sort applications"
            className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <Pagination
          page={page}
          limit={limit}
          total={pagination?.total ?? 0}
          query={search}
          onPageChange={setPage}
          onLimitChange={setLimit}
          onQueryChange={setSearch}
          loading={false}
        />
      </div>
    </div>
  );
};

export default Application;
