"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Article, Category } from "@/lib/news";
import { ArticleCard } from "./article-card";
import { Reveal, Stagger, StaggerItem } from "./motion";

export function CategoryRows({
  rows,
}: {
  rows: { category: Category; articles: Article[] }[];
}) {
  return (
    <div className="space-y-20 sm:space-y-28">
      {rows.map(({ category, articles }) => (
        <section
          key={category.id}
          id={category.id}
          className="mx-auto max-w-7xl scroll-mt-24 px-5 sm:px-8"
        >
          <Reveal>
            <div className="mb-7 flex items-end justify-between gap-4">
              <div className="flex items-center gap-4">
                <span
                  className="h-10 w-1.5 rounded-full"
                  style={{ background: category.tint }}
                />
                <div>
                  <span className="kicker" style={{ color: category.tint }}>
                    Section
                  </span>
                  <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    {category.label}
                  </h2>
                </div>
              </div>
              <Link
                href={`#${category.id}`}
                className="group hidden shrink-0 items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground sm:flex"
              >
                More
                <motion.span
                  className="inline-block"
                  initial={{ x: 0 }}
                  whileHover={{ x: 3 }}
                >
                  →
                </motion.span>
              </Link>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <StaggerItem key={a.slug} className="h-full">
                <ArticleCard article={a} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      ))}
    </div>
  );
}
