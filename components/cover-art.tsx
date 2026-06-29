import type { CategoryId } from "@/lib/news";
import { getCategory } from "@/lib/news";

/**
 * Self-contained gradient "cover image" for an article.
 * Deterministic decorative shapes derived from the slug so each
 * article looks distinct without relying on remote images.
 */
export function CoverArt({
  category,
  seed,
  className = "",
  large = false,
}: {
  category: CategoryId;
  seed: string;
  className?: string;
  large?: boolean;
}) {
  const cat = getCategory(category);
  const h = hash(seed);
  const a = h % 100;
  const b = (h >> 3) % 100;
  const rot = (h % 8) * 45;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: cat.gradient }}
      aria-hidden
    >
      {/* large soft orb */}
      <div
        className="absolute rounded-full blur-2xl opacity-40 mix-blend-screen"
        style={{
          width: large ? "55%" : "70%",
          aspectRatio: "1",
          left: `${a}%`,
          top: `${b - 20}%`,
          background: cat.tint,
        }}
      />
      {/* concentric ring motif */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.18]"
        style={{ transform: `rotate(${rot}deg)` }}
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`g-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[70, 52, 34, 16].map((r, i) => (
          <circle
            key={r}
            cx={40 + (a % 40)}
            cy={150 - (b % 40)}
            r={r}
            fill="none"
            stroke={`url(#g-${seed})`}
            strokeWidth={i === 0 ? 1.5 : 1}
          />
        ))}
      </svg>
      {/* diagonal sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-white/10" />
      {/* grain-friendly vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_120%,rgba(0,0,0,0.5),transparent_55%)]" />
    </div>
  );
}

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}
