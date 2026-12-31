
import React, { useState } from "react";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Layers,
  Star,
  Settings,
  UserRound,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Palette,
  Menu,
  X
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import AdminSidebarItem from "./components/AdminsidebarItem";

// import AdminSidebarItem from "./components/AdminSidebarItem";


export default function AdminSidebar() {

  // SIDEBAR STATES
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();


  // MAIN MENU ITEMS
  const menuItems = [

    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
      end: true
    },

    {
      name: "Products",
      path: "/admin/products",
      icon: Package
    },

    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingCart
    },

    {
      name: "Customers",
      path: "/admin/customers",
      icon: Users
    },

    {
      name: "Categories",
      path: "/admin/categories",
      icon: Layers
    },

    {
      name: "Reviews",
      path: "/admin/reviews",
      icon: Star
    }

  ];


  // ACCOUNT MENU ITEMS
  const bottomItems = [

    {
      name: "My Profile",
      path: "/admin/profile",
      icon: UserRound
    },

    {
      name: "Settings",
      path: "/admin/settings",
      icon: Settings
    }

  ];


  // LOGOUT FUNCTION
  const handleLogout = () => {

    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {

      navigate("/login");

    }

  };


  // CLOSE MOBILE SIDEBAR
  const closeMobileSidebar = () => {

    setMobileOpen(false);

  };


  return (

    <>

      {/* MOBILE MENU BUTTON */}

      <button
        onClick={() => setMobileOpen(true)}
        className="
          md:hidden fixed top-4 left-4 z-40
          bg-[#75472e] text-white
          p-2 rounded-lg shadow-lg
        "
      >

        <Menu size={22} />

      </button>


      {/* MOBILE OVERLAY */}

      {mobileOpen && (

        <div
          onClick={closeMobileSidebar}
          className="
            fixed inset-0 bg-black/40
            z-40 md:hidden
          "
        />

      )}


      {/* MAIN SIDEBAR */}

      <aside
        className={`
          fixed md:sticky top-0 left-0
          z-50 h-screen shrink-0

          bg-[#75472e] text-white
          flex flex-col shadow-xl

          transition-all duration-300 ease-in-out

          ${collapsed ? "w-20" : "w-64"}

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >


        {/* LOGO SECTION */}

        <div
          className={`
            flex items-center
            border-b border-white/10
            px-4 py-5

            ${
              collapsed
                ? "justify-center"
                : "justify-between"
            }
          `}
        >

          {/* LOGO */}

          <div className="flex items-center gap-3">

            <div
              className="
                bg-[#a65320]
                w-10 h-10 rounded-xl
                flex items-center justify-center
                shadow-md shrink-0
              "
            >

              <Palette size={23} />

            </div>


            {!collapsed && (

              <div>

                <h1 className="
                  font-bold text-lg tracking-wide
                ">
                  THE ART HUB
                </h1>

                <p className="
                  text-[10px] tracking-[2px]
                  text-orange-200
                ">
                  ADMIN PANEL
                </p>

              </div>

            )}

          </div>


          {/* DESKTOP COLLAPSE BUTTON */}

          <button
            onClick={() => setCollapsed(!collapsed)}
            title={
              collapsed
                ? "Expand Sidebar"
                : "Collapse Sidebar"
            }
            className="
              hidden md:flex
              p-2 rounded-lg
              bg-white/10
              hover:bg-[#a65320]
              transition
            "
          >

            {collapsed
              ? <ChevronRight size={19} />
              : <ChevronLeft size={19} />
            }

          </button>


          {/* MOBILE CLOSE BUTTON */}

          <button
            onClick={closeMobileSidebar}
            className="
              md:hidden p-2
              hover:bg-white/10 rounded-lg
            "
          >

            <X size={20} />

          </button>

        </div>



        {/* MAIN NAVIGATION */}

        <nav
          className={`
            flex-1 px-3
            overflow-y-auto overflow-x-hidden

            ${collapsed ? "pt-6" : "pt-5"}
          `}
        >

          {/* MAIN MENU HEADING */}

          {!collapsed && (

            <p
              className="
                text-[10px] font-semibold
                tracking-[2px]
                text-orange-200
                px-3 mb-4
              "
            >
              MAIN MENU
            </p>

          )}


          {/* MAIN MENU COMPONENT */}

          <div className="space-y-2">

            {menuItems.map((item) => (

              <AdminSidebarItem
                key={item.name}
                item={item}
                collapsed={collapsed}
                onNavigate={closeMobileSidebar}
              />

            ))}

          </div>



          {/* ACCOUNT HEADING */}

          {!collapsed && (

            <p
              className="
                text-[10px] font-semibold
                tracking-[2px]
                text-orange-200
                px-3 mt-8 mb-4
              "
            >
              ACCOUNT
            </p>

          )}


          {/* ACCOUNT MENU COMPONENT */}

          <div
            className={`
              space-y-2
              ${collapsed ? "mt-6" : ""}
            `}
          >

            {bottomItems.map((item) => (

              <AdminSidebarItem
                key={item.name}
                item={item}
                collapsed={collapsed}
                onNavigate={closeMobileSidebar}
              />

            ))}

          </div>

        </nav>



        {/* BOTTOM SECTION */}

        <div className="
          p-3 border-t border-white/10
        ">


          {/* LOGOUT BUTTON */}

          <button
            onClick={handleLogout}
            title={collapsed ? "Logout" : ""}
            className={`
              group relative w-full
              flex items-center gap-3
              px-3 py-3 rounded-xl

              text-red-200
              hover:bg-red-500/20
              hover:text-white
              transition

              ${collapsed ? "justify-center" : ""}
            `}
          >

            <LogOut size={21} />

            {!collapsed && (

              <span className="text-sm font-medium">
                Logout
              </span>

            )}


            {/* LOGOUT TOOLTIP */}

            {collapsed && (

              <span
                className="
                  absolute left-full ml-4
                  bg-[#3e281c] text-white
                  px-3 py-2 rounded-lg
                  text-xs whitespace-nowrap
                  shadow-lg

                  opacity-0 invisible
                  group-hover:opacity-100
                  group-hover:visible
                  pointer-events-none
                "
              >
                Logout
              </span>

            )}

          </button>



          {/* ADMIN PROFILE */}

          {/* {!collapsed && (

            <div
              className="
                flex items-center gap-3
                mt-3 pt-4
                border-t border-white/10
              "
            >

              <div
                className="
                  w-10 h-10 rounded-full
                  bg-[#ead6c5]
                  text-[#75472e]
                  flex items-center justify-center
                  font-bold
                "
              >
                A
              </div>


              <div>

                <p className="
                  text-sm font-semibold
                ">
                  Administrator
                </p>

                <p className="
                  text-xs text-orange-200
                ">
                  Online
                </p>

              </div>


              <span
                className="
                  ml-auto w-2 h-2
                  rounded-full bg-green-400
                "
              />

            </div>

          )} */}

        </div>

      </aside>

    </>

  );

}
