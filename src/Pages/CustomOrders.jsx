
import React from "react";
import { Link } from "react-router-dom";
import { useFormik } from "formik";

import {
  Palette,
  Gift,
  Heart,
  Sparkles,
  Send,
  CheckCircle,
  Paintbrush,
  ArrowRight
} from "lucide-react";

import { customOrderValidationSchema } from "../validation/validationSchemas";

function CustomOrder() {

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      category: "",
      color: "",
      budget: "",
      address: "",
      description: "",
    },
    validationSchema: customOrderValidationSchema,
    onSubmit: (_values, { resetForm, setSubmitting }) => {
      alert("Your custom order request has been submitted!");
      resetForm();
      setSubmitting(false);
    },
  });

  const categories = [
    {
      name: "Handicrafts",
      image: "/images/img7.jpg"
    },
    {
      name: "Pottery",
      image:
        "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600"
    },
    {
      name: "Jewelry",
      image:
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
    },
    {
      name: "Wooden Crafts",
      image:
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600"
    }
  ];

  const features = [
    {
      icon: <Palette size={32} />,
      title: "Choose Colors",
      description:
        "Select your favorite colors and create beautiful combinations."
    },
    {
      icon: <Sparkles size={32} />,
      title: "Unique Designs",
      description:
        "Create a design that perfectly matches your imagination."
    },
    {
      icon: <Heart size={32} />,
      title: "Personal Touch",
      description:
        "Add names, messages and special details to your product."
    },
    {
      icon: <Gift size={32} />,
      title: "Gift Packaging",
      description:
        "Make your customized gift even more memorable."
    }
  ];

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#3D332B]">

      {/* HERO SECTION */}

      <section className="px-6 md:px-16 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

        <div>

          <p className="uppercase tracking-[4px] text-sm text-[#A47B52] mb-5">
            Made Just For You
          </p>

          <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
            Create Something
            <span className="block text-[#B58A62]">
              Special & Unique
            </span>
          </h1>

          <p className="text-gray-600 mt-6 leading-8 text-base md:text-lg max-w-lg">
            Turn your imagination into reality. Customize
            handmade products with your favorite colors,
            designs and personal touch.
          </p>

          <a
            href="#order-form"
            className="inline-flex items-center gap-3 mt-8 bg-[#8B6748] text-white px-8 py-4 rounded-full hover:bg-[#6F5037] transition duration-300 shadow-md"
          >
            Create Your Order
            <ArrowRight size={18} />
          </a>

          <div className="flex items-center gap-3 mt-8 text-sm text-[#8B6748]">
            <CheckCircle size={20} />
            <span>Made with creativity and care</span>
          </div>

        </div>

        <div className="relative">

          <img
            src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1000"
            alt="Handmade creative workspace"
            className="w-full h-350px md:h-480px object-cover rounded-3xl shadow-xl"
          />

          <div className="absolute -bottom-5 -left-3 md:-left-6 bg-white p-5 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3">
              <Paintbrush className="text-[#98714D]" size={28} />
              <div>
                <p className="font-bold text-[#6F5037]">
                  Made With Love
                </p>
                <p className="text-xs text-gray-500">
                  Customized for you
                </p>
              </div>
            </div>
          </div>

        </div>

      </section>


      {/* CATEGORY SECTION */}

      <section className="px-6 md:px-16 py-20">

        <div className="text-center mb-14">

          <p className="text-[#A47B52] uppercase tracking-widest text-sm">
            Explore Your Ideas
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-3">
            What Would You Like To Customize?
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Choose your favorite category and create
            something that represents your personality.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {categories.map((item) => (

            <div
              key={item.name}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group"
            >

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                />

              </div>

              <div className="p-6 text-center">

                <h3 className="text-xl font-serif font-semibold">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500 mt-3">
                  Create your own unique design.
                </p>

                <a
                  href="#order-form"
                  className="inline-flex items-center gap-2 mt-5 text-[#8B6748] font-semibold hover:text-[#49372b] transition"
                >
                  Customize Now
                  <ArrowRight size={16} />
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* CUSTOMIZATION FEATURES */}

      <section className="bg-[#EEE6D9] px-6 md:px-16 py-20">

        <div className="text-center mb-14">

          <p className="text-[#A47B52] uppercase tracking-widest text-sm">
            Your Ideas, Your Style
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-3">
            Make It Personal
          </h2>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {features.map((item) => (

            <div
              key={item.title}
              className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition duration-300"
            >

              <div className="text-[#98714D] flex justify-center">
                {item.icon}
              </div>

              <h3 className="font-bold text-lg mt-5">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500 mt-3 leading-6">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* ORDER FORM */}

      <section
        id="order-form"
        className="px-6 md:px-16 py-20 scroll-mt-10"
      >

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-6 md:p-12">

          <div className="text-center mb-10">

            <p className="text-[#A47B52] uppercase tracking-widest text-sm">
              Start Creating
            </p>

            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-3">
              Request A Custom Order
            </h2>

            <p className="text-gray-500 mt-4">
              Tell us about your dream handmade product.
            </p>

          </div>

          <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            {/* NAME */}

            <div>
              <label className="block mb-2 font-medium">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your name"
                className={`w-full border rounded-xl p-3 outline-none focus:border-[#A47B52] focus:ring-2 focus:ring-[#A47B52]/20 transition ${
                  formik.touched.name && formik.errors.name
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              />

              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.name}
                </p>
              )}
            </div>


            {/* EMAIL */}

            <div>
              <label className="block mb-2 font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your email"
                className={`w-full border rounded-xl p-3 outline-none focus:border-[#A47B52] focus:ring-2 focus:ring-[#A47B52]/20 transition ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              />

              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.email}
                </p>
              )}
            </div>


            {/* CATEGORY */}

            <div>
              <label className="block mb-2 font-medium">
                Product Category
              </label>

              <select
                name="category"
                value={formik.values.category}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`w-full border rounded-xl p-3 outline-none focus:border-[#A47B52] bg-white ${
                  formik.touched.category && formik.errors.category
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              >
                <option value="" disabled>
                  Select category
                </option>

                <option value="Handicrafts">Handicrafts</option>
                <option value="Pottery">Pottery</option>
                <option value="Gift-Pack Material">Gift-Pack Material</option>
                <option value="Jewelry">Jewelry</option>
                <option value="Wooden Crafts">Wooden Crafts</option>

              </select>

              {formik.touched.category && formik.errors.category && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.category}
                </p>
              )}
            </div>


            {/* COLOR */}

            <div>
              <label className="block mb-2 font-medium">
                Preferred Color
              </label>

              <input
                type="text"
                name="color"
                value={formik.values.color}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Example: Cream, Brown, Pink"
                className={`w-full border rounded-xl p-3 outline-none focus:border-[#A47B52] focus:ring-2 focus:ring-[#A47B52]/20 transition ${
                  formik.touched.color && formik.errors.color
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              />

              {formik.touched.color && formik.errors.color && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.color}
                </p>
              )}
            </div>


           {/* BUDGET */}

<div>
  <label className="block mb-2 font-medium">
    Budget (₹)
  </label>

  <input
    type="number"
    name="budget"
    value={formik.values.budget}
    onChange={formik.handleChange}
    onBlur={formik.handleBlur}
    min="1"
    step="1"
    placeholder="Enter your budget"
    onKeyDown={(e) => {
      if (e.key === "-" || e.key === "e" || e.key === "E") {
        e.preventDefault();
      }
    }}
    className={`w-full border rounded-xl p-3 outline-none focus:border-[#A47B52] focus:ring-2 focus:ring-[#A47B52]/20 transition ${
      formik.touched.budget && formik.errors.budget
        ? "border-red-500"
        : "border-gray-200"
    }`}
  />

  {formik.touched.budget && formik.errors.budget && (
    <p className="text-red-500 text-xs mt-1.5" role="alert">
      {formik.errors.budget}
    </p>
  )}
</div>

{/* ADDRESS */}

<div>
  <label className="block mb-2 font-medium">
    Delivery Address
  </label>

  <textarea
    name="address"
    value={formik.values.address}
    onChange={formik.handleChange}
    onBlur={formik.handleBlur}
    rows="3"
    placeholder="Enter your complete address"
    className={`w-full min-h-110px border rounded-xl p-3 outline-none focus:border-[#A47B52] focus:ring-2 focus:ring-[#A47B52]/20 transition resize-y ${
      formik.touched.address && formik.errors.address
        ? "border-red-500"
        : "border-gray-200"
    }`}
  />

  {formik.touched.address && formik.errors.address && (
    <p className="text-red-500 text-xs mt-1.5" role="alert">
      {formik.errors.address}
    </p>
  )}
</div>
            {/* DESCRIPTION */}

            <div>
              <label className="block mb-2 font-medium">
                Describe Your Idea
              </label>

              <textarea
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                rows="4"
                placeholder="Describe your custom product..."
                className={`w-full border rounded-xl p-3 outline-none focus:border-[#A47B52] focus:ring-2 focus:ring-[#A47B52]/20 transition resize-y ${
                  formik.touched.description && formik.errors.description
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
              />

              {formik.touched.description && formik.errors.description && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.description}
                </p>
              )}
            </div>


            {/* SUBMIT BUTTON */}

            <div className="md:col-span-2">

              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="w-full bg-[#8B6748] text-white py-4 rounded-xl font-semibold hover:bg-[#6F5037] transition duration-300 flex justify-center items-center gap-3 shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <Send size={18} />
                {formik.isSubmitting ? "Submitting..." : "Submit Request"}
              </button>

            </div>

          </form>

        </div>

      </section>


      {/* BOTTOM BANNER */}

      <section className="max-w-7xl mx-auto px-5 py-14">
        
        <div className="bg-[#75472e] rounded-3xl px-6 py-12 md:py-16 text-center text-white shadow-lg">

        <CheckCircle size={40} className="mx-auto mb-5" />

        <h2 className="text-3xl md:text-4xl font-serif font-bold">
          Your Imagination, Our Craft
        </h2>

        <p className="mt-4 text-[#F1E5D7]">
          Every handmade creation tells a unique story.
        </p>

        <Link
          to="/Shop"
          className="inline-flex items-center gap-2 mt-7 bg-white text-[#76563B] px-8 py-3 rounded-full hover:bg-[#F5EBDD] transition duration-300"
        >
          Explore Shop
          <ArrowRight size={18} />
        </Link>
        </div>
      </section>

    </div>
  );
}

export default CustomOrder;
