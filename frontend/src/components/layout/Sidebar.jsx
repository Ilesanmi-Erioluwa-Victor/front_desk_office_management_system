import React from "react";
import {
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/visitors", label: "Visitors", icon: Users },
  { to: "/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/inquiries", label: "Inquiries", icon: ClipboardList },
  { to: "/records", label: "Records", icon: Search },
  { to: "/settings", label: "Settings", icon: Settings },
];

export const Sidebar = ({ open, onClose, onLogout }) => (
  <>
    {open && (
      <button
        className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        onClick={onClose}
        aria-label="Close navigation"
      />
    )}
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-borderColor bg-card transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-borderColor px-5 py-5">
          <div>
            <h1 className="text-lg font-bold text-primary">FrontDesk OS</h1>
            <p className="text-sm text-textSecondary">Office Management</p>
          </div>
          <button
            className="rounded-lg p-2 text-textSecondary lg:hidden"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-textSecondary hover:bg-background hover:text-primary"
                }`
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          className="m-4 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-danger hover:bg-danger/10"
          onClick={onLogout}
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  </>
);
