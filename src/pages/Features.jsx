import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeftRight,
  PiggyBank,
  BarChart3,
  ShieldCheck,
  Bell,
  Wallet,
} from "lucide-react";
import PublicNavbar from "../components/PublicNavbar.jsx";
import PublicFooter from "../components/PublicFooter.jsx";

const FEATURES = [
  {
    icon: ArrowLeftRight,
    title: "Expense categorization",
    desc: "Every transaction is tagged automatically — Food, Rent, Transport, and more — so you always know where your money went.",
    color: "text-emerald-light",
    bg: "bg-emerald/15",
  },
  {
    icon: Wallet,
    title: "Income tracking",
    desc: "Log salary, freelance income, and side hustles in one place, and see your true monthly balance in real time.",
    color: "text-amber-light",
    bg: "bg-amber/15",
  },
  {
    icon: PiggyBank,
    title: "Budget alerts",
    desc: "Set a monthly limit per category and get a clear warning the moment you're close to going over.",
    color: "text-coral-light",
    bg: "bg-coral/15",
  },
  {
    icon: BarChart3,
    title: "Visual spending reports",
    desc: "Interactive charts break down spending by category and month, so patterns are obvious at a glance.",
    color: "text-emerald-light",
    bg: "bg-emerald/15",
  },
  {
    icon: ShieldCheck,
    title: "Secure authentication",
    desc: "Your data is protected behind a secure login, with encrypted sessions and no data sold or shared.",
    color: "text-amber-light",
    bg: "bg-amber/15",
  },
  {
    icon: Bell,
    title: "Real-time updates",
    desc: "Add a transaction and your dashboard, budgets, and reports update instantly — no refresh needed.",
    color: "text-coral-light",
    bg: "bg-coral/15",
  },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-[var(--bg)] bg-grain text-[var(--text)] transition-colors duration-300">
      <PublicNavbar />

      <section className="mx-auto max-w-5xl px-6 py-20 text-center lg:px-10">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
          Everything. One Dashboard.
        </p>
        <h1 className="mb-5 font-display text-4xl font-normal tracking-tight lg:text-5xl">
          Built for how you actually spend.
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--muted)]">
          WealthPath handles the day-to-day tracking so you can focus on the
          decisions that matter — where to cut back, and where you're doing
          just fine.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 lg:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc, color, bg }) => (
            <div
              key={title}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-transform hover:-translate-y-1"
            >
              <div className={`mb-4 grid h-11 w-11 place-items-center rounded-lg ${bg}`}>
                <Icon size={20} className={color} strokeWidth={1.75} />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-8 py-10 text-center">
          <h2 className="font-display text-2xl font-semibold">
            Ready to see it on your own numbers?
          </h2>
          <p className="max-w-md text-sm text-[var(--muted)]">
            It takes less than a minute to create an account and add your
            first transaction.
          </p>
          <Link
            to="/register"
            className="rounded-lg bg-emerald px-7 py-3 text-sm font-semibold text-paper shadow-lg shadow-emerald/20 transition-transform hover:-translate-y-0.5 hover:bg-emerald-light"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
