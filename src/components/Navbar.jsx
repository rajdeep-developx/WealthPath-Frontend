import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/app", label: "Overview", end: true },
  { to: "/app/transactions", label: "Transactions" },
  { to: "/app/budgets", label: "Budgets" },
  { to: "/app/reports", label: "Reports" },
  { to: "/app/settings", label: "Settings" },
];

export default function Navbar({ title }) {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-ink-600 bg-ink/95 backdrop-blur">
      <div className="flex items-center justify-between px-5 py-4 lg:px-8">
        <div className="flex items-center gap-2 lg:hidden">
          <BookOpen size={20} className="text-emerald-light" />
          <span className="font-display text-lg">WealthPath</span>
        </div>
        <h1 className="hidden font-display text-xl text-paper lg:block">{title}</h1>

        <button
          className="rounded-md p-2 text-paper lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink-600 px-5 py-3 lg:hidden">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm ${
                  isActive ? "bg-emerald/15 text-emerald-light" : "text-slate-light"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            onClick={logout}
            className="mt-2 rounded-md border border-ink-600 px-3 py-2 text-left text-sm text-coral-light"
          >
            Sign out
          </button>
        </nav>
      )}
    </header>
  );
}
