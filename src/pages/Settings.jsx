import React, { useState } from "react";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [status, setStatus] = useState("");

  async function handleProfileSave(e) {
    e.preventDefault();
    setStatus("");
    try {
      await api.put("/auth/profile", { name, email });
      setStatus("Profile updated.");
    } catch {
      setStatus("Couldn't update profile right now.");
    }
  }

  async function handlePasswordChange(e) {
    e.preventDefault();
    setStatus("");
    if (newPassword.length < 6) {
      setStatus("New password should be at least 6 characters.");
      return;
    }
    try {
      await api.put("/auth/password", { currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setStatus("Password changed.");
    } catch {
      setStatus("Couldn't change password — check your current password.");
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h2 className="font-display text-2xl text-paper">Settings</h2>
        <p className="text-sm text-slate-light">Manage your profile and account security.</p>
      </div>

      {status && (
        <div className="mb-5 rounded-md border border-ink-600 bg-ink-800 px-4 py-2.5 text-sm text-paper">
          {status}
        </div>
      )}

      <form
        onSubmit={handleProfileSave}
        className="mb-6 flex flex-col gap-4 rounded-lg border border-ink-600 bg-ink-800 p-6"
      >
        <h3 className="text-sm font-medium text-paper">Profile</h3>
        <div>
          <label className="mb-1 block text-xs text-slate-light">Full name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-emerald"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-light">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-emerald"
          />
        </div>
        <button
          type="submit"
          className="mt-1 self-start rounded-md bg-emerald px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-emerald-light"
        >
          Save profile
        </button>
      </form>

      <form
        onSubmit={handlePasswordChange}
        className="flex flex-col gap-4 rounded-lg border border-ink-600 bg-ink-800 p-6"
      >
        <h3 className="text-sm font-medium text-paper">Change password</h3>
        <div>
          <label className="mb-1 block text-xs text-slate-light">Current password</label>
          <div className="relative">
            <input
              type={showCurrentPassword ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 pr-10 text-sm text-paper focus:border-emerald"
            />
            <button
              type="button"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-light hover:text-paper"
              tabIndex={-1}
            >
              {showCurrentPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              )}
            </button>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-light">New password</label>
          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-md border border-ink-600 bg-ink px-3 py-2 pr-10 text-sm text-paper focus:border-emerald"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-light hover:text-paper"
              tabIndex={-1}
            >
              {showNewPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              )}
            </button>
          </div>
        </div>
        <button
          type="submit"
          className="mt-1 self-start rounded-md border border-ink-600 px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:border-emerald hover:text-emerald-light"
        >
          Update password
        </button>
      </form>
    </div>
  );
}
