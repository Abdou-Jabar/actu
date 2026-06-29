import {
  ARTICLES,
  CATEGORIES,
  getByCategory,
  getFeatured,
  getTrending,
} from "@/lib/news";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { NewsTicker } from "@/components/news-ticker";
import { HeroBento } from "@/components/hero-bento";
import { LatestSection } from "@/components/latest-section";
import { CategoryRows } from "@/components/category-rows";
import { Newsletter } from "@/components/newsletter";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  const featured = getFeatured();
  const [lead, ...secondary] = featured;

  const latest = ARTICLES.slice(0, 6);
  const trending = getTrending(5);

  const rows = CATEGORIES.map((category) => ({
    category,
    articles: getByCategory(category.id).slice(0, 3),
  })).filter((row) => row.articles.length > 0);

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <NewsTicker />

      <main className="flex-1 pb-8">
        <HeroBento lead={lead} secondary={secondary.slice(0, 2)} />
        <LatestSection latest={latest} trending={trending} />
        <CategoryRows rows={rows} />
        <Newsletter />
      </main>

      <SiteFooter />
    </>
  );
}
