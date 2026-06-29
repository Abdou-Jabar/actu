import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ARTICLES,
  getArticle,
  getByCategory,
} from "@/lib/news";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { ArticleView } from "@/components/article-view";
import { SiteFooter } from "@/components/site-footer";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Story not found — Meridian" };

  return {
    title: `${article.title} — Meridian`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  // Related: same category first, then top up with other recent stories.
  const sameCategory = getByCategory(article.category).filter(
    (a) => a.slug !== article.slug,
  );
  const others = ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category !== article.category,
  );
  const related = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main className="flex-1">
        <ArticleView article={article} related={related} />
      </main>
      <SiteFooter />
    </>
  );
}
