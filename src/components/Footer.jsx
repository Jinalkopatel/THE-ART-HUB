
import React, { useState } from 'react'
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import { newsletterValidationSchema } from "../validation/validationSchemas";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: newsletterValidationSchema,
    onSubmit: (_values, { resetForm, setSubmitting }) => {
      setSubscribed(true);
      resetForm();
      setSubmitting(false);
    },
  });
  return (
    <footer className=" bg-amber-900 text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8
                      grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
                      gap-8">

        {/* FOOTER LOGO */}
        <div>
          <div className="flex items-center gap-2">

            <img
              src="/images/art1.png"
              alt="Art Hub Logo"
              className="w-16 h-16 object-contain"
            />

            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-serif">
                The Art Hub
              </h2>

              <p className="text-xs">
                Create • Decorate • Gift
              </p>
            </div>

          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-bold mb-3 text-lg">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2 text-sm">

            <Link to="/" className="hover:text-orange-200">
              Home
            </Link>

            <Link to="/Shop" className="hover:text-orange-200">
              Shop
            </Link>

            <Link to="/categories" className="hover:text-orange-200">
              Categories
            </Link>

            <Link to="/About" className="hover:text-orange-200">
              About Us
            </Link>

            <Link to="/contact" className="hover:text-orange-200">
              Contact
            </Link>

          </div>
        </div>

        {/* CUSTOMER CARE */}
        <div>
          <h3 className="font-bold mb-3 text-lg">
            Customer Care
          </h3>

          <div className="flex flex-col gap-2 text-sm">

            <a href="#" className="hover:text-orange-200">
              FAQs
            </a>

            <a href="#" className="hover:text-orange-200">
              Shipping Policy
            </a>

            <a href="#" className="hover:text-orange-200">
              Return Policy
            </a>

            <a href="#" className="hover:text-orange-200">
              Track Order
            </a>

            <a href="#" className="hover:text-orange-200">
              Support
            </a>

          </div>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="font-bold mb-3 text-lg">
            Subscribe to our Newsletter
          </h3>

          <p className="text-xs mb-3">
            Get updates on new arrivals and offers!
          </p>

          <form onSubmit={formik.handleSubmit} noValidate>
            <div className="flex w-full">

              <input
                type="email"
                name="email"
                value={formik.values.email}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (subscribed) setSubscribed(false);
                }}
                onBlur={formik.handleBlur}
                placeholder="Enter your email"
                aria-label="Newsletter email address"
                className={`w-full min-w-0 px-3 py-2
                           rounded-l-lg text-black text-sm
                           outline-none bg-amber-50 ${
                             formik.touched.email && formik.errors.email
                               ? "ring-2 ring-red-400"
                               : ""
                           }`}
              />

              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="bg-[#4b2b1a] px-3 py-2
                           rounded-r-lg text-sm
                           whitespace-nowrap hover:bg-[#3b2115]
                           disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {formik.isSubmitting ? "..." : "Subscribe"}
              </button>

            </div>

            {formik.touched.email && formik.errors.email && (
              <p className="text-amber-200 text-xs mt-1.5" role="alert">
                {formik.errors.email}
              </p>
            )}

            {subscribed && (
              <p className="text-green-200 text-xs mt-1.5">
                Thank you for subscribing!
              </p>
            )}
          </form>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-[#b68a69]
                      px-4 py-4
                      flex flex-col sm:flex-row
                      justify-center sm:justify-between
                      items-center gap-3 text-xs">

        <p className="text-center">
          © 2026 The Art Hub. All Rights Reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <a href="#" className="hover:text-orange-200">
            Privacy Policy
          </a>

          <a href="#" className="hover:text-orange-200">
            Terms & Conditions
          </a>

        </div>

      </div>

    </footer>
  )
}
