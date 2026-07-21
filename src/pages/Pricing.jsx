import React from "react";
import { Link } from "react-router-dom";
import { Check, Wallet, PiggyBank, TrendingUp } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar.jsx";
import PublicFooter from "../components/PublicFooter.jsx";

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    tagline: "Everything you need to start tracking.",
    features: [
      "Unlimited transactions",
      "Expense categorization",
      "1 monthly budget per category",
      "Basic spending reports",
    ],
    cta: "Get Started",
    to: "/register",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹99",
    period: "/ month",
    tagline: "For anyone serious about hitting savings goals.",
    features: [
      "Everything in Free",
      "Unlimited budgets & alerts",
      "Advanced visual reports",
      "Savings goal tracking",
      "Priority support",
    ],
    cta: "Start Pro trial",
    to: "/register",
    highlighted: true,
  },
  {
    name: "Team",
    price: "₹249",
    period: "/ month",
    tagline: "Shared budgets for households and roommates.",
    features: [
      "Everything in Pro",
      "Up to 5 shared members",
      "Shared budget categories",
      "Combined household reports",
    ],
    cta: "Contact sales",
    to: "/contact",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen overflow-hidden bg-[var(--bg)] bg-grain text-[var(--text)] transition-colors duration-300">
      <PublicNavbar />

      <section className="relative mx-auto max-w-5xl px-6 py-20 text-center lg:px-10">
        {/* floating decorative elements */}
        <div
          className="animate-floaty absolute left-4 top-6 hidden h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-light to-amber shadow-xl lg:grid"
          aria-hidden="true"
        >
          <span className="font-display text-lg font-bold text-ink">₹</span>
        </div>
        <div
          className="animate-floaty absolute right-8 top-16 hidden h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-emerald-light to-emerald shadow-xl lg:grid"
          style={{ animationDelay: "0.3s" }}
          aria-hidden="true"
        >
          <PiggyBank size={18} className="text-paper" />
        </div>
        <div
          className="animate-floaty absolute right-24 bottom-0 hidden h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-coral-light to-coral shadow-xl lg:grid"
          style={{ animationDelay: "0.5s" }}
          aria-hidden="true"
        >
          <TrendingUp size={22} className="text-paper" strokeWidth={1.75} />
        </div>
        <div
          className="animate-floaty absolute left-16 bottom-4 hidden h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-ink-600 to-ink-700 shadow-xl lg:grid"
          style={{ animationDelay: "0.15s" }}
          aria-hidden="true"
        >
          <Wallet size={16} className="text-emerald-light" />
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
          Simple pricing
        </p>
        <h1 className="mb-5 font-display text-4xl font-normal tracking-tight lg:text-5xl">
          Start free. Upgrade when it's worth it.
        </h1>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-[var(--muted)]">
          No hidden fees, no card required to start. Cancel a paid plan
          anytime.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-7 transition-transform hover:-translate-y-1 ${
                plan.highlighted
                  ? "border-emerald bg-[var(--surface)] shadow-xl shadow-emerald/10"
                  : "border-[var(--border)] bg-[var(--surface)]"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald px-3 py-1 text-xs font-semibold text-paper">
                  Most popular
                </span>
              )}

              <h3 className="mb-1 font-display text-xl font-semibold">{plan.name}</h3>
              <p className="mb-5 text-sm text-[var(--muted)]">{plan.tagline}</p>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="figure font-display text-4xl font-bold">{plan.price}</span>
                <span className="text-sm text-[var(--muted)]">{plan.period}</span>
              </div>

              <ul className="mb-8 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-light" />
                    <span className="text-[var(--muted)]">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={plan.to}
                className={`rounded-lg px-5 py-3 text-center text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                  plan.highlighted
                    ? "bg-emerald text-paper shadow-lg shadow-emerald/20 hover:bg-emerald-light"
                    : "border border-[var(--border)] hover:border-[var(--muted)]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
