import React from "react";
import { formatCurrency } from "../utils/format.js";

const ACCENTS = {
  emerald: "text-emerald-light",
  coral: "text-coral-light",
  amber: "text-amber-light",
  paper: "text-paper",
};

export default function StatCard({ label, amount, accent = "paper", icon: Icon, hint }) {
  return (
    <div className="rounded-lg border border-ink-600 bg-ink-800 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-slate-light">{label}</span>
        {Icon && <Icon size={16} className="text-slate-light" strokeWidth={1.75} />}
      </div>
      <p className={`figure text-2xl font-semibold ${ACCENTS[accent]}`}>
        {formatCurrency(amount)}
      </p>
      {hint && <p className="mt-1 text-xs text-slate-light">{hint}</p>}
    </div>
  );
}
