import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  ShoppingBag,
  Package,
  IndianRupee,
  TrendingUp,
  ChevronDown,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import products from "../data/products";
import AdminSidebar from "./AdminSidebar";
// import AdminsideBar from "./AdminSideBar";

// Convert old date formats and ISO dates into valid Date objects
const parseOrderDate = (dateValue) => {
  if (!dateValue) return null;

  if (dateValue instanceof Date) {
    return Number.isNaN(dateValue.getTime()) ? null : dateValue;
  }

  const value = String(dateValue);

  if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
    const [year, month, day] = value.slice(0, 10).split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  const indianDate = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);

  if (indianDate) {
    const [, day, month, year] = indianDate;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export default function AdminDashboard() {
  const [period, setPeriod] = useState("Weekly");

  const [orders] = useState(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      return Array.isArray(savedOrders) ? savedOrders : [];
    } catch (error) {
      console.error("Unable to read saved orders:", error);
      return [];
    }
  });

  // DASHBOARD STATISTICS
  const totalOrders = orders.length;
  const totalProducts = products.length;

  const totalCustomers = new Set(
    orders
      .map((order) => order.customerEmail || order.customerName)
      .filter(Boolean)
  ).size;

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const stats = [
    {
      icon: <Package size={27} />,
      title: "Total Products",
      value: totalProducts,
      description: "Products in store",
    },
    {
      icon: <ShoppingBag size={27} />,
      title: "Total Orders",
      value: totalOrders,
      description: "Orders received",
    },
    {
      icon: <Users size={27} />,
      title: "Total Customers",
      value: totalCustomers,
      description: "Unique customers",
    },
    {
      icon: <IndianRupee size={27} />,
      title: "Total Sales",
      value: formatCurrency(totalRevenue),
      description: "Excluding cancelled orders",
    },
  ];

  const recentOrders = [...orders].reverse().slice(0, 5);

  // REAL SALES GRAPH DATA
  const chartData = useMemo(() => {
    const validOrders = orders
      .filter((order) => order.status !== "Cancelled")
      .map((order) => ({
        ...order,
        parsedDate: parseOrderDate(order.orderDate),
      }))
      .filter((order) => order.parsedDate);

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    if (period === "Weekly") {
      return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(year, month, now.getDate() - 6 + index);

        const sales = validOrders
          .filter((order) => {
            const orderDate = order.parsedDate;

            return (
              orderDate.getFullYear() === date.getFullYear() &&
              orderDate.getMonth() === date.getMonth() &&
              orderDate.getDate() === date.getDate()
            );
          })
          .reduce((sum, order) => sum + Number(order.total || 0), 0);

        return {
          label: date.toLocaleDateString("en-IN", { weekday: "short" }),
          sales,
        };
      });
    }

    if (period === "Monthly") {
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      return Array.from({ length: daysInMonth }, (_, index) => {
        const day = index + 1;

        const sales = validOrders
          .filter((order) => {
            const date = order.parsedDate;

            return (
              date.getFullYear() === year &&
              date.getMonth() === month &&
              date.getDate() === day
            );
          })
          .reduce((sum, order) => sum + Number(order.total || 0), 0);

        return {
          label: String(day),
          sales,
        };
      });
    }

    return Array.from({ length: 12 }, (_, index) => {
      const sales = validOrders
        .filter((order) => {
          const date = order.parsedDate;

          return (
            date.getFullYear() === year &&
            date.getMonth() === index
          );
        })
        .reduce((sum, order) => sum + Number(order.total || 0), 0);

      return {
        label: new Date(year, index, 1).toLocaleDateString("en-IN", {
          month: "short",
        }),
        sales,
      };
    });
  }, [orders, period]);

  const selectedPeriodSales = chartData.reduce(
    (sum, item) => sum + item.sales,
    0
  );

  const categories = [
    {
      name: "Jewellery",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa6eHglqVPtwAZufdIAEczoAadB4kVpCjHNYbwr0UlJg&s=10",
    },
    {
      name: "Pottery",
      image:
        "https://www.shambhalaart.in/assets/uploads/blog/1789129307_251f754bfc516af8c645.jpg",
    },
    {
      name: "Textile",
      image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500",
    },
    {
      name: "Gift Pack Material",
      image:
        "https://paperit.in/cdn/shop/files/WhatsAppImage2026-08-11at4.00.28PM_1024x.jpg?v=1786518227",
    },
    {
      name: "Home Decor",
      image:
        "https://5.imimg.com/data5/ANDROID/Default/2026/1/573805938/WY/WA/AY/208689562/product-jpeg-500x500.jpg",
    },
    {
      name: "Wooden Craft",
      image:
        "https://saralacrafts.com/_next/image?url=%2Fimages%2Fwoodcraft-hero.webp&w=3840&q=75",
    },
  ];
    return (
    <div className="min-h-screen bg-white md:flex">

      <AdminSidebar/>

      {/* MAIN CONTENT */}
      <main className="min-h-screen w-full min-w-0 flex-1">

        {/* TOP NAVBAR */}
        <header className="flex min-h-76px items-center justify-between gap-3 border-b border-[#EBD7C3] bg-[#FFF9F2] pl-16 pr-3 py-3 sm:px-5 md:px-7">

          <div className="flex min-w-0 flex-1 items-center gap-3">

            {/* SEARCH */}
            {/* <div className="relative w-full max-w-md">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="search"
                placeholder="Search anything..."
                className="w-full rounded-full border border-[#EBD7C3] bg-[#F8EEE3] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#A66A43]"
              />
            </div> */}
          </div>

          {/* CUSTOMERS + ADMIN PROFILE */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            <Link
              to="/admin/customers"
              title="View Customers"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#54260E] transition hover:bg-[#F1DFCC]"
            >
              <Users size={24} />

              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-600 px-1 text-xs text-white">
                {totalCustomers}
              </span>
            </Link>

            <Link
              to="/admin/profile"
              className="flex items-center gap-2 rounded-full p-1 transition hover:bg-[#F1DFCC] sm:gap-3"
              title="Open Admin Profile"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9B08C] text-xl">
                👤
              </div>

              <div className="hidden text-left sm:block">
                <p className="font-bold text-[#54260E]">Admin</p>
                <p className="text-xs text-gray-500">Shop Owner</p>
              </div>

              <ChevronDown
                size={17}
                className="hidden text-[#54260E] sm:block"
              />
            </Link>
          </div>
        </header>

        <div className="min-w-0 space-y-5 p-3 sm:p-4 md:p-6">

          {/* WELCOME BANNER */}
          <section className="relative flex min-h-32 items-center justify-between overflow-hidden rounded-2xl bg-gradient from-[#F5DDC5] via-[#F9EADB] to-[#EAC8A8] px-5 py-5 md:px-8">

            <div className="relative z-10">
              <h1 className="text-2xl font-bold text-[#54260E] md:text-3xl">
                Welcome Back, Admin! 👋
              </h1>

              <p className="mt-2 text-sm text-[#704025] md:text-base">
                Manage your art store with ease and bring creativity to more
                people.
              </p>
            </div>

            <div className="hidden items-center gap-4 lg:flex">
              <p className="text-center text-lg italic text-[#54260E]">
                "Handmade with love,
                <br />
                Managed with care."
              </p>
              <span className="text-6xl">🏺</span>
            </div>
          </section> 

          {/* STATISTICS */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.title}
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-[#EEDBC8] bg-[#FFFAF4] p-4 shadow-sm transition hover:shadow-md sm:p-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#873B12] text-white sm:h-16 sm:w-16">
                  {item.icon}
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-[#704025]">
                    {item.title}
                  </p>
                  <h2 className=" text-xl font-bold text-[#432313] sm:text-2xl">
                    {item.value}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-green-700">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </section>
                    {/* SALES AND RECENT ORDERS */}
          <section className="grid min-w-0 grid-cols-1 gap-4 2xl:grid-cols-2">

            {/* SALES GRAPH */}
            <div className="min-w-0 rounded-2xl border border-[#EEDBC8] bg-[#FFFAF5] p-4 shadow-sm sm:p-5">

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-[#54260E]">
                    <TrendingUp className="mr-2 inline" size={21} />
                    Sales Overview
                  </h2>
                  <p className="mt-1 text-xs text-[#8B6A54]">
                    Your store sales performance
                  </p>
                </div>

                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="max-w-full rounded-full border border-[#EBD7C3] bg-[#FFF4E9] px-3 py-2 text-sm text-[#54260E] outline-none focus:border-[#A66A43]"
                >
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>

              <div className="mb-3">
                <p className="text-sm text-[#704025]">
                  {period} Sales
                </p>
                <h3 className="text-2xl font-bold text-[#54260E]">
                  {formatCurrency(selectedPeriodSales)}
                </h3>
              </div>

              <div className="h-260px w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="artHubSalesGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#A34B16"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#A34B16"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#EBD9C7"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="label"
                      tick={{ fill: "#704025", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      minTickGap={period === "Monthly" ? 18 : 5}
                    />

                    <YAxis
                      tick={{ fill: "#704025", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      width={55}
                      tickFormatter={(value) =>
                        value >= 1000
                          ? `₹${(value / 1000).toFixed(0)}k`
                          : `₹${value}`
                      }
                    />

                    <Tooltip
                      formatter={(value) => [
                        formatCurrency(value),
                        "Sales",
                      ]}
                      labelFormatter={(label) =>
                        `${period}: ${label}`
                      }
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #EBD7C3",
                        backgroundColor: "#FFF9F2",
                        color: "#54260E",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#873B12"
                      strokeWidth={3}
                      fill="url(#artHubSalesGradient)"
                      activeDot={{
                        r: 6,
                        stroke: "#873B12",
                        strokeWidth: 2,
                        fill: "#FFFFFF",
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {orders.length === 0 && (
                <p className="mt-2 text-center text-xs text-gray-500">
                  No order data yet. Sales will appear here after customers
                  place orders.
                </p>
              )}
            </div>

            {/* RECENT ORDERS */}
            <div className="min-w-0 rounded-2xl border border-[#EEDBC8] bg-[#FFFAF5] p-4 shadow-sm sm:p-5">

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-[#54260E]">
                  🛒 Recent Orders
                </h2>

                <Link
                  to="/admin/orders"
                  className="rounded-full bg-[#F6E5D5] px-4 py-2 text-sm font-semibold text-[#54260E] hover:bg-[#EBD0B8]"
                >
                  View All →
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-480px text-left">
                  <thead className="bg-[#F6E6D6] text-[#54260E]">
                    <tr>
                      <th className="rounded-l-lg p-3 text-sm">Order ID</th>
                      <th className="p-3 text-sm">Customer</th>
                      <th className="p-3 text-sm">Amount</th>
                      <th className="rounded-r-lg p-3 text-sm">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentOrders.length === 0 ? (
                      <tr>
                        <td
                          colSpan="4"
                          className="p-5 text-center text-gray-500"
                        >
                          No Orders Found!
                        </td>
                      </tr>
                    ) : (
                      recentOrders.map((order, index) => (
                        <tr
                          key={order.orderId || `${order.customerEmail || order.customerName || "order"}-${index}`}
                          className="border-b border-[#F0E0D0]"
                        >
                          <td className="p-3 text-sm font-semibold text-[#432313]">
                            {order.orderId}
                          </td>

                          <td className="p-3 text-sm text-[#432313]">
                            {order.customerName || "Guest"}
                          </td>

                          <td className="p-3 text-sm font-medium">
                            {formatCurrency(order.total)}
                          </td>

                          <td className="p-3">
                            <span
                              className={`whitespace-nowrap rounded-full px-2 py-1 text-xs font-semibold ${
                                order.status === "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "Cancelled"
                                  ? "bg-red-100 text-red-700"
                                  : order.status === "Shipped"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-orange-100 text-orange-700"
                              }`}
                            >
                              ● {order.status || "Pending"}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* BOTTOM SECTION */}
          <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">

            {/* PROMOTION BANNER */}
          <div className="flex flex-col overflow-hidden rounded-2xl bg-[#F2D8BF] shadow-sm sm:flex-row lg:col-span-4 lg:flex-col 2xl:flex-row">
              <img
                src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600"
                alt="Handmade pottery"
                className="h-48 w-full object-cover sm:h-auto sm:w-2/5 lg:h-44 lg:w-full 2xl:h-auto 2xl:w-2/5"
              />

              <div className="flex flex-col justify-center p-5">
                <p className="text-xs font-semibold text-[#873B12]">
                  THE ART HUB
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#54260E]">
                  Support Local Artisans
                </h2>

                <p className="mt-2 text-sm text-[#704025]">
                  Shop Handmade. Shop Better.
                </p>

                <Link
                  to="/admin/products"
                  className="mt-4 rounded-full bg-[#54260E] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#873B12]"
                >
                  Explore Products →
                </Link>
              </div>
            </div> 

            {/* TOP CATEGORIES */}
             <div className="rounded-2xl border border-[#EEDBC8] bg-[#FFFAF5] p-5 shadow-sm lg:col-span-5">

              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#54260E]">
                  ▦ Top Categories
                </h2>

                <Link
                  to="/admin/categories"
                  className="text-sm font-semibold text-[#873B12]"
                >
                  View All →
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-3">
                {categories.map((cat) => (
                  <div key={cat.name} className="text-center">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="aspect-square w-full rounded-xl object-cover transition duration-300 hover:scale-105"
                    />

                    <p className="mt-2 text-xs font-semibold text-[#54260E] sm:text-sm">
                      {cat.name}
                    </p>
                  </div>
                ))}
              </div>
            </div> 

            {/* QUICK ACTIONS */}
            <div className="rounded-2xl border border-[#EEDBC8] bg-[#FFFAF5] p-5 shadow-sm lg:col-span-3">

              <h2 className="mb-5 text-xl font-bold text-[#54260E]">
                ⚡ Quick Actions
              </h2>

              <div className="space-y-3">
                <Link
                  to="/admin/products"
                  className="block w-full rounded-full bg-[#71300D] py-3 text-center font-semibold text-white transition hover:bg-[#873B12]"
                >
                  ◈ &nbsp; Add Product
                </Link>

                <Link
                  to="/admin/categories"
                  className="block w-full rounded-full bg-[#71300D] py-3 text-center font-semibold text-white transition hover:bg-[#873B12]"
                >
                  ▦ &nbsp; Add Category
                </Link>

                <Link
                  to="/admin/orders"
                  className="block w-full rounded-full bg-[#71300D] py-3 text-center font-semibold text-white transition hover:bg-[#873B12]"
                >
                  ▤ &nbsp; View Orders
                </Link>
              </div>
            </div> 
          </section>
        </div>
      </main>
    </div>
  );
}
