import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import api from "../api/api.js";
import BudgetProgress from "../components/BudgetProgress.jsx";
import Modal from "../components/Modal.jsx";

const CATEGORIES = ["Food", "Transport", "Rent", "Utilities", "Shopping", "Health", "Entertainment", "Other"];

const FALLBACK = [
  { category: "Food", spent: 6400, limit: 8000 },
  { category: "Transport", spent: 2450, limit: 2000 },
  { category: "Rent", spent: 12000, limit: 12000 },
  { category: "Entertainment", spent: 1200, limit: 3000 },
];

export default function Budgets() {
  const [budgets, setBudgets] = useState(FALLBACK);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ category: "Food", limit: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/budgets");
        if (res.data?.budgets) setBudgets(res.data.budgets);
      } catch {
        // keep fallback demo data
      }
    }
    load();
  }, []);

  const totalLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.limit || Number(form.limit) <= 0) {
      setError("Set a limit greater than zero.");
      return;
    }
    setBudgets((prev) => {
      const exists = prev.find((b) => b.category === form.category);
      if (exists) {
        return prev.map((b) =>
          b.category === form.category ? { ...b, limit: Number(form.limit) } : b
        );
      }
      return [...prev, { category: form.category, spent: 0, limit: Number(form.limit) }];
    });
    api.post("/budgets", { category: form.category, limit: Number(form.limit) }).catch(() => {});
    setModalOpen(false);
    setForm({ category: "Food", limit: "" });
    setError("");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-paper">Budgets</h2>
          <p className="text-sm text-slate-light">
            {formatSummary(totalSpent, totalLimit)}
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-md bg-emerald px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-emerald-light"
        >
          <Plus size={16} />
          Set budget
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {budgets.map((b) => (
          <BudgetProgress key={b.category} budget={b} />
        ))}
      </div>

      {modalOpen && (
        <Modal title="Set category budget" onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="mb-1 block text-xs text-slate-light">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-emerald"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-light">Monthly limit</label>
              <input
                type="number"
                min="0"
                value={form.limit}
                onChange={(e) => setForm({ ...form, limit: e.target.value })}
                placeholder="0.00"
                className="figure w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper placeholder:text-slate-light focus:border-emerald"
              />
            </div>
            {error && <p className="text-xs text-coral-light">{error}</p>}
            <button
              type="submit"
              className="mt-1 rounded-md bg-emerald px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-emerald-light"
            >
              Save budget
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function formatSummary(spent, limit) {
  if (!limit) return "No budgets set yet.";
  const pct = Math.round((spent / limit) * 100);
  return `You've used ${pct}% of your combined monthly limit.`;
}
