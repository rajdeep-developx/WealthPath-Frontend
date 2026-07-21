import React from "react";
import { Link } from "react-router-dom";
import { TrendingUp, Wallet, PiggyBank } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar.jsx";
import PublicFooter from "../components/PublicFooter.jsx";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--bg)] bg-grain text-[var(--text)] transition-colors duration-300">
      <PublicNavbar />

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
        <div className="text-center lg:text-left">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
            ALL-IN-ONE FINANCE TRACKER.
          </p>
          <h1 className="mb-6 text-balance font-display text-4xl font-normal leading-[1.2] tracking-tight lg:text-5xl">
            Financial Clarity Starts Here.
          </h1>
          <p className="mx-auto mb-9 max-w-md text-base leading-relaxed text-[var(--muted)] lg:mx-0">
            Track expenses, manage budgets, and grow your savings with a clean, intuitive dashboard.
          </p>
          <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link
              to="/register"
              className="rounded-lg bg-emerald px-7 py-3.5 text-sm font-semibold text-paper shadow-lg shadow-emerald/20 transition-transform hover:-translate-y-0.5 hover:bg-emerald-light"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="rounded-lg border border-[var(--border)] px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 hover:border-[var(--muted)]"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* FLOATING ILLUSTRATION CLUSTER */}
        <div className="relative mx-auto flex h-[420px] w-full max-w-sm items-center justify-center">
          {/* central "phone" card */}
          <div className="relative z-10 h-80 w-52 rounded-[2.25rem] bg-gradient-to-b from-ink-600 to-ink-700 p-2 shadow-2xl">
            <div className="flex h-full w-full flex-col items-center rounded-[1.75rem] bg-paper px-4 pt-6 text-ink">
              <span className="mb-4 text-[10px] font-bold tracking-wide text-slate">
                WEALTHPATH
              </span>
              <div className="mb-5 grid h-24 w-24 place-items-center rounded-full bg-emerald shadow-lg shadow-emerald/40">
                <TrendingUp size={34} className="text-paper" strokeWidth={1.75} />
              </div>
              <div className="flex gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-amber">
                  <Wallet size={13} className="text-ink" />
                </span>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-coral">
                  <PiggyBank size={13} className="text-paper" />
                </span>
              </div>
            </div>
          </div>

          {/* floating coin */}
          <div className="animate-floaty absolute -top-2 right-6 z-20 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-amber-light to-amber shadow-xl">
            <span className="font-display text-xl font-bold text-ink">₹</span>
          </div>

          {/* floating budget chip */}
          <div
            className="animate-floaty absolute bottom-10 -left-4 z-20 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald-light to-emerald shadow-xl"
            style={{ animationDelay: "0.4s" }}
          >
            <PiggyBank size={22} className="text-paper" />
          </div>

          {/* floating growth chip */}
          <div
            className="animate-floaty absolute bottom-2 right-0 z-0 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-coral-light to-coral shadow-xl"
            style={{ animationDelay: "0.2s" }}
          >
            <TrendingUp size={30} className="text-paper" strokeWidth={1.75} />
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
