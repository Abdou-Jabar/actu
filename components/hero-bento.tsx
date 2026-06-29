"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import type { Article } from "@/lib/news";
import { CoverArt } from "./cover-art";
import { CategoryBadge, Meta } from "./article-card";

const EASE = [0.22, 1, 0.36, 1] as const;

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const cell: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

export function HeroBento({
  lead,
  secondary,
}: {
  lead: Article;
  secondary: Article[];
}) {
  const [b, c] = secondary;

  return (
    <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-14">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        className="mb-7 flex items-end justify-between gap-4"
      >
        <div>
          <span className="kicker text-faint">Sunday · Top of the hour</span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            The <span className="gradient-text">front page</span>
          </h1>
        </div>
        <Link
          href="/#latest"
          className="hidden shrink-0 items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground sm:flex"
        >
          All stories
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </motion.div>

      {/* Bento grid */}
      <motion.div
        variants={grid}
        initial="hidden"
        animate="show"
        className="grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2"
      >
        {/* Lead — spans 2 cols + 2 rows */}
        <motion.div variants={cell} className="lg:col-span-2 lg:row-span-2">
          <FeatureCard article={lead} large />
        </motion.div>

        {/* Two stacked secondary cells */}
        {b && (
          <motion.div variants={cell}>
            <FeatureCard article={b} />
          </motion.div>
        )}
        {c && (
          <motion.div variants={cell}>
            <FeatureCard article={c} />
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

function FeatureCard({ article, large = false }: { article: Article; large?: boolean }) {
  return (
    <motion.div whileHover="hover" className="h-full">
      <Link
        href={`/article/${article.slug}`}
        className="group relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-card border border-border"
      >
        <motion.div
          variants={{ hover: { scale: 1.07 } }}
          transition={{ duration: 0.9, ease: EASE }}
          className="absolute inset-0"
        >
          <CoverArt
            category={article.category}
            seed={article.slug}
            large={large}
            className="h-full w-full"
          />
        </motion.div>

        {/* readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        <div className="relative z-10 flex flex-col gap-3 p-6 sm:p-7">
          <CategoryBadge category={article.category} className="self-start" />
          <h2
            className={`font-display font-bold leading-[1.08] tracking-tight text-balance ${
              large ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"
            }`}
          >
            {article.title}
          </h2>
          {large && (
            <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              {article.excerpt}
            </p>
          )}
          <div className="mt-1">
            <Meta article={article} />
          </div>
        </div>

        {/* corner arrow */}
        <div className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/30 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </Link>
    </motion.div>
  );
}
