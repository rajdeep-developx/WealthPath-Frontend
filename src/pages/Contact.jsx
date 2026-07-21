import React, { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar.jsx";
import PublicFooter from "../components/PublicFooter.jsx";

const CONTACT_LINKS = [
  { icon: Mail, label: "Email", value: "hello@wealthpath.app", href: "mailto:hello@wealthpath.app" },
  { icon: Github, label: "GitHub", value: "github.com/yourhandle", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/yourhandle", href: "https://linkedin.com" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // No backend endpoint yet — falls back to opening the user's mail client.
    const subject = encodeURIComponent(`Message from ${form.name || "WealthPath visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.email}`);
    window.location.href = `mailto:hello@wealthpath.app?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] bg-grain text-[var(--text)] transition-colors duration-300">
      <PublicNavbar />

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
            Get in touch
          </p>
          <h1 className="mb-4 font-display text-4xl font-normal tracking-tight lg:text-5xl">
            Questions, feedback, or a job offer?
          </h1>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-[var(--muted)]">
            Reach out directly, or send a message below — either way, I read
            every one.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-2">
            {CONTACT_LINKS.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald/15">
                  <Icon size={18} className="text-emerald-light" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[var(--muted)]">{label}</p>
                  <p className="truncate text-sm font-medium">{value}</p>
                </div>
              </a>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-3"
          >
            <div>
              <label className="mb-1 block text-xs text-[var(--muted)]">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-emerald"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[var(--muted)]">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@example.com"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-emerald"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[var(--muted)]">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What's on your mind?"
                className="w-full resize-none rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-emerald"
              />
            </div>

            {sent && (
              <p className="text-xs text-emerald-light">
                Your mail app should be opening now — thanks for reaching out!
              </p>
            )}

            <button
              type="submit"
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-emerald px-6 py-3 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 hover:bg-emerald-light"
            >
              <Send size={15} />
              Send message
            </button>
          </form>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
