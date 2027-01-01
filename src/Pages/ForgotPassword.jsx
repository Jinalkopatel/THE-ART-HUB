
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  ArrowLeft
} from "lucide-react";
import { forgotPasswordValidationSchema } from "../validation/validationSchemas";

function ForgotPassword() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: forgotPasswordValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      setMessage("");

      const users = JSON.parse(localStorage.getItem("users")) || [];

      // Demo only: update currently stored account
      const currentEmail = localStorage.getItem("loggedInUser");

      const updatedUsers = users.map((user) =>
        user.email === currentEmail
          ? { ...user, password: values.password }
          : user
      );

      if (!currentEmail || !users.some((user) => user.email === currentEmail)) {
        setMessage("Account verification is required to change password.");
        setSubmitting(false);
        return;
      }

      localStorage.setItem("users", JSON.stringify(updatedUsers));

      setSuccess(true);
      setMessage("");
      setSubmitting(false);
    },
  });

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center px-5 py-12">

      <div className="bg-white w-full max-w-md p-8 md:p-10 rounded-3xl shadow-xl">

        <div className="w-16 h-16 rounded-full bg-[#F5EBDD] flex items-center justify-center mx-auto mb-6">
          {success ? (
            <CheckCircle size={30} className="text-green-600" />
          ) : (
            <Lock size={30} className="text-[#8B6748]" />
          )}
        </div>

        <div className="text-center">

          <h1 className="text-3xl font-serif font-bold text-[#39251b]">
            {success ? "Password Changed!" : "Change Password"}
          </h1>

          <p className="text-gray-500 mt-4 leading-6">
            {success
              ? "Your password has been updated successfully."
              : "Enter your new password and confirm it below."}
          </p>

        </div>

        {!success ? (

          <form onSubmit={formik.handleSubmit} noValidate className="mt-8 space-y-5">

            <div>

              <label className="block text-sm font-semibold mb-2">
                New Password
              </label>

              <div
                className={`flex items-center border rounded-xl px-4 focus-within:border-[#A47B52] ${
                  formik.touched.password && formik.errors.password
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              >

                <Lock size={19} className="text-[#A47B52]" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formik.values.password}
                  onChange={(e) => {
                    formik.handleChange(e);
                    setMessage("");
                  }}
                  onBlur={formik.handleBlur}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  className="w-full p-3 outline-none bg-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.password}
                </p>
              )}

            </div>

            <div>

              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>

              <div
                className={`flex items-center border rounded-xl px-4 focus-within:border-[#A47B52] ${
                  formik.touched.confirmPassword && formik.errors.confirmPassword
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              >

                <Lock size={19} className="text-[#A47B52]" />

                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  value={formik.values.confirmPassword}
                  onChange={(e) => {
                    formik.handleChange(e);
                    setMessage("");
                  }}
                  onBlur={formik.handleBlur}
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  className="w-full p-3 outline-none bg-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                >
                  {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.confirmPassword}
                </p>
              )}

            </div>

            {message && (
              <p className="text-sm text-center text-red-600" role="alert">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full bg-[#8B6748] text-white py-3 rounded-xl font-semibold hover:bg-[#6F5037] transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {formik.isSubmitting ? "Updating..." : "Update Password"}
            </button>

          </form>

        ) : (

          <button
            onClick={() => navigate("/Login")}
            className="w-full mt-8 bg-[#8B6748] text-white py-3 rounded-xl font-semibold hover:bg-[#6F5037] transition"
          >
            Go to Login
          </button>

        )}

        {!success && (
          <button
            onClick={() => navigate("/Login")}
            className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-7 mx-auto hover:text-[#A47B52]"
          >
            <ArrowLeft size={16} />
            Back to Login
          </button>
        )}

      </div>

    </div>
  );
}

export default ForgotPassword;
