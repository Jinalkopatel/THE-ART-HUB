
import React, { useState } from "react";
import { useFormik } from "formik";
import { contactValidationSchema } from "../validation/validationSchemas";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    validationSchema: contactValidationSchema,
    onSubmit: (_values, { resetForm, setSubmitting }) => {
      setSubmitted(true);
      resetForm();
      setSubmitting(false);
    },
  });

  return (
    <div className="min-h-screen bg-[#faf5ed] text-[#39251b]">

      {/* CONTACT BANNER */}
      <section className="bg-[#eee0ce] px-4 sm:px-6 py-12 sm:py-16 md:py-20 text-center">

        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#a94e20]">
          We'd Love To Hear From You
        </p>

        <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold">
          Contact Us
        </h1>

        <p className="mx-auto mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base leading-7 text-gray-700">
          Have a question, suggestion or need help?
          Our team is here to help you.
          Get in touch with CraftVerse.
        </p>

      </section>

      {/* CONTACT INFORMATION */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 px-4 sm:px-6 md:px-10 lg:px-14 py-10 sm:py-14">

        <div className="rounded-2xl bg-white p-6 sm:p-7 text-center shadow-md">
          <div className="text-4xl">📍</div>

          <h3 className="mt-4 text-lg sm:text-xl font-bold">
            Our Location
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Ahmedabad, Gujarat, India
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 sm:p-7 text-center shadow-md">
          <div className="text-4xl">📧</div>

          <h3 className="mt-4 text-lg sm:text-xl font-bold">
            Email Us
          </h3>

          <p className="mt-3 text-sm text-gray-600 break-all">
            support@craftverse.com
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 sm:p-7 text-center shadow-md sm:col-span-2 lg:col-span-1">
          <div className="text-4xl">📞</div>

          <h3 className="mt-4 text-lg sm:text-xl font-bold">
            Call Us
          </h3>

          <p className="mt-3 text-sm text-gray-600">
            +91 XXXXX XXXXX
          </p>
        </div>

      </section>

      {/* CONTACT FORM SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 px-4 sm:px-6 md:px-10 lg:px-14 pb-12 sm:pb-16">

        {/* LEFT INFORMATION */}
        <div className="rounded-2xl bg-[#37391f] p-6 sm:p-8 md:p-10 text-white">

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-200">
            Get In Touch
          </p>

          <h2 className="mt-4 text-2xl sm:text-3xl font-bold">
            Let's Start a Conversation
          </h2>

          <p className="mt-5 text-sm sm:text-base leading-7 sm:leading-8 text-gray-300">
            Whether you are a customer looking for handmade
            products or an artisan interested in joining our
            community, we would love to hear from you.
          </p>

          <div className="mt-8 sm:mt-10 space-y-6">

            <div className="flex items-center gap-4">
              <span className="text-2xl sm:text-3xl">📧</span>

              <div className="min-w-0">
                <h3 className="font-bold">Email</h3>

                <p className="text-xs sm:text-sm text-gray-300 break-all">
                  support@craftverse.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-2xl sm:text-3xl">📍</span>

              <div>
                <h3 className="font-bold">Address</h3>

                <p className="text-xs sm:text-sm text-gray-300">
                  Ahmedabad, Gujarat, India
                </p>
              </div>
            </div>

          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-8 sm:mt-10">

            <h3 className="font-bold">
              Follow Us
            </h3>

            <div className="mt-4 flex flex-wrap gap-3">

              <a
                href="#"
                className="rounded-full bg-white/10 px-3 sm:px-4 py-3 text-xs sm:text-sm hover:bg-[#a94e20] transition"
              >
                Instagram
              </a>

              <a
                href="#"
                className="rounded-full bg-white/10 px-3 sm:px-4 py-3 text-xs sm:text-sm hover:bg-[#a94e20] transition"
              >
                Facebook
              </a>

              <a
                href="#"
                className="rounded-full bg-white/10 px-3 sm:px-4 py-3 text-xs sm:text-sm hover:bg-[#a94e20] transition"
              >
                Pinterest
              </a>

            </div>

          </div>

        </div>

        {/* CONTACT FORM */}
        <div className="rounded-2xl bg-white p-5 sm:p-8 md:p-10 shadow-lg min-w-0">

          <h2 className="text-2xl sm:text-3xl font-bold">
            Send Us a Message
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Fill out the form below and we'll get back to you.
          </p>

          {submitted && (
            <div className="mt-5 rounded-lg bg-green-100 p-4 text-sm font-semibold text-green-800">
              Thank you! Your message has been submitted successfully.
            </div>
          )}

          <form onSubmit={formik.handleSubmit} noValidate className="mt-6 sm:mt-7 space-y-5">

            {/* NAME */}
            <div>
              <label className="mb-2 block text-sm sm:text-base font-semibold">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formik.values.name}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (submitted) setSubmitted(false);
                }}
                onBlur={formik.handleBlur}
                className={`w-full min-w-0 rounded-lg border px-4 py-3 text-sm sm:text-base outline-none focus:border-[#a94e20] ${
                  formik.touched.name && formik.errors.name
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {formik.touched.name && formik.errors.name && (
                <p className="mt-1.5 text-xs text-red-600" role="alert">
                  {formik.errors.name}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm sm:text-base font-semibold">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formik.values.email}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (submitted) setSubmitted(false);
                }}
                onBlur={formik.handleBlur}
                className={`w-full min-w-0 rounded-lg border px-4 py-3 text-sm sm:text-base outline-none focus:border-[#a94e20] ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {formik.touched.email && formik.errors.email && (
                <p className="mt-1.5 text-xs text-red-600" role="alert">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* SUBJECT */}
            <div>
              <label className="mb-2 block text-sm sm:text-base font-semibold">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formik.values.subject}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (submitted) setSubmitted(false);
                }}
                onBlur={formik.handleBlur}
                className={`w-full min-w-0 rounded-lg border px-4 py-3 text-sm sm:text-base outline-none focus:border-[#a94e20] ${
                  formik.touched.subject && formik.errors.subject
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {formik.touched.subject && formik.errors.subject && (
                <p className="mt-1.5 text-xs text-red-600" role="alert">
                  {formik.errors.subject}
                </p>
              )}
            </div>

            {/* MESSAGE */}
            <div>
              <label className="mb-2 block text-sm sm:text-base font-semibold">
                Your Message
              </label>

              <textarea
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formik.values.message}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (submitted) setSubmitted(false);
                }}
                onBlur={formik.handleBlur}
                className={`w-full min-w-0 resize-none rounded-lg border px-4 py-3 text-sm sm:text-base outline-none focus:border-[#a94e20] ${
                  formik.touched.message && formik.errors.message
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {formik.touched.message && formik.errors.message && (
                <p className="mt-1.5 text-xs text-red-600" role="alert">
                  {formik.errors.message}
                </p>
              )}
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full rounded-lg bg-[#a94e20] py-3 font-bold text-white transition hover:bg-[#873c1b] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {formik.isSubmitting ? "Sending..." : "Send Message →"}
            </button>

          </form>

        </div>

      </section>

      {/* FAQ SECTION */}
      <section className="bg-white px-4 sm:px-6 md:px-10 lg:px-14 py-12 sm:py-16">

        <div className="mb-8 sm:mb-10 text-center">

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#a94e20]">
            Need Help?
          </p>

          <h2 className="mt-3 text-2xl sm:text-3xl font-bold">
            Frequently Asked Questions
          </h2>

        </div>

        <div className="mx-auto max-w-3xl space-y-4 sm:space-y-5">

          <div className="rounded-xl bg-[#faf5ed] p-5 sm:p-6">
            <h3 className="text-sm sm:text-base font-bold">
              1. How can I place an order?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Visit our Products page, explore handmade
              products and select the product you like.
            </p>
          </div>

          <div className="rounded-xl bg-[#faf5ed] p-5 sm:p-6">
            <h3 className="text-sm sm:text-base font-bold">
              2. Can I request a custom handmade product?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Yes! Visit our Custom Orders page to
              explore custom order options.
            </p>
          </div>

          <div className="rounded-xl bg-[#faf5ed] p-5 sm:p-6">
            <h3 className="text-sm sm:text-base font-bold">
              3. How can artisans join CraftVerse?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Artisans can contact us to learn about
              joining our handmade crafts community.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Contact;
