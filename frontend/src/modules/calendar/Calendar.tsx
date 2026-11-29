import { useEffect, useState } from "react";
import CalendarView from "./CalendarView";
import CalendarHeader from "./components/CalendarHeader";
import InterviewFormModal from "../interviews/components/InterviewFormModal";

import { useAppDispatch } from "../../store/hooks";
import { fetchCalendarEvents } from "./features/CalendarThunk";

import { fetchInterviewAnalytics } from "../interviews/features/InterviewThunk";

import {
  fetchDashboardAnalytics,
  fetchDashboardPipeline,
  fetchUpcomingInterviews,
  fetchRecentApplications,
} from "../dashboard/features/DashboardThunk";

import type { InterviewData } from "../../utils/types/interviewTypes";

const Calendar = () => {
  const dispatch = useAppDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingInterview, setEditingInterview] =
    useState<InterviewData | null>(null);

  useEffect(() => {
    dispatch(fetchCalendarEvents());
    dispatch(fetchInterviewAnalytics());
  }, [dispatch]);

  const refreshAfterInterviewChange = () => {
    dispatch(fetchCalendarEvents());
    dispatch(fetchInterviewAnalytics());

    dispatch(fetchDashboardAnalytics());
    dispatch(fetchDashboardPipeline());
    dispatch(fetchUpcomingInterviews());
    dispatch(fetchRecentApplications());
  };

  const openAdd = () => {
    setEditingInterview(null);
    setIsModalOpen(true);
  };

  const openEdit = (interview: InterviewData) => {
    setEditingInterview(interview);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingInterview(null);
  };

  return (
    <div className="m-5 flex min-w-0 flex-col gap-6">
      <CalendarHeader onAddInterview={openAdd} />

      <CalendarView onEventClick={openEdit} />

      <InterviewFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        isEdit={Boolean(editingInterview)}
        initialValues={editingInterview}
        onSaved={refreshAfterInterviewChange}
        onDeleted={refreshAfterInterviewChange}
      />
    </div>
  );
};

export default Calendar;
