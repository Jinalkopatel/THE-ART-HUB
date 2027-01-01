
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import { loginValidationSchema } from "../validation/validationSchemas";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      // Frontend demo login
      // Backend authentication is not connected yet.
      const user = {
        email: values.email.trim(),
      };

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", "true");

      setSubmitting(false);
      alert("Login successful!");

      // Redirect to Home Page
      navigate("/");
    },
  });

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center px-5 py-12">

      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT IMAGE SECTION */}

        <div className="hidden md:block relative">

          <img
            src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1000"
            alt="Handmade art"
            className="w-full h-full min-h-600px object-cover"
          />

          <div className="absolute inset-0 bg-[#39251b]/50 flex flex-col justify-end p-10 text-white">

            <p className="uppercase tracking-[4px] text-sm mb-4">
              Welcome To
            </p>

            <h1 className="text-4xl font-serif font-bold">
              The Art Hub
            </h1>

            <p className="mt-4 leading-7 text-gray-200">
              Discover beautiful handmade creations
              and explore the world of creativity.
            </p>

          </div>
        </div>


        {/* RIGHT LOGIN FORM */}

        <div className="p-8 md:p-14 flex flex-col justify-center">

          <div className="text-center mb-9">

            <h2 className="text-4xl font-serif font-bold text-[#39251b]">
              Welcome
            </h2>

            <p className="text-gray-500 mt-3">
              Login to your account
            </p>

          </div>


          <form onSubmit={formik.handleSubmit} noValidate className="space-y-6">

            {/* EMAIL */}

            <div>

              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <div
                className={`flex items-center border rounded-xl px-4 focus-within:border-[#A47B52] ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              >

                <Mail size={19} className="text-[#A47B52]" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  autoComplete="email"
                  className="w-full p-3 outline-none bg-transparent"
                />

              </div>

              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.email}
                </p>
              )}

            </div>


            {/* PASSWORD */}

            <div>

              <label className="block text-sm font-semibold mb-2">
                Password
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
                  placeholder="Enter your password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  autoComplete="current-password"
                  className="w-full p-3 outline-none bg-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-[#8B6748]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.password}
                </p>
              )}

            </div>


            {/* REMEMBER ME + FORGOT PASSWORD */}

            <div className="flex justify-between items-center text-sm">

              <label className="flex items-center gap-2 text-gray-600">

                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formik.values.rememberMe}
                  onChange={formik.handleChange}
                  className="accent-[#8B6748]"
                />

                Remember me

              </label>

              <Link
                to="/ForgotPassword"
                className="text-[#A47B52] font-semibold hover:underline"
              >
                Forgot Password?
              </Link>

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full bg-[#8B6748] text-white py-3 rounded-xl font-semibold hover:bg-[#6F5037] transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {formik.isSubmitting ? "Logging in..." : "Login"}
              <ArrowRight size={18} />
            </button>

          </form>


          {/* SIGNUP */}

          <p className="text-center text-gray-500 mt-8 text-sm">

            Don't have an account?

            <Link
              to="/Register"
              className="text-[#A47B52] font-bold ml-1 hover:underline"
            >
              Sign Up
            </Link>

          </p>


          {/* BACK TO HOME */}

          <Link
            to="/"
            className="text-center text-sm text-gray-500 mt-6 hover:text-[#A47B52]"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;
