import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BookOpen, Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function PublicNavbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between pl-2 pr-6 py-4 lg:pl-4 lg:pr-10">
        <Link to="/" className="-ml-3 flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald">
            <BookOpen size={17} className="text-ink" strokeWidth={2} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            WealthPath
          </span>
        </Link>

        <ul className="ml-auto mr-6 hidden gap-9 md:flex">
          {NAV_LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-emerald-light"
                      : "text-[var(--muted)] hover:text-emerald-light"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-full bg-[var(--surface-2)] text-amber-light transition-transform hover:scale-105"
          >
            {theme === "dark" ? (
              <Sun size={16} className="theme-icon" />
            ) : (
              <Moon size={16} className="theme-icon" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-full bg-[var(--surface-2)] text-amber-light"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-full bg-[var(--surface-2)]"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-[var(--border)] px-6 py-4 md:hidden">
          {NAV_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm ${
                  isActive ? "text-emerald-light" : "text-[var(--muted)]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="mt-2 flex gap-3">
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-lg border border-[var(--border)] px-4 py-2 text-center text-sm font-semibold"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-lg bg-emerald px-4 py-2 text-center text-sm font-semibold text-paper"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
