import React from "react";
import { CalendarDays, ClipboardList, LayoutDashboard, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/visitors', label: 'Visitors', icon: Users },
  { to: '/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/inquiries', label: 'Inquiries', icon: ClipboardList }
];

export const BottomNav = () => (
  <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-borderColor bg-card md:hidden">
    {links.map(({ to, label, icon: Icon }) => (
      <NavLink
        key={to}
        to={to}
        className={({ isActive }) =>
          `flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold ${isActive ? 'text-primary' : 'text-textSecondary'}`
        }
      >
        <Icon size={20} />
        {label}
      </NavLink>
    ))}
  </nav>
);
