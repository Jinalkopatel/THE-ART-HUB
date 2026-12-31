
import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import {
  Search,
  Star,
  MessageSquare,
  Users,
  Trash2
} from "lucide-react";

export default function AdminReviews() {

  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("All");

  const reviews = [
    {
      id: 1,
      customer: "Rahul Patel",
      product: "Handmade Vase",
      rating: 5,
      comment: "Beautiful product. Very good quality and packaging.",
      date: "28 Dec 2026",
      status: "Approved"
    },
    {
      id: 2,
      customer: "Priya Shah",
      product: "Ceramic Mug",
      rating: 4,
      comment: "Nice design and good finishing.",
      date: "27 Dec 2026",
      status: "Pending"
    },
    {
      id: 3,
      customer: "Amit Sharma",
      product: "Wooden Decoration",
      rating: 3,
      comment: "Product is good but delivery was late.",
      date: "26 Dec 2026",
      status: "Approved"
    },
    {
      id: 4,
      customer: "Neha Joshi",
      product: "Handmade Jewellery",
      rating: 5,
      comment: "Amazing handmade jewellery. Loved it!",
      date: "25 Dec 2026",
      status: "Approved"
    },
    {
      id: 5,
      customer: "Karan Mehta",
      product: "Home Decor",
      rating: 2,
      comment: "Not as expected.",
      date: "24 Dec 2026",
      status: "Pending"
    }
  ];

  const filteredReviews = reviews.filter((review) => {
    const matchSearch =
      review.customer.toLowerCase().includes(search.toLowerCase()) ||
      review.product.toLowerCase().includes(search.toLowerCase());

    const matchRating =
      rating === "All" || review.rating === Number(rating);

    return matchSearch && matchRating;
  });

  const stats = [
    {
      title: "Total Reviews",
      value: reviews.length,
      icon: MessageSquare,
      color: "bg-orange-100 text-orange-700"
    },
    {
      title: "Average Rating",
      value: "3.8 / 5",
      icon: Star,
      color: "bg-yellow-100 text-yellow-700"
    },
    {
      title: "Customers Reviewed",
      value: reviews.length,
      icon: Users,
      color: "bg-blue-100 text-blue-700"
    }
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2] flex">

      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#75472e]">
            Reviews Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage customer ratings and product feedback.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white p-5 rounded-xl shadow-sm border border-orange-100"
              >

                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-gray-500 text-sm">
                      {item.title}
                    </p>

                    <h2 className="text-2xl font-bold text-[#75472e] mt-2">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`p-3 rounded-xl ${item.color}`}>
                    <Icon size={25} />
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* Reviews Table */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">

          <h2 className="text-xl font-bold text-[#75472e] mb-5">
            All Customer Reviews
          </h2>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">

            <div className="relative w-full md:w-80">

              <Search
                size={19}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search customer or product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-[#a65320]"
              />

            </div>

            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:border-[#a65320]"
            >
              <option value="All">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>

          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-850px text-left">

              <thead>
                <tr className="bg-[#faf7f2] text-[#75472e] text-sm">
                  <th className="p-4">Customer</th>
                  <th className="p-4">Product</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4">Review</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredReviews.map((review) => (

                  <tr
                    key={review.id}
                    className="border-b border-gray-100 text-sm hover:bg-[#faf7f2]"
                  >

                    <td className="p-4 font-semibold text-[#75472e]">
                      {review.customer}
                    </td>

                    <td className="p-4">
                      {review.product}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-1 text-yellow-500">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            size={15}
                            fill="currentColor"
                          />
                        ))}
                      </div>
                    </td>

                    <td className="p-4 max-w-220px">
                      {review.comment}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      {review.date}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          review.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {review.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        title="Delete review"
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>

                  </tr>

                ))}

                {filteredReviews.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center p-8 text-gray-500"
                    >
                      No reviews found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>
  );
}
