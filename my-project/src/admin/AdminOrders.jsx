
import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import {
  Search,
  Eye,
  ShoppingCart,
  Clock,
  Truck,
  CheckCircle
} from "lucide-react";

export default function AdminOrders() {

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const orders = [
    {
      id: "#ORD101",
      customer: "Rahul Patel",
      email: "rahul@gmail.com",
      product: "Handmade Vase",
      date: "28 Dec 2026",
      amount: 850,
      status: "Delivered"
    },
    {
      id: "#ORD102",
      customer: "Priya Shah",
      email: "priya@gmail.com",
      product: "Wooden Decoration",
      date: "27 Dec 2026",
      amount: 1200,
      status: "Pending"
    },
    {
      id: "#ORD103",
      customer: "Amit Sharma",
      email: "amit@gmail.com",
      product: "Handmade Jewellery",
      date: "26 Dec 2026",
      amount: 650,
      status: "Processing"
    },
    {
      id: "#ORD104",
      customer: "Neha Joshi",
      email: "neha@gmail.com",
      product: "Ceramic Mug",
      date: "25 Dec 2026",
      amount: 450,
      status: "Shipped"
    },
    {
      id: "#ORD105",
      customer: "Karan Mehta",
      email: "karan@gmail.com",
      product: "Home Decor",
      date: "24 Dec 2026",
      amount: 950,
      status: "Cancelled"
    }
  ];

  const filteredOrders = orders.filter((order) => {
    const matchSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      status === "All" || order.status === status;

    return matchSearch && matchStatus;
  });

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingCart,
      color: "text-orange-700 bg-orange-100"
    },
    {
      title: "Pending Orders",
      value: orders.filter(o => o.status === "Pending").length,
      icon: Clock,
      color: "text-yellow-700 bg-yellow-100"
    },
    {
      title: "Processing",
      value: orders.filter(o => o.status === "Processing").length,
      icon: Truck,
      color: "text-blue-700 bg-blue-100"
    },
    {
      title: "Delivered",
      value: orders.filter(o => o.status === "Delivered").length,
      icon: CheckCircle,
      color: "text-green-700 bg-green-100"
    }
  ];

  const statusStyle = {
    Delivered: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Processing: "bg-blue-100 text-blue-700",
    Shipped: "bg-purple-100 text-purple-700",
    Cancelled: "bg-red-100 text-red-700"
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex">

      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#75472e]">
            Orders Management
          </h1>
          <p className="text-gray-500 mt-2">
            Manage and view all customer orders.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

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

        {/* Orders Table */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">

          <h2 className="text-xl font-bold text-[#75472e] mb-5">
            All Orders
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
                placeholder="Search order or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-[#a65320]"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:border-[#a65320]"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-850px text-left">

              <thead>
                <tr className="bg-[#faf7f2] text-[#75472e] text-sm">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Product</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-gray-100 text-sm hover:bg-[#faf7f2]"
                  >
                    <td className="p-4 font-semibold text-[#75472e]">
                      {order.id}
                    </td>

                    <td className="p-4">
                      <p className="font-semibold">{order.customer}</p>
                      <p className="text-gray-400 text-xs">
                        {order.email}
                      </p>
                    </td>

                    <td className="p-4">{order.product}</td>

                    <td className="p-4">{order.date}</td>

                    <td className="p-4 font-semibold">
                      ₹{order.amount}
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle[order.status]}`}>
                        {order.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        title="View order"
                        className="p-2 rounded-lg text-[#a65320] hover:bg-orange-100"
                      >
                        <Eye size={19} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center p-8 text-gray-500">
                      No orders found.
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
