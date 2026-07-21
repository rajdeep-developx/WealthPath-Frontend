import React, { useEffect, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import api from "../api/api.js";
import TransactionRow from "../components/TransactionRow.jsx";
import AddTransactionModal from "../components/AddTransactionModal.jsx";

const FALLBACK = [
  { id: "t1", description: "Monthly salary", category: "Salary", type: "income", amount: 55000, date: "2026-07-01" },
  { id: "t2", description: "Hostel mess fee", category: "Food", type: "expense", amount: 3200, date: "2026-07-02" },
  { id: "t3", description: "Auto to campus", category: "Transport", type: "expense", amount: 450, date: "2026-07-03" },
  { id: "t4", description: "Freelance UI project", category: "Freelance", type: "income", amount: 8000, date: "2026-07-03" },
  { id: "t5", description: "Electricity bill", category: "Utilities", type: "expense", amount: 1180, date: "2026-07-04" },
  { id: "t6", description: "Movie night", category: "Entertainment", type: "expense", amount: 600, date: "2026-07-04" },
  { id: "t7", description: "Pharmacy", category: "Health", type: "expense", amount: 340, date: "2026-07-05" },
];

const FILTERS = ["All", "Income", "Expense"];

export default function Transactions() {
  const [transactions, setTransactions] = useState(FALLBACK);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/transactions");
        if (res.data?.transactions) setTransactions(res.data.transactions);
      } catch {
        // keep fallback demo data
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesFilter =
        filter === "All" ? true : tx.type === filter.toLowerCase();
      const matchesQuery =
        !query ||
        tx.description.toLowerCase().includes(query.toLowerCase()) ||
        tx.category.toLowerCase().includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [transactions, filter, query]);

  const paged = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  async function handleAdd(payload) {
    const optimistic = { ...payload, id: `local-${Date.now()}` };
    setTransactions((prev) => [optimistic, ...prev]);
    setModalOpen(false);
    setPage(1);
    try {
      await api.post("/transactions", payload);
    } catch {
      // optimistic entry remains locally
    }
  }

  function handleDelete(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    api.delete(`/transactions/${id}`).catch(() => {});
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-paper">Transactions</h2>
          <p className="text-sm text-slate-light">Every entry in your ledger, searchable.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-md bg-emerald px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-emerald-light"
        >
          <Plus size={16} />
          Add transaction
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-md border border-ink-600 bg-ink-800 p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f);
                setPage(1);
              }}
              className={`rounded px-3 py-1.5 text-xs transition-colors ${
                filter === f
                  ? "bg-emerald/15 text-emerald-light"
                  : "text-slate-light hover:text-paper"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-[180px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-light" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search description or category…"
            className="w-full rounded-md border border-ink-600 bg-ink-800 py-2 pl-9 pr-3 text-sm text-paper placeholder:text-slate-light focus:border-emerald"
          />
        </div>
      </div>

      <div className="rounded-lg border border-ink-600 bg-ink-800 p-5">
        {paged.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-light">
            Nothing matches yet — try a different search or add a transaction.
          </p>
        ) : (
          <div className="flex flex-col">
            {paged.map((tx) => (
              <TransactionRow key={tx.id} tx={tx} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`h-8 w-8 rounded-md text-xs ${
                page === n
                  ? "bg-emerald/15 text-emerald-light"
                  : "text-slate-light hover:bg-ink-600"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {modalOpen && (
        <AddTransactionModal onClose={() => setModalOpen(false)} onSubmit={handleAdd} />
      )}
    </div>
  );
}
