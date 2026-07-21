import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import api from "../api/api.js";
import { formatCurrency, CATEGORY_META } from "../utils/format.js";

const FALLBACK_CATEGORY = [
  { name: "Food", value: 6400 },
  { name: "Transport", value: 2450 },
  { name: "Rent", value: 12000 },
  { name: "Utilities", value: 1180 },
  { name: "Entertainment", value: 1200 },
  { name: "Health", value: 340 },
];

const FALLBACK_MONTHLY = [
  { month: "Feb", income: 52000, expense: 31000 },
  { month: "Mar", income: 54000, expense: 33500 },
  { month: "Apr", income: 55000, expense: 29800 },
  { month: "May", income: 60000, expense: 35200 },
  { month: "Jun", income: 55000, expense: 37600 },
  { month: "Jul", income: 63000, expense: 23570 },
];

export default function Reports() {
  const [categoryData, setCategoryData] = useState(FALLBACK_CATEGORY);
  const [monthlyData, setMonthlyData] = useState(FALLBACK_MONTHLY);

  useEffect(() => {
    async function load() {
      try {
        const [catRes, monthRes] = await Promise.all([
          api.get("/reports/by-category"),
          api.get("/reports/monthly"),
        ]);
        if (catRes.data?.categories) setCategoryData(catRes.data.categories);
        if (monthRes.data?.months) setMonthlyData(monthRes.data.months);
      } catch {
        // keep fallback demo data
      }
    }
    load();
  }, []);

  const total = categoryData.reduce((sum, c) => sum + c.value, 0);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h2 className="font-display text-2xl text-paper">Reports</h2>
        <p className="text-sm text-slate-light">Where your money goes, month over month.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="rounded-lg border border-ink-600 bg-ink-800 p-5 lg:col-span-2">
          <h3 className="mb-4 text-sm font-medium text-paper">Spending by category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                >
                  {categoryData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={CATEGORY_META[entry.name]?.color || "#5B6472"}
                      stroke="#12161C"
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "#1A1F27",
                    border: "1px solid #2E3540",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(value, name) => [formatCurrency(value), name]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {categoryData.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-slate-light">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: CATEGORY_META[c.name]?.color || "#5B6472" }}
                  />
                  {c.name}
                </span>
                <span className="figure text-paper">
                  {total ? Math.round((c.value / total) * 100) : 0}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-ink-600 bg-ink-800 p-5 lg:col-span-3">
          <h3 className="mb-4 text-sm font-medium text-paper">Income vs. expenses</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="#2E3540" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#8A93A1" fontSize={12} tickLine={false} axisLine={false} />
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
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: "#8A93A1" }} />
                <Bar dataKey="income" name="Income" fill="#1F7A5C" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#D1495B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
