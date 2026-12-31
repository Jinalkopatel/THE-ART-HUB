
import { Link } from "react-router-dom";
import { User, Mail, Lock, Phone, UserPlus } from "lucide-react";

function Register() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center px-5 py-12">

      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Image Section */}
        <div className="hidden md:block relative">
          <img
            src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1000"
            alt="Handmade art"
            className="w-full h-full min-h-700px object-cover"
          />

          <div className="absolute inset-0 bg-[#39251b]/50 flex flex-col justify-end p-10 text-white">

            <p className="uppercase tracking-[4px] text-sm mb-4">
              Join Our Community
            </p>

            <h1 className="text-4xl font-serif font-bold">
              The Art Hub
            </h1>

            <p className="mt-4 text-gray-200 leading-7">
              Create your account and explore a beautiful
              world of handmade crafts, art and creativity.
            </p>

          </div>
        </div>

        {/* Register Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">

          <div className="text-center mb-8">
            <h2 className="text-4xl font-serif font-bold text-[#39251b]">
              Create Account
            </h2>

            <p className="text-gray-500 mt-3">
              Join The Art Hub today!
            </p>
          </div>

          <form className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#A47B52]">
                <User size={19} className="text-[#A47B52]" />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#A47B52]">
                <Mail size={19} className="text-[#A47B52]" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Phone Number
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#A47B52]">
                <Phone size={19} className="text-[#A47B52]" />

                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#A47B52]">
                <Lock size={19} className="text-[#A47B52]" />

                <input
                  type="password"
                  placeholder="Create password"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#A47B52]">
                <Lock size={19} className="text-[#A47B52]" />

                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="w-full p-3 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2 text-sm text-gray-600 py-2">
              <input type="checkbox" className="mt-1 accent-[#8B6748]" />
              <span>
                I agree to the Terms & Conditions and Privacy Policy.
              </span>
            </label>

            {/* Register Button */}
            <Link to="/Login"
              type="button"
              className="w-full bg-[#8B6748] text-white py-3 rounded-xl font-semibold hover:bg-[#6F5037] transition flex justify-center items-center gap-2"
            >
              <UserPlus size={19} />
              Create Account
            </Link>

          </form>

          {/* Login Link */}
          <p className="text-center text-gray-500 mt-7 text-sm">
            Already have an account?

            <Link
              to="/Login"
              className="text-[#A47B52] font-bold ml-1 hover:underline"
            >
              Login
            </Link>
          </p>

          <Link
            to="/"
            className="text-center text-sm text-gray-500 mt-5 hover:text-[#A47B52]"
          >
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Register;
