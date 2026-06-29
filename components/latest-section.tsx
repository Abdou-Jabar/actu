"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Article } from "@/lib/news";
import { getCategory } from "@/lib/news";
import { ArticleCard } from "./article-card";
import { Reveal, Stagger, StaggerItem } from "./motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function LatestSection({
  latest,
  trending,
}: {
  latest: Article[];
  trending: Article[];
}) {
  return (
    <section id="latest" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
        {/* Main grid */}
        <div>
          <Reveal className="mb-7 flex items-end justify-between">
            <div>
              <span className="kicker text-faint">Fresh off the wire</span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                Latest stories
              </h2>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {latest.map((a) => (
              <StaggerItem key={a.slug} className="h-full">
                <ArticleCard article={a} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Trending sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <div className="overflow-hidden rounded-card border border-border glass">
              <div className="flex items-center gap-2 border-b border-border px-5 py-4">
                <span className="text-accent">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M3 17l6-6 4 4 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M14 8h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  Trending now
                </h3>
              </div>

              <ol className="divide-y divide-border">
                {trending.map((a, i) => {
                  const cat = getCategory(a.category);
                  return (
                    <motion.li
                      key={a.slug}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
                    >
                      <Link
                        href={`/article/${a.slug}`}
                        className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
                      >
                        <span
                          className="font-display text-2xl font-bold leading-none"
                          style={{ color: cat.tint }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex flex-col gap-1">
                          <span className="kicker" style={{ color: cat.tint }}>
                            {cat.label}
                          </span>
                          <span className="text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-accent">
                            {a.title}
                          </span>
                          <span className="text-xs text-faint">
                            {a.readTime} min read
                          </span>
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}
