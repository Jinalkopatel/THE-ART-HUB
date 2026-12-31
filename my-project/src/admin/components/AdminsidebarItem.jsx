
import React from "react";
import { NavLink } from "react-router-dom";

export default function AdminSidebarItem({
  item,
  collapsed,
  onNavigate
}) {

  const Icon = item.icon;

  return (

    <NavLink
      to={item.path}
      end={item.end || false}
      onClick={onNavigate}
      title={collapsed ? item.name : ""}
      className={({ isActive }) => `
        group relative flex items-center gap-3
        px-3 py-3 rounded-xl
        transition-all duration-300

        ${collapsed ? "justify-center" : ""}

        ${
          isActive
            ? "bg-[#a65320] text-white shadow-md"
            : "text-[#f4e8df] hover:bg-[#8b5b40] hover:text-white"
        }
      `}
    >

      {/* MENU ICON */}
      <Icon
        size={21}
        strokeWidth={2}
        className="shrink-0"
      />

      {/* MENU NAME */}
      {!collapsed && (
        <span className="text-sm font-medium whitespace-nowrap">
          {item.name}
        </span>
      )}

      {/* COLLAPSED TOOLTIP */}
      {collapsed && (
        <span
          className="
            absolute left-full ml-4 z-100
            whitespace-nowrap rounded-lg
            bg-[#3e281c] text-white
            px-3 py-2 text-xs font-medium
            shadow-lg

            opacity-0 invisible
            group-hover:opacity-100
            group-hover:visible
            transition-all duration-200
            pointer-events-none
          "
        >
          {item.name}
        </span>
      )}

    </NavLink>

  );
}
