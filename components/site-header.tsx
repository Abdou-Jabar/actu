"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { CATEGORIES } from "@/lib/news";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="sticky top-0 z-50"
    >
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-border bg-background/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-2.5">
            <motion.span
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="grid h-8 w-8 place-items-center rounded-lg bg-accent"
              style={{ color: "var(--accent-ink)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2v20M2 12h20"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </motion.span>
            <span className="font-display text-xl font-bold tracking-tight">
              MERIDIAN
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/#${c.id}`}
                className="group relative rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                <span className="relative z-10">{c.label}</span>
                <span className="absolute inset-0 scale-90 rounded-full bg-surface-2 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              className="hidden h-10 w-10 place-items-center rounded-full border border-border text-muted transition-colors hover:border-border hover:text-foreground sm:grid"
              aria-label="Search"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <Link
              href="/#newsletter"
              className="hidden rounded-full bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.03] active:scale-95 sm:block"
            >
              Subscribe
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground lg:hidden"
              aria-label="Menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d={open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-5 py-5 sm:px-8">
              {CATEGORIES.map((c) => (
                <Link
                  key={c.id}
                  href={`/#${c.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-border px-4 py-3 text-sm font-medium transition-colors hover:bg-surface-2"
                >
                  {c.label}
                </Link>
              ))}
              <Link
                href="/#newsletter"
                onClick={() => setOpen(false)}
                className="col-span-2 rounded-xl bg-accent px-4 py-3 text-center text-sm font-semibold"
                style={{ color: "var(--accent-ink)" }}
              >
                Subscribe
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
