import Link from "next/link";
import { CATEGORIES } from "@/lib/news";

const COLUMNS = [
  {
    title: "Company",
    links: ["About", "Newsroom", "Careers", "Ethics policy", "Contact"],
  },
  {
    title: "Products",
    links: ["The Brief", "Podcasts", "Mobile app", "Print archive", "API"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Cookie settings", "Accessibility"],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          {/* Brand block */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-8 w-8 place-items-center rounded-lg bg-accent"
                style={{ color: "var(--accent-ink)" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                MERIDIAN
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Independent journalism for a faster world. The signal in the noise,
              since 2026.
            </p>
            <div className="mt-5 flex gap-2">
              {["X", "in", "IG", "RSS"].map((s) => (
                <Link
                  key={s}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-border text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* Sections */}
          <div>
            <h4 className="kicker text-faint">Sections</h4>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/#${c.id}`}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="kicker text-faint">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-faint sm:flex-row">
          <p>© 2026 Meridian Media. A frontend design demo. No real news here.</p>
          <p className="font-mono">Built with Next.js · Tailwind · Motion</p>
        </div>
      </div>
    </footer>
  );
}
