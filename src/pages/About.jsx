import React from "react";
import { BookOpen, Code2, ShieldCheck, Sparkles } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar.jsx";
import PublicFooter from "../components/PublicFooter.jsx";

const STACK = [
  "React",
  "Tailwind CSS",
  "Vite",
  "Node.js",
  "Express",
  "MongoDB",
  "JWT Auth",
  "Recharts",
];

const VALUES = [
  {
    icon: Sparkles,
    title: "Simple by design",
    desc: "Organize your finances in one place with easy expense tracking, income management, and detailed spending reports designed to help you stay in control.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy first",
    desc: "We prioritize your privacy by securing your account with trusted authentication methods and protecting your financial records at every step.",
  },
  {
    icon: Code2,
    title: "Built in the open",
    desc: "WealthPath is built using modern web technologies to deliver a fast, responsive, and reliable experience across desktop and mobile devices.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[var(--bg)] bg-grain text-[var(--text)] transition-colors duration-300">
      <PublicNavbar />

      <section className="mx-auto max-w-3xl px-6 py-20 text-center lg:px-10">
        <span className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-emerald/15">
          <BookOpen size={26} className="text-emerald-light" strokeWidth={1.75} />
        </span>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
          Why WealthPath
        </p>
        <h1 className="mb-5 font-display text-4xl font-normal tracking-tight lg:text-5xl">
          Money tracking, without the spreadsheet.
        </h1>
        <p className="text-base leading-relaxed text-[var(--muted)]">
          WealthPath started as a personal project (Aug – Nov 2025) to solve a
          simple problem: keeping track of daily expenses shouldn't require a
          messy spreadsheet or five different apps. It brings expense
          tracking, budgeting, and savings insight into one clean dashboard —
          built from the ground up with a full-stack architecture and secure
          authentication.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20 lg:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center"
            >
              <div className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-lg bg-emerald/15">
                <Icon size={20} className="text-emerald-light" strokeWidth={1.75} />
              </div>
              <h3 className="mb-2 font-display text-base font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24 lg:px-10">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="mb-6 font-display text-xl font-semibold">
            Built with
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-medium text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
