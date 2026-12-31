
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  ArrowLeft
} from "lucide-react";

function ForgotPassword() {

  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Password and Confirm Password do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Demo only: update currently stored account
    const currentEmail = localStorage.getItem("loggedInUser");

    const updatedUsers = users.map((user) =>
      user.email === currentEmail
        ? { ...user, password: password }
        : user
    );

    if (!currentEmail || !users.some(user => user.email === currentEmail)) {
      setMessage("Account verification is required to change password.");
      return;
    }

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setSuccess(true);
    setMessage("");
  };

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

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>

              <label className="block text-sm font-semibold mb-2">
                New Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4">

                <Lock size={19} className="text-[#A47B52]" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setMessage("");
                  }}
                  placeholder="Enter new password"
                  required
                  className="w-full p-3 outline-none bg-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

            </div>

            <div>

              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4">

                <Lock size={19} className="text-[#A47B52]" />

                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setMessage("");
                  }}
                  placeholder="Confirm new password"
                  required
                  className="w-full p-3 outline-none bg-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

            </div>

            {message && (
              <p className="text-sm text-center text-red-600">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#8B6748] text-white py-3 rounded-xl font-semibold hover:bg-[#6F5037] transition"
            >
              Update Password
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
