import { BREAKING } from "@/lib/news";

export function NewsTicker() {
  // Duplicate the list so the marquee can loop seamlessly (-50% translate).
  const items = [...BREAKING, ...BREAKING];

  return (
    <div className="relative flex items-stretch overflow-hidden border-y border-border bg-surface">
      <div className="z-10 flex shrink-0 items-center gap-2 bg-accent px-4 text-accent-ink sm:px-5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-ink opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-ink" />
        </span>
        <span
          className="kicker font-semibold"
          style={{ color: "var(--accent-ink)" }}
        >
          Live
        </span>
      </div>

      <div className="marquee-pause relative flex flex-1 items-center overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap py-2.5">
          {items.map((headline, i) => (
            <span key={i} className="flex items-center text-sm text-muted">
              <span className="mx-4 text-faint">/</span>
              {headline}
            </span>
          ))}
        </div>
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-surface to-transparent" />
      </div>
    </div>
  );
}
