import { useEffect } from "react";
import { Formik, Form } from "formik";
import { X } from "lucide-react";
import { useAppDispatch } from "../../../store/hooks";
import { interviewValidationSchema } from "../../../utils/validations/interviewValidation";
import Button from "../../../componenets/reusable/Button";
import Input from "../../../componenets/reusable/Input";
import type {
  INTERVIEW_STATUSES,
  INTERVIEW_TYPES,
  InterviewData,
} from "../../../utils/types/interviewTypes";
import {
  createInterview,
  deleteInterview,
  updateInterview,
} from "../features/InterviewThunk";

interface InterviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEdit?: boolean;
  initialValues?: InterviewData | null;
  onSaved?: () => void;
  onDeleted?: () => void;
}

interface InterviewFormValues {
  title: string;
  company: string;
  type: string;
  status: string;
  scheduledAt: string;
  durationMinutes: string;
  location: string;
  meetingUrl: string;
  interviewerName: string;
  notes: string;
}

const getInitialValues = (): InterviewFormValues => ({
  title: "",
  company: "",
  type: "Video",
  status: "Scheduled",
  scheduledAt: "",
  durationMinutes: "60",
  location: "",
  meetingUrl: "",
  interviewerName: "",
  notes: "",
});

const toFormValues = (interview: InterviewData): InterviewFormValues => ({
  title: interview.title ?? "",
  company: interview.company ?? "",
  type: interview.type ?? "Video",
  status: interview.status ?? "Scheduled",
  scheduledAt: interview.scheduledAt
    ? new Date(interview.scheduledAt).toISOString().split("T")[0]
    : "",
  durationMinutes:
    interview.durationMinutes != null
      ? String(interview.durationMinutes)
      : "60",
  location: interview.location ?? "",
  meetingUrl: interview.meetingUrl ?? "",
  interviewerName: interview.interviewerName ?? "",
  notes: interview.notes ?? "",
});

const InterviewFormModal = ({
  isOpen,
  onClose,
  isEdit = false,
  initialValues = null,
  onSaved,
  onDeleted,
}: InterviewFormModalProps) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="interview-form-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-gray-200 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2
              id="interview-form-title"
              className="text-lg font-semibold text-gray-900 sm:text-xl"
            >
              {isEdit ? "Edit Interview" : "Schedule Interview"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {isEdit
                ? "Update the details of your interview."
                : "Add a new interview to your calendar."}
            </p>
          </div>

          <Button
            type="button"
            icon={<X size={20} />}
            aria-label="Close modal"
            buttonClassName="!rounded-lg !border-0 !bg-transparent !px-2 !py-2 !text-gray-400 hover:!bg-gray-100 hover:!text-gray-700"
            onClick={onClose}
          />
        </div>

        <Formik<InterviewFormValues>
          initialValues={
            isEdit && initialValues
              ? toFormValues(initialValues)
              : getInitialValues()
          }
          validationSchema={interviewValidationSchema}
          enableReinitialize
          onSubmit={async (values, { resetForm }) => {
            const payload = {
              applicationId:
                isEdit && initialValues
                  ? (initialValues.applicationId ?? null)
                  : null,
              title: values.title,
              company: values.company,
              type: values.type as (typeof INTERVIEW_TYPES)[number],
              status: values.status as (typeof INTERVIEW_STATUSES)[number],
              scheduledAt: new Date(values.scheduledAt).toISOString(),
              durationMinutes: Number(values.durationMinutes) || 60,
              location: values.location || "",
              meetingUrl: values.meetingUrl || "",
              interviewerName: values.interviewerName || "",
              notes: values.notes || "",
            };

            if (isEdit && initialValues?._id) {
              await dispatch(
                updateInterview({ id: initialValues._id, data: payload }),
              ).unwrap();
              onSaved?.();
            } else {
              await dispatch(createInterview(payload)).unwrap();
              onSaved?.();
            }

            resetForm();
            onClose();
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            isSubmitting,
          }) => (
            <Form className="overflow-y-auto">
              <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">
                {/* Title */}
                <div>
                  <Input
                    label="Interview Title"
                    name="title"
                    placeholder="e.g. Technical Interview"
                    value={values.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.title ? errors.title : undefined}
                    required
                  />
                </div>

                {/* Company */}
                <div>
                  <Input
                    label="Company"
                    name="company"
                    placeholder="e.g. Google"
                    value={values.company}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.company ? errors.company : undefined}
                    required
                  />
                </div>

                {/* Type */}
                <div>
                  <Input
                    label="Interview Type"
                    name="type"
                    value={values.type}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.type ? errors.type : undefined}
                  />
                </div>

                {/* Status */}
                <div>
                  <Input
                    label="Status"
                    name="status"
                    value={values.status}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.status ? errors.status : undefined}
                  />
                </div>

                {/* Scheduled At */}
                <div>
                  <Input
                    label="Scheduled At"
                    name="scheduledAt"
                    type="datetime-local"
                    value={values.scheduledAt}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.scheduledAt ? errors.scheduledAt : undefined}
                    required
                  />
                </div>

                {/* Duration */}
                <div>
                  <Input
                    label="Duration (minutes)"
                    name="durationMinutes"
                    type="number"
                    value={values.durationMinutes}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.durationMinutes
                        ? errors.durationMinutes
                        : undefined
                    }
                    min="5"
                  />
                </div>

                {/* Location */}
                <div className="sm:col-span-2">
                  <Input
                    label="Location"
                    name="location"
                    placeholder="e.g. Noida, India / Remote"
                    value={values.location}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.location ? errors.location : undefined}
                  />
                </div>

                {/* Meeting URL */}
                <div className="sm:col-span-2">
                  <Input
                    label="Meeting URL"
                    name="meetingUrl"
                    type="url"
                    placeholder="https://meeting-link"
                    value={values.meetingUrl}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.meetingUrl ? errors.meetingUrl : undefined}
                  />
                </div>

                {/* Interviewer */}
                <div>
                  <Input
                    label="Interviewer"
                    name="interviewerName"
                    placeholder="e.g. John Doe"
                    value={values.interviewerName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.interviewerName
                        ? errors.interviewerName
                        : undefined
                    }
                  />
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="interview-notes"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Notes
                  </label>

                  <textarea
                    id="interview-notes"
                    name="notes"
                    value={values.notes}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Add any notes about this interview"
                    rows={4}
                    className={`w-full resize-none rounded-lg border px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${
                      touched.notes && errors.notes
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />

                  {touched.notes && errors.notes && (
                    <p className="mt-1 text-xs text-red-500">{errors.notes}</p>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                {isEdit && initialValues?._id ? (
                  <Button
                    text="Delete Interview"
                    type="button"
                    buttonClassName="!bg-red-50 !text-red-600 hover:!bg-red-100"
                    onClick={async () => {
                      await dispatch(
                        deleteInterview(initialValues._id as string),
                      ).unwrap();
                      onDeleted?.();
                    }}
                  />
                ) : null}

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button
                    text="Cancel"
                    type="button"
                    buttonClassName="!bg-gray-100 !text-gray-700 hover:!bg-gray-200"
                    onClick={onClose}
                  />

                  <Button
                    text={isEdit ? "Save Changes" : "Schedule Interview"}
                    type="submit"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default InterviewFormModal;
