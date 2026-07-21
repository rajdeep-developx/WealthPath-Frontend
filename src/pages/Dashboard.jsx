import React, { useEffect, useMemo, useState } from "react";
import { Wallet, TrendingUp, TrendingDown, PiggyBank, Plus, AlertTriangle } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import api from "../api/api.js";
import StatCard from "../components/StatCard.jsx";
import TransactionRow from "../components/TransactionRow.jsx";
import BudgetProgress from "../components/BudgetProgress.jsx";
import AddTransactionModal from "../components/AddTransactionModal.jsx";
import { formatCurrency } from "../utils/format.js";

const FALLBACK_TRENDS = [
  { day: "Mon", balance: 42000 },
  { day: "Tue", balance: 41200 },
  { day: "Wed", balance: 43800 },
  { day: "Thu", balance: 43100 },
  { day: "Fri", balance: 45600 },
  { day: "Sat", balance: 44300 },
  { day: "Sun", balance: 46850 },
];

const FALLBACK_TRANSACTIONS = [
  { id: "t1", description: "Monthly salary", category: "Salary", type: "income", amount: 55000, date: "2026-07-01" },
  { id: "t2", description: "Hostel mess fee", category: "Food", type: "expense", amount: 3200, date: "2026-07-02" },
  { id: "t3", description: "Auto to campus", category: "Transport", type: "expense", amount: 450, date: "2026-07-03" },
  { id: "t4", description: "Freelance UI project", category: "Freelance", type: "income", amount: 8000, date: "2026-07-03" },
  { id: "t5", description: "Electricity bill", category: "Utilities", type: "expense", amount: 1180, date: "2026-07-04" },
];

const FALLBACK_BUDGETS = [
  { category: "Food", spent: 6400, limit: 8000 },
  { category: "Transport", spent: 2450, limit: 2000 },
  { category: "Entertainment", spent: 1200, limit: 3000 },
];

export default function Dashboard() {
  const [transactions, setTransactions] = useState(FALLBACK_TRANSACTIONS);
  const [budgets, setBudgets] = useState(FALLBACK_BUDGETS);
  const [trend, setTrend] = useState(FALLBACK_TRENDS);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [txRes, budgetRes, trendRes] = await Promise.all([
          api.get("/transactions?limit=5"),
          api.get("/budgets"),
          api.get("/reports/trend?range=7d"),
        ]);
        if (txRes.data?.transactions) setTransactions(txRes.data.transactions);
        if (budgetRes.data?.budgets) setBudgets(budgetRes.data.budgets);
        if (trendRes.data?.trend) setTrend(trendRes.data.trend);
      } catch {
        // API not reachable yet — keep fallback demo data so the UI stays usable.
      }
    }
    load();
  }, []);

  const { income, expense, balance } = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const overBudget = budgets.filter((b) => b.spent > b.limit);

  async function handleAddTransaction(payload) {
    const optimistic = { ...payload, id: `local-${Date.now()}` };
    setTransactions((prev) => [optimistic, ...prev]);
    setModalOpen(false);
    try {
      await api.post("/transactions", payload);
    } catch {
      // Keep optimistic entry; backend sync can be retried from Transactions page.
    }
  }

  function handleDelete(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    api.delete(`/transactions/${id}`).catch(() => {});
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-paper">Your ledger, this week</h2>
          <p className="text-sm text-slate-light">A running total of everything in and out.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-md bg-emerald px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-emerald-light"
        >
          <Plus size={16} />
          Add transaction
        </button>
      </div>

      {overBudget.length > 0 && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-coral/30 bg-coral/10 px-4 py-3">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-coral-light" />
          <p className="text-sm text-coral-light">
            You've gone over budget in {overBudget.map((b) => b.category).join(", ")}. Take a
            look at the Budgets page to rebalance.
          </p>
        </div>
      )}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Balance" amount={balance} accent="paper" icon={Wallet} />
        <StatCard label="Income" amount={income} accent="emerald" icon={TrendingUp} hint="Last 7 days" />
        <StatCard label="Expenses" amount={expense} accent="coral" icon={TrendingDown} hint="Last 7 days" />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-ink-600 bg-ink-800 p-5 lg:col-span-2">
          <h3 className="mb-4 text-sm font-medium text-paper">Balance trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E9873" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#2E9873" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#2E3540" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="#8A93A1" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#8A93A1"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: "#1A1F27",
                    border: "1px solid #2E3540",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "#F7F5F0" }}
                  formatter={(value) => [formatCurrency(value), "Balance"]}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#2E9873"
                  strokeWidth={2}
                  fill="url(#balanceFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-ink-600 bg-ink-800 p-5">
          <div className="mb-3 flex items-center gap-2">
            <PiggyBank size={16} className="text-emerald-light" />
            <h3 className="text-sm font-medium text-paper">Budgets</h3>
          </div>
          <div className="flex flex-col gap-3">
            {budgets.slice(0, 3).map((b) => (
              <BudgetProgress key={b.category} budget={b} />
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-ink-600 bg-ink-800 p-5">
        <h3 className="mb-2 text-sm font-medium text-paper">Recent transactions</h3>
        <div className="flex flex-col">
          {transactions.slice(0, 6).map((tx) => (
            <TransactionRow key={tx.id} tx={tx} onDelete={handleDelete} />
          ))}
        </div>
      </div>

      {modalOpen && (
        <AddTransactionModal onClose={() => setModalOpen(false)} onSubmit={handleAddTransaction} />
      )}
    </div>
  );
}
