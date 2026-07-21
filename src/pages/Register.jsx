import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/app");
    } catch (err) {
      setError(err?.response?.data?.message || "Couldn't create your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ink bg-grain px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-2">
          <BookOpen size={28} className="text-emerald-light" strokeWidth={1.5} />
          <h1 className="font-display text-2xl text-paper">WealthPath</h1>
          <p className="text-sm text-slate-light">Start your ledger</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-lg border border-ink-600 bg-ink-800 p-6"
        >
          <div>
            <label className="mb-1 block text-xs text-slate-light">Full name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-emerald"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-light">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-emerald"
            />
          </div>
          <div>
  <label className="mb-1 block text-xs text-slate-light">Password</label>
  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      required
      value={form.password}
      onChange={(e) => setForm({ ...form, password: e.target.value })}
      className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 pr-10 text-sm text-paper focus:border-emerald"
    />
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-light hover:text-paper"
      tabIndex={-1}
    >
      {showPassword ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      )}
    </button>
  </div>
</div>

          {error && <p className="text-xs text-coral-light">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 rounded-md bg-emerald px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-emerald-light disabled:opacity-60"
          >
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-light">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-light hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
