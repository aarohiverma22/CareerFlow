import * as Yup from "yup";
import { INTERVIEW_STATUSES, INTERVIEW_TYPES } from "../../modules/interviews/interviews.types";

export const interviewValidationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(1, "Interview title is required")
    .max(150, "Interview title must not exceed 150 characters")
    .required("Interview title is required"),

  company: Yup.string()
    .trim()
    .min(1, "Company is required")
    .max(120, "Company must not exceed 120 characters")
    .required("Company is required"),

  type: Yup.string()
    .oneOf([...INTERVIEW_TYPES], "Invalid interview type")
    .required("Interview type is required"),

  status: Yup.string()
    .oneOf([...INTERVIEW_STATUSES], "Invalid interview status")
    .required("Interview status is required"),

  scheduledAt: Yup.string().required("Scheduled at is required"),

  durationMinutes: Yup.number()
    .min(5, "Duration must be at least 5 minutes")
    .max(480, "Duration must not exceed 480 minutes")
    .transform((value, originalValue) => (originalValue === "" ? undefined : value))
    .typeError("Duration must be a number"),
});
