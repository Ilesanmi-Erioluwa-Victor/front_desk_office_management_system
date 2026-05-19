import React from "react";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { BottomNav } from "./BottomNav";
import { Sidebar } from "./Sidebar";

export const AppLayout = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
        onLogout={handleLogout}
      />
      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-borderColor bg-card px-4 py-3 md:px-6">
          <button
            className="rounded-lg p-2 text-primary lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <div>
            <p className="text-sm text-textSecondary">Signed in as</p>
            <p className="font-semibold">{user?.name || "User"}</p>
          </div>
          <span className="rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
            {user?.role?.replaceAll("_", " ")}
          </span>
        </header>
        <main className="px-4 py-6 pb-24 md:px-6 md:pb-8">
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  );
};
