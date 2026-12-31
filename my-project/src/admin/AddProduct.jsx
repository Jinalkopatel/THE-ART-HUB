
import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload } from "lucide-react";
import { getProducts, saveProducts } from "./productStorage";


export default function AddProduct() {

  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    image: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct({
      ...product,
      [name]: value
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProduct({
        ...product,
        image: file
      });
    }
  };

  
const handleSubmit = (e) => {
  e.preventDefault();

  const reader = new FileReader();

  reader.onload = () => {
    const newProduct = {
      id: Date.now(),
      title: product.title,
      price: Number(product.price),
      category: product.category,
      description: product.description,
      image: reader.result
    };

    const existingProducts = getProducts();

    saveProducts([...existingProducts, newProduct]);

    alert("Product added successfully!");

    navigate("/admin/products");
  };

  reader.readAsDataURL(product.image);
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
          onSubmit={handleSubmit}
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
                value={product.title}
                onChange={handleChange}
                placeholder="Enter product name"
                required
                className="w-full border rounded-lg p-3 outline-none
                focus:border-[#75472e]"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block font-medium mb-2">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="1"
                required
                className="w-full border rounded-lg p-3 outline-none
                focus:border-[#75472e]"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block font-medium mb-2">
                Category
              </label>

              <select
                name="category"
                value={product.category}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3 outline-none
                focus:border-[#75472e]"
              >
                <option value="">Select Category</option>
                <option value="Handmade Crafts">Handmade Crafts</option>
                <option value="Pottery">Pottery</option>
                <option value="Gift Pack Material">Gift Pack Material</option>
                <option value="Jewellery">Jewellery</option>
                <option value="Wooden Crafts">Wooden Crafts</option>
                <option value="Home Decor">Home Decor</option>
              </select>
            </div>

            {/* Image */}
            <div>
              <label className="block font-medium mb-2">
                Product Image
              </label>

              <label className="flex items-center gap-3 border
              rounded-lg p-3 cursor-pointer text-gray-500">

                <Upload size={20} />

                {product.image
                  ? product.image.name
                  : "Choose Product Image"}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  required
                  className="hidden"
                />

              </label>
            </div>

          </div>

          {/* Description */}
          <div className="mt-6">

            <label className="block font-medium mb-2">
              Product Description
            </label>

            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="5"
              required
              className="w-full border rounded-lg p-3 outline-none
              focus:border-[#75472e]"
            />

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-[#75472e] text-white px-8 py-3
            rounded-lg mt-6 hover:bg-[#5e3825]"
          >
            Add Product
          </button>

        </form>

      </div>

    </div>
  );
}
