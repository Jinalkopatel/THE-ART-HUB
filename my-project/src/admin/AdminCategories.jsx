
import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Layers
} from "lucide-react";

export default function AdminCategories() {

  const [search, setSearch] = useState("");

  const categories = [
    {
      id: 1,
      name: "Handmade Crafts",
      description: "Unique handmade craft products",
      products: 35,
      status: "Active"
    },
    {
      id: 2,
      name: "Pottery",
      description: "Handcrafted ceramic and clay items",
      products: 25,
      status: "Active"
    },
    {
      id: 3,
      name: "Jewellery",
      description: "Beautiful handmade jewellery",
      products: 30,
      status: "Active"
    },
    {
      id: 4,
      name: "Wooden Crafts",
      description: "Traditional wooden handmade items",
      products: 20,
      status: "Active"
    },
    {
      id: 5,
      name: "Home Decor",
      description: "Creative home decoration products",
      products: 40,
      status: "Active"
    }
  ];

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#faf7f2] flex">

      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-[#75472e]">
              Categories Management
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all product categories.
            </p>
          </div>

          <button className="flex items-center justify-center gap-2 bg-[#75472e] text-white px-5 py-3 rounded-lg hover:bg-[#5d3825]">
            <Plus size={19} />
            Add Category
          </button>

        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5 mb-8 flex items-center gap-4">

          <div className="bg-orange-100 text-[#a65320] p-4 rounded-xl">
            <Layers size={28} />
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Total Categories
            </p>

            <h2 className="text-2xl font-bold text-[#75472e]">
              {categories.length}
            </h2>
          </div>

        </div>

        {/* Search */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-orange-100 mb-6">

          <div className="relative w-full md:w-80">

            <Search
              size={19}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-[#a65320]"
            />

          </div>

        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

          {filteredCategories.map((category) => (

            <div
              key={category.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 hover:shadow-md transition"
            >

              <div className="flex justify-between items-start mb-5">

                <div className="bg-[#faf0e7] text-[#a65320] p-3 rounded-xl">
                  <Layers size={25} />
                </div>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                  {category.status}
                </span>

              </div>

              <h2 className="text-lg font-bold text-[#75472e]">
                {category.name}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                {category.description}
              </p>

              <div className="border-t border-gray-100 mt-5 pt-4 flex justify-between items-center">

                <p className="text-sm text-gray-500">
                  Products: <span className="font-bold text-[#75472e]">{category.products}</span>
                </p>

                <div className="flex gap-2">

                  <button
                    title="Edit category"
                    className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    title="Delete category"
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center bg-white rounded-xl p-8 text-gray-500">
            No categories found.
          </div>
        )}

      </main>

    </div>
  );
}
