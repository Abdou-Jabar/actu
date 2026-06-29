"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Article } from "@/lib/news";
import { getCategory } from "@/lib/news";
import { CoverArt } from "./cover-art";
import { CategoryBadge, ArticleCard } from "./article-card";
import { Reveal, Stagger, StaggerItem } from "./motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ArticleView({
  article,
  related,
}: {
  article: Article;
  related: Article[];
}) {
  const cat = getCategory(article.category);

  return (
    <article className="pb-10">
      {/* Hero */}
      <header className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE }}
          className="absolute inset-0"
        >
          <CoverArt
            category={article.category}
            seed={article.slug}
            large
            className="h-full w-full"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />

        <div className="relative z-10 mx-auto flex min-h-[62vh] max-w-3xl flex-col justify-end px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to front page
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            <CategoryBadge category={article.category} className="mb-5" />
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl">
              {article.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {article.excerpt}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.25 }}
            className="mt-7 flex flex-wrap items-center gap-4 border-t border-border pt-6"
          >
            <div
              className="grid h-11 w-11 place-items-center rounded-full font-display text-sm font-bold"
              style={{ background: cat.gradient, color: "#fff" }}
            >
              {initials(article.author)}
            </div>
            <div>
              <p className="text-sm font-semibold">{article.author}</p>
              <p className="text-xs text-faint">{article.authorRole}</p>
            </div>
            <span className="ml-auto text-xs text-faint">
              {article.publishedAt} · {article.readTime} min read
            </span>
          </motion.div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Stagger className="space-y-6">
          {article.body.map((para, i) => (
            <StaggerItem key={i}>
              <p
                className={
                  i === 0
                    ? "text-lg leading-relaxed text-foreground first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-accent"
                    : "text-lg leading-relaxed text-muted"
                }
              >
                {para}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Pull quote */}
        <Reveal className="my-12">
          <blockquote className="border-l-2 pl-6" style={{ borderColor: cat.tint }}>
            <p className="font-display text-2xl font-medium leading-snug text-balance sm:text-3xl">
              &ldquo;The story isn&apos;t in the noise. It&apos;s in what the noise is
              trying to drown out.&rdquo;
            </p>
            <cite className="mt-3 block text-sm not-italic text-faint">
              — {article.author}, {article.authorRole}
            </cite>
          </blockquote>
        </Reveal>

        <Reveal className="my-10 flex flex-wrap items-center gap-3">
          <span className="kicker text-faint">Share</span>
          {["X", "LinkedIn", "Copy link"].map((s) => (
            <button
              key={s}
              className="rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </Reveal>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="mb-7 font-display text-2xl font-bold tracking-tight">
              Keep reading
            </h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <StaggerItem key={a.slug} className="h-full">
                <ArticleCard article={a} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
    </article>
  );
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
