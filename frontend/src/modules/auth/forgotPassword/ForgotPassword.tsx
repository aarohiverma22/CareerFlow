import { useState } from "react";
import { Formik, Form } from "formik";
import Input from "../../../componenets/reusable/Input";
import Button from "../../../componenets/reusable/Button";
import { useAppDispatch } from "../../../store/hooks";
import { forgotPasswordRequest } from "../features/LoginThunk";
import { forgotPasswordSchema } from "../../../utils/validations/forgotPasswordValidation";

const ForgotPassword = () => {
  const dispatch = useAppDispatch();
  const [emailSent, setEmailSent] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900">Forgot Password</h1>

        <p className="mt-2 text-sm text-gray-500">
          Enter the email address linked to your account and we will send you a
          password reset link.
        </p>

        {emailSent ? (
          <div className="mt-6">
            <p className="text-sm text-gray-700">
              If an account exists for that email, a password reset link has
              been sent.
            </p>

            <Button
              text="Back to Login"
              className="mt-6 w-full"
              onClick={() => (window.location.href = "/login")}
            />
          </div>
        ) : (
          <Formik
            initialValues={{ email: "" }}
            validationSchema={forgotPasswordSchema}
            onSubmit={async (values, { setSubmitting }) => {
              setSubmitting(true);

              try {
                await dispatch(
                  forgotPasswordRequest({ email: values.email }),
                ).unwrap();
                setEmailSent(true);
              } catch {
                // Error is surfaced through the auth slice state.
              } finally {
                setSubmitting(false);
              }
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
              <Form className="mt-6 flex flex-col gap-5">
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email ? errors.email : undefined}
                  required
                />

                <Button
                  text="Send Reset Link"
                  type="submit"
                  disabled={isSubmitting}
                />

                <Button
                  text="Back to Login"
                  type="button"
                  buttonClassName="!bg-gray-100 !text-gray-700 hover:!bg-gray-200"
                  onClick={() => (window.location.href = "/login")}
                />
              </Form>
            )}
          </Formik>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
