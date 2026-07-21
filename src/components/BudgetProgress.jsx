import React from "react";
import { formatCurrency, CATEGORY_META } from "../utils/format.js";

export default function BudgetProgress({ budget }) {
  const pct = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
  const over = budget.spent > budget.limit;
  const color = CATEGORY_META[budget.category]?.color || "#1F7A5C";

  return (
    <div className="stub-edge rounded-lg border border-ink-600 bg-ink-800 p-5 pb-6">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-paper">{budget.category}</span>
        {over ? (
          <span className="rounded-full bg-coral/15 px-2 py-0.5 text-xs text-coral-light">
            Over budget
          </span>
        ) : (
          <span className="text-xs text-slate-light">{pct}%</span>
        )}
      </div>

      <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-ink-600">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${pct}%`,
            backgroundColor: over ? "#D1495B" : color,
          }}
        />
      </div>

      <div className="figure flex items-baseline justify-between text-xs text-slate-light">
        <span>{formatCurrency(budget.spent)} spent</span>
        <span>of {formatCurrency(budget.limit)}</span>
      </div>
    </div>
  );
}
