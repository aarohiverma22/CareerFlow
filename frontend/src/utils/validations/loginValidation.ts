import * as Yup from "yup";

export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .trim()
    .min(5, "Email must be at least 5 characters")
    .max(50, "Email must not exceed 50 characters")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address",
    )
    .required("Email is required"),

  password: Yup.string()
    .min(8, "Password must contain at least 8 characters")
    .max(72, "Password cannot exceed 72 characters")
    .required("Password is required"),
});

export const signupValidationSchema = Yup.object({
  email: Yup.string()
    .trim()
    .min(5, "Email must be at least 5 characters")
    .max(50, "Email must not exceed 50 characters")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address",
    )
    .required("Email is required"),

  password: Yup.string()
    .min(8, "Password must contain at least 8 characters")
    .max(72, "Password cannot exceed 72 characters")
    .required("Password is required"),

  fullName: Yup.string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Full name must not exceed 80 characters")
    .matches(
      /^[A-Za-z]+(?:\s[A-Za-z]+)*$/,
      "Full name can contain only alphabets and spaces",
    )
    .required("Full name is required"),
});
