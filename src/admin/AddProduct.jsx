
import React from "react";
import { useFormik } from "formik";
import AdminSidebar from "./AdminSidebar";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload } from "lucide-react";
import { getProducts, saveProducts } from "./productStorage";
import { addProductValidationSchema } from "../validation/validationSchemas";


export default function AddProduct() {

  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      title: "",
      price: "",
      category: "",
      description: "",
      image: null,
    },
    validationSchema: addProductValidationSchema,
    onSubmit: (values, { setSubmitting, setFieldError }) => {
      const reader = new FileReader();

      reader.onload = () => {
        const newProduct = {
          id: Date.now(),
          title: values.title.trim(),
          price: Number(values.price),
          category: values.category,
          description: values.description.trim(),
          image: reader.result,
        };

        const existingProducts = getProducts();

        saveProducts([...existingProducts, newProduct]);

        setSubmitting(false);
        alert("Product added successfully!");

        navigate("/admin/products");
      };

      reader.onerror = () => {
        setFieldError("image", "Failed to read the selected image.");
        setSubmitting(false);
      };

      reader.readAsDataURL(values.image);
    },
  });

  const handleImage = (e) => {
    const file = e.target.files?.[0] || null;
    formik.setFieldValue("image", file);
    formik.setFieldTouched("image", true, false);
  };



  return (
    <div className="flex min-h-screen bg-[#faf7f2]">

      <AdminSidebar />

      <div className="flex-1 p-8">

        <button
          onClick={() => navigate("/admin/add-product")}
          className="flex items-center gap-2 text-[#75472e] mb-6"
        >
          <ArrowLeft size={20} />
          Back to Products
        </button>

        <h1 className="text-3xl font-bold text-[#75472e]">
          Add New Product
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Add a new handmade product to The Art Hub.
        </p>

        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="bg-white p-8 rounded-xl shadow-sm
          border border-[#eee3d8] max-w-3xl"
        >

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Product Name */}
            <div>
              <label className="block font-medium mb-2">
                Product Name
              </label>

              <input
                type="text"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter product name"
                className={`w-full border rounded-lg p-3 outline-none focus:border-[#75472e] ${
                  formik.touched.title && formik.errors.title
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {formik.touched.title && formik.errors.title && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.title}
                </p>
              )}
            </div>

            {/* Price */}
            <div>
              <label className="block font-medium mb-2">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={formik.values.price}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter price"
                min="1"
                className={`w-full border rounded-lg p-3 outline-none focus:border-[#75472e] ${
                  formik.touched.price && formik.errors.price
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {formik.touched.price && formik.errors.price && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.price}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block font-medium mb-2">
                Category
              </label>

              <select
                name="category"
                value={formik.values.category}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`w-full border rounded-lg p-3 outline-none focus:border-[#75472e] bg-white ${
                  formik.touched.category && formik.errors.category
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <option value="">Select Category</option>
                <option value="Handmade Crafts">Handmade Crafts</option>
                <option value="Pottery">Pottery</option>
                <option value="Gift Pack Material">Gift Pack Material</option>
                <option value="Jewellery">Jewellery</option>
                <option value="Wooden Crafts">Wooden Crafts</option>
                <option value="Home Decor">Home Decor</option>
              </select>

              {formik.touched.category && formik.errors.category && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.category}
                </p>
              )}
            </div>

            {/* Image */}
            <div>
              <label className="block font-medium mb-2">
                Product Image
              </label>

              <label
                className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer text-gray-500 ${
                  formik.touched.image && formik.errors.image
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >

                <Upload size={20} />

                <span className="truncate">
                  {formik.values.image
                    ? formik.values.image.name
                    : "Choose Product Image"}
                </span>

                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleImage}
                  onBlur={() => formik.setFieldTouched("image", true)}
                  className="hidden"
                />

              </label>

              {formik.touched.image && formik.errors.image && (
                <p className="text-red-500 text-xs mt-1.5" role="alert">
                  {formik.errors.image}
                </p>
              )}
            </div>

          </div>

          {/* Description */}
          <div className="mt-6">

            <label className="block font-medium mb-2">
              Product Description
            </label>

            <textarea
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter product description"
              rows="5"
              className={`w-full border rounded-lg p-3 outline-none focus:border-[#75472e] ${
                formik.touched.description && formik.errors.description
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {formik.touched.description && formik.errors.description && (
              <p className="text-red-500 text-xs mt-1.5" role="alert">
                {formik.errors.description}
              </p>
            )}

          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="bg-[#75472e] text-white px-8 py-3
            rounded-lg mt-6 hover:bg-[#5e3825] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {formik.isSubmitting ? "Adding Product..." : "Add Product"}
          </button>

        </form>

      </div>

    </div>
  );
}
