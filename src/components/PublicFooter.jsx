import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Github, Linkedin, Mail } from "lucide-react";

export default function PublicFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center lg:flex-row lg:justify-between lg:px-10 lg:text-left">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald">
            <BookOpen size={14} className="text-ink" strokeWidth={2} />
          </span>
          <span className="font-display text-base font-semibold">WealthPath</span>
        </div>

        <p className="text-xs text-[var(--muted)]">
          A personal project built to make everyday budgeting simple.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[var(--muted)] transition-colors hover:text-emerald-light"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] transition-colors hover:text-emerald-light"
          >
            <Linkedin size={18} />
          </a>
          <Link
            to="/contact"
            aria-label="Contact"
            className="text-[var(--muted)] transition-colors hover:text-emerald-light"
          >
            <Mail size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
