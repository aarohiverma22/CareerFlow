import { useState } from "react";
import { Formik, Form } from "formik";
import Input from "../../../componenets/reusable/Input";
import Button from "../../../componenets/reusable/Button";
import { useAppDispatch } from "../../../store/hooks";
import { resetPasswordUser } from "../features/LoginThunk";
import { resetPasswordSchema } from "../../../utils/validations/forgotPasswordValidation";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [resetComplete, setResetComplete] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>

        <p className="mt-2 text-sm text-gray-500">
          Choose a new password for your account.
        </p>

        {resetComplete ? (
          <div className="mt-6">
            <p className="text-sm text-gray-700">
              Your password has been reset successfully. You can now log in with
              your new password.
            </p>

            <Button
              text="Back to Login"
              className="mt-6 w-full"
              onClick={() => navigate("/login")}
            />
          </div>
        ) : (
          <Formik
            initialValues={{ token: "", password: "", confirmPassword: "" }}
            validationSchema={resetPasswordSchema}
            onSubmit={async (values, { setSubmitting }) => {
              setSubmitting(true);

              try {
                await dispatch(
                  resetPasswordUser({
                    token: values.token,
                    password: values.password,
                  }),
                ).unwrap();

                setResetComplete(true);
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
                  label="Reset Token"
                  name="token"
                  placeholder="Paste the reset token from your email"
                  value={values.token}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.token ? errors.token : undefined}
                  required
                />

                <Input
                  label="New Password"
                  name="password"
                  type="password"
                  placeholder="Enter a new password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password ? errors.password : undefined}
                  required
                />

                <Input
                  label="Confirm New Password"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm your new password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={
                    touched.confirmPassword ? errors.confirmPassword : undefined
                  }
                  required
                />

                <Button
                  text="Reset Password"
                  type="submit"
                  disabled={isSubmitting}
                />

                <Button
                  text="Back to Login"
                  type="button"
                  buttonClassName="!bg-gray-100 !text-gray-700 hover:!bg-gray-200"
                  onClick={() => navigate("/login")}
                />
              </Form>
            )}
          </Formik>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
