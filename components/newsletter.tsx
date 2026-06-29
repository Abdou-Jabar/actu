"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  }

  return (
    <section id="newsletter" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative overflow-hidden rounded-[28px] border border-border bg-surface px-6 py-12 sm:px-14 sm:py-16"
      >
        {/* animated glow blobs */}
        <motion.div
          aria-hidden
          className="absolute -left-20 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "var(--accent-3)", opacity: 0.25 }}
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full blur-3xl"
          style={{ background: "var(--accent)", opacity: 0.18 }}
          animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <span className="kicker text-accent">The Meridian Brief</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            One email. Every morning. <br className="hidden sm:block" />
            <span className="gradient-text">Zero noise.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            The five stories that actually matter, distilled and delivered before
            your first coffee. Join 240,000 early readers.
          </p>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-black/30 px-5 py-3 text-sm font-medium text-accent"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  You&apos;re in. Check your inbox to confirm.
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="h-12 flex-1 rounded-full border border-border bg-black/40 px-5 text-sm text-foreground outline-none transition-colors placeholder:text-faint focus:border-border-strong"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="h-12 rounded-full bg-accent px-6 text-sm font-semibold"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    Subscribe
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
            <p className="mt-4 text-xs text-faint">
              No spam. Unsubscribe anytime. This is a design demo.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
