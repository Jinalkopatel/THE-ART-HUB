
import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import {
  Search,
  Users,
  UserCheck,
  UserPlus,
  Eye
} from "lucide-react";

export default function AdminCustomers() {

  const [search, setSearch] = useState("");

  const customers = [
    {
      id: 1,
      name: "Rahul Patel",
      email: "rahul@gmail.com",
      phone: "9876543210",
      orders: 5,
      joined: "12 Dec 2026",
      status: "Active"
    },
    {
      id: 2,
      name: "Priya Shah",
      email: "priya@gmail.com",
      phone: "9876543211",
      orders: 3,
      joined: "15 Dec 2026",
      status: "Active"
    },
    {
      id: 3,
      name: "Amit Sharma",
      email: "amit@gmail.com",
      phone: "9876543212",
      orders: 2,
      joined: "18 Dec 2026",
      status: "Active"
    },
    {
      id: 4,
      name: "Neha Joshi",
      email: "neha@gmail.com",
      phone: "9876543213",
      orders: 0,
      joined: "20 Dec 2026",
      status: "Inactive"
    },
    {
      id: 5,
      name: "Karan Mehta",
      email: "karan@gmail.com",
      phone: "9876543214",
      orders: 7,
      joined: "22 Dec 2026",
      status: "Active"
    }
  ];

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.email.toLowerCase().includes(search.toLowerCase()) ||
    customer.phone.includes(search)
  );

  const stats = [
    {
      title: "Total Customers",
      value: customers.length,
      icon: Users,
      color: "bg-orange-100 text-orange-700"
    },
    {
      title: "Active Customers",
      value: customers.filter(c => c.status === "Active").length,
      icon: UserCheck,
      color: "bg-green-100 text-green-700"
    },
    {
      title: "New Customers",
      value: "12",
      icon: UserPlus,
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
            Customers Management
          </h1>

          <p className="text-gray-500 mt-2">
            View and manage all registered customers.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-xl p-5 shadow-sm border border-orange-100"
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

        {/* Customers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">

          <h2 className="text-xl font-bold text-[#75472e] mb-5">
            All Customers
          </h2>

          {/* Search */}
          <div className="relative w-full md:w-80 mb-6">

            <Search
              size={19}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-[#a65320]"
            />

          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-800px text-left">

              <thead>
                <tr className="bg-[#faf7f2] text-[#75472e] text-sm">
                  <th className="p-4">Customer</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Total Orders</th>
                  <th className="p-4">Joined Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredCustomers.map((customer) => (

                  <tr
                    key={customer.id}
                    className="border-b border-gray-100 text-sm hover:bg-[#faf7f2]"
                  >

                    <td className="p-4">
                      <div>
                        <p className="font-semibold text-[#75472e]">
                          {customer.name}
                        </p>

                        <p className="text-gray-400 text-xs">
                          {customer.email}
                        </p>
                      </div>
                    </td>

                    <td className="p-4">
                      {customer.phone}
                    </td>

                    <td className="p-4 font-semibold">
                      {customer.orders}
                    </td>

                    <td className="p-4">
                      {customer.joined}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          customer.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        title="View customer"
                        className="p-2 rounded-lg text-[#a65320] hover:bg-orange-100"
                      >
                        <Eye size={19} />
                      </button>
                    </td>

                  </tr>

                ))}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center p-8 text-gray-500"
                    >
                      No customers found.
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
