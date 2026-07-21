import React from "react";
import { formatDate, signedAmount, CATEGORY_META } from "../utils/format.js";
import { Trash2 } from "lucide-react";

export default function TransactionRow({ tx, onDelete }) {
  const color = CATEGORY_META[tx.category]?.color || "#5B6472";
  const isIncome = tx.type === "income";

  return (
    <div className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 border-b border-ink-600 px-2 py-3 last:border-none">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p className="truncate text-sm text-paper">{tx.description}</p>
        <p className="text-xs text-slate-light">
          {tx.category} · {formatDate(tx.date)}
        </p>
      </div>
      <span
        className={`figure text-sm font-medium ${
          isIncome ? "text-emerald-light" : "text-coral-light"
        }`}
      >
        {signedAmount(tx.amount, tx.type)}
      </span>
      <button
        onClick={() => onDelete(tx.id)}
        aria-label="Delete transaction"
        className="rounded p-1.5 text-slate-light hover:bg-ink-600 hover:text-coral-light"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
