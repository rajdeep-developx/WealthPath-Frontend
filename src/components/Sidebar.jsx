import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowLeftRight,
  PiggyBank,
  BarChart3,
  Settings as SettingsIcon,
  BookOpen,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/app", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/app/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/app/budgets", label: "Budgets", icon: PiggyBank },
  { to: "/app/reports", label: "Reports", icon: BarChart3 },
  { to: "/app/settings", label: "Settings", icon: SettingsIcon },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-ink-600 bg-ink-800 px-5 py-6">
      <div>
        <div className="mb-10 flex items-center gap-2 px-1">
          <BookOpen size={22} className="text-emerald-light" strokeWidth={1.75} />
          <span className="font-display text-xl tracking-tight">WealthPath</span>
        </div>

        <nav className="flex flex-col gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-emerald/15 text-emerald-light font-medium"
                    : "text-slate-light hover:bg-ink-600 hover:text-paper"
                }`
              }
            >
              <Icon size={17} strokeWidth={1.75} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-ink-600 pt-4">
        <div className="mb-3 px-1">
          <p className="truncate text-sm font-medium text-paper">
            {user?.name || "Account"}
          </p>
          <p className="truncate text-xs text-slate-light">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="w-full rounded-md border border-ink-600 px-3 py-2 text-xs text-slate-light transition-colors hover:border-coral/40 hover:text-coral-light"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
