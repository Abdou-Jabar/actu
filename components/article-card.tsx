"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Article } from "@/lib/news";
import { getCategory } from "@/lib/news";
import { CoverArt } from "./cover-art";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CategoryBadge({
  category,
  className = "",
}: {
  category: Article["category"];
  className?: string;
}) {
  const cat = getCategory(category);
  return (
    <span
      className={`kicker inline-flex items-center gap-1.5 rounded-full border border-border bg-black/30 px-2.5 py-1 backdrop-blur-sm ${className}`}
      style={{ color: cat.tint }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: cat.tint }}
      />
      {cat.label}
    </span>
  );
}

export function Meta({ article }: { article: Article }) {
  return (
    <div className="flex items-center gap-2 text-xs text-faint">
      <span className="text-muted">{article.author}</span>
      <span>·</span>
      <span>{article.publishedAt}</span>
      <span>·</span>
      <span>{article.readTime} min read</span>
    </div>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <motion.article
      whileHover="hover"
      className="group h-full"
    >
      <Link
        href={`/article/${article.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors duration-500 hover:border-border-strong"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <motion.div
            variants={{ hover: { scale: 1.06 } }}
            transition={{ duration: 0.7, ease: EASE }}
            className="h-full w-full"
          >
            <CoverArt category={article.category} seed={article.slug} className="h-full w-full" />
          </motion.div>
          <div className="absolute left-3 top-3">
            <CategoryBadge category={article.category} />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
            {article.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted">
            {article.excerpt}
          </p>
          <div className="mt-auto pt-2">
            <Meta article={article} />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
