import React, { useState } from "react";
import Modal from "./Modal.jsx";

const CATEGORIES = [
  "Food",
  "Transport",
  "Rent",
  "Utilities",
  "Shopping",
  "Health",
  "Entertainment",
  "Salary",
  "Freelance",
  "Other",
];

export default function AddTransactionModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    type: "expense",
    description: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
  });
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description.trim()) {
      setError("Add a short description.");
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      setError("Enter an amount greater than zero.");
      return;
    }
    onSubmit({ ...form, amount: Number(form.amount) });
  }

  return (
    <Modal title="Add transaction" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2">
          {["expense", "income"].map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => update("type", t)}
              className={`rounded-md border px-3 py-2 text-sm capitalize transition-colors ${
                form.type === t
                  ? t === "income"
                    ? "border-emerald bg-emerald/15 text-emerald-light"
                    : "border-coral bg-coral/15 text-coral-light"
                  : "border-ink-600 text-slate-light"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div>
          <label className="mb-1 block text-xs text-slate-light">Description</label>
          <input
            type="text"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="e.g. Grocery run"
            className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper placeholder:text-slate-light focus:border-emerald"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-slate-light">Amount</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={(e) => update("amount", e.target.value)}
              placeholder="0.00"
              className="figure w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper placeholder:text-slate-light focus:border-emerald"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-light">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-emerald"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs text-slate-light">Category</label>
          <select
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
            className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-emerald"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="text-xs text-coral-light">{error}</p>}

        <button
          type="submit"
          className="mt-1 rounded-md bg-emerald px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-emerald-light"
        >
          Save transaction
        </button>
      </form>
    </Modal>
  );
}
