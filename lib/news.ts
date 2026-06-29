export type CategoryId =
  | "world"
  | "tech"
  | "business"
  | "science"
  | "culture"
  | "sports";

export interface Category {
  id: CategoryId;
  label: string;
  /** CSS gradient used for cover art and accents. */
  gradient: string;
  /** Solid accent for badges/text. */
  tint: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: CategoryId;
  author: string;
  authorRole: string;
  readTime: number; // minutes
  publishedAt: string; // ISO-ish display string
  featured?: boolean;
  /** Body split into paragraphs for the detail page. */
  body: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: "world",
    label: "World",
    gradient:
      "linear-gradient(135deg, #1b2a4a 0%, #2d4a7c 45%, #6a8bff 100%)",
    tint: "#8aa2ff",
  },
  {
    id: "tech",
    label: "Tech",
    gradient:
      "linear-gradient(135deg, #0e2b22 0%, #1f5d3f 45%, #d8ff3e 130%)",
    tint: "#d8ff3e",
  },
  {
    id: "business",
    label: "Business",
    gradient:
      "linear-gradient(135deg, #2a1505 0%, #6b3a12 50%, #ff9b3d 120%)",
    tint: "#ffb061",
  },
  {
    id: "science",
    label: "Science",
    gradient:
      "linear-gradient(135deg, #25103f 0%, #4a2378 50%, #b06aff 120%)",
    tint: "#c79bff",
  },
  {
    id: "culture",
    label: "Culture",
    gradient:
      "linear-gradient(135deg, #3a0f24 0%, #7c2244 50%, #ff5c8a 120%)",
    tint: "#ff7fa6",
  },
  {
    id: "sports",
    label: "Sports",
    gradient:
      "linear-gradient(135deg, #04221f 0%, #0c5249 50%, #2fe0c4 120%)",
    tint: "#4fe9d0",
  },
];

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

const LOREM = [
  "The story unfolded over a matter of hours, but its roots stretch back years. Reporters on the ground describe a scene that few anticipated and even fewer were prepared to document in real time.",
  "Analysts caution against drawing conclusions too quickly. The data, while striking, sits inside a longer arc of shifts that have been quietly reshaping the landscape for the better part of a decade.",
  "What comes next is less certain. Several stakeholders have signaled openness to a new approach, though the details remain under negotiation and the timeline is anything but fixed.",
  "For the people closest to the events, the implications are immediate and personal. Their accounts add a texture that the headline figures alone can never quite capture.",
  "We will continue to update this story as it develops. Sources have been granted anonymity where speaking publicly could carry professional or personal risk.",
];

function body(seed: string): string[] {
  return [`${seed} ${LOREM[0]}`, LOREM[1], LOREM[2], LOREM[3], LOREM[4]];
}

export const ARTICLES: Article[] = [
  {
    slug: "the-quiet-rewiring-of-the-global-grid",
    title: "The quiet rewiring of the global power grid",
    excerpt:
      "A new generation of distributed networks is changing how electricity moves across continents — and who controls it.",
    category: "world",
    author: "Lena Maro",
    authorRole: "Senior Correspondent",
    readTime: 8,
    publishedAt: "2h ago",
    featured: true,
    body: body("Across three continents, engineers are rethinking the century-old assumptions behind the grid."),
  },
  {
    slug: "the-model-that-learned-to-forget",
    title: "The model that learned to forget — on purpose",
    excerpt:
      "Researchers built an AI that deliberately discards data. The results are reshaping the privacy debate.",
    category: "tech",
    author: "Idris Vohra",
    authorRole: "Tech Editor",
    readTime: 6,
    publishedAt: "4h ago",
    featured: true,
    body: body("Forgetting, it turns out, is a feature — not a flaw."),
  },
  {
    slug: "markets-shrug-off-the-week-that-rattled-everyone",
    title: "Markets shrug off the week that rattled everyone else",
    excerpt:
      "While headlines screamed volatility, the smart money was busy doing something far more boring.",
    category: "business",
    author: "Priya Nandakumar",
    authorRole: "Markets",
    readTime: 5,
    publishedAt: "6h ago",
    body: body("The disconnect between sentiment and price has rarely been this wide."),
  },
  {
    slug: "a-telescope-sees-the-first-light-again",
    title: "A telescope catches the universe's first light — again",
    excerpt:
      "The faintest signal ever recorded may rewrite the timeline of how the cosmos switched on.",
    category: "science",
    author: "Dr. Owen Hale",
    authorRole: "Science",
    readTime: 7,
    publishedAt: "8h ago",
    featured: true,
    body: body("It took eleven years of observation to capture a flicker that lasted a fraction of a second."),
  },
  {
    slug: "the-return-of-the-slow-album",
    title: "The return of the slow album in a skip-button world",
    excerpt:
      "A wave of artists is betting that listeners still want to sit with a record from start to finish.",
    category: "culture",
    author: "Mara Quinn",
    authorRole: "Culture",
    readTime: 5,
    publishedAt: "10h ago",
    body: body("Against every algorithmic incentive, the long-form record is quietly thriving."),
  },
  {
    slug: "the-underdog-final-no-one-predicted",
    title: "The underdog final no one predicted — and everyone needed",
    excerpt:
      "Two teams written off in autumn met under the lights for a night that will be replayed for years.",
    category: "sports",
    author: "Theo Banks",
    authorRole: "Sports",
    readTime: 4,
    publishedAt: "11h ago",
    body: body("Ninety minutes that compressed an entire improbable season into a single breathless act."),
  },
  {
    slug: "the-city-that-banned-the-car-for-a-day",
    title: "The city that banned the car for a day and never looked back",
    excerpt:
      "What started as a one-off experiment is becoming a blueprint for urban life after the engine.",
    category: "world",
    author: "Sofia Reyes",
    authorRole: "Urban Affairs",
    readTime: 6,
    publishedAt: "13h ago",
    body: body("The silence, residents said, was the first thing they noticed."),
  },
  {
    slug: "chips-getting-smaller-stakes-getting-bigger",
    title: "The chips keep getting smaller. The stakes keep getting bigger.",
    excerpt:
      "Inside the race to manufacture at a scale measured in single atoms.",
    category: "tech",
    author: "Idris Vohra",
    authorRole: "Tech Editor",
    readTime: 9,
    publishedAt: "15h ago",
    body: body("At this scale, physics itself becomes a competitor."),
  },
  {
    slug: "the-startup-betting-against-the-office",
    title: "The startup betting everything against the office",
    excerpt:
      "No headquarters, no desks, no commute. A radical experiment in how work gets done.",
    category: "business",
    author: "Priya Nandakumar",
    authorRole: "Markets",
    readTime: 5,
    publishedAt: "18h ago",
    body: body("The founders call it a feature. Critics call it a liability. The numbers tell a stranger story."),
  },
  {
    slug: "the-coral-that-refused-to-die",
    title: "The coral that refused to die",
    excerpt:
      "In a warming ocean, a single reef is rewriting what scientists thought possible about resilience.",
    category: "science",
    author: "Dr. Owen Hale",
    authorRole: "Science",
    readTime: 6,
    publishedAt: "20h ago",
    body: body("Where models predicted collapse, life found a workaround."),
  },
  {
    slug: "the-museum-that-fits-in-your-pocket",
    title: "The museum that fits in your pocket",
    excerpt:
      "A new wave of curators is rethinking the gallery for a generation that grew up on glass screens.",
    category: "culture",
    author: "Mara Quinn",
    authorRole: "Culture",
    readTime: 4,
    publishedAt: "22h ago",
    body: body("The frame is gone. What replaces it is still being invented."),
  },
  {
    slug: "the-comeback-that-defied-the-clock",
    title: "The comeback that defied the clock",
    excerpt:
      "At an age when most have retired, one athlete is rewriting the record book.",
    category: "sports",
    author: "Theo Banks",
    authorRole: "Sports",
    readTime: 5,
    publishedAt: "1d ago",
    body: body("Every season was supposed to be the last. None of them were."),
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getFeatured(): Article[] {
  return ARTICLES.filter((a) => a.featured);
}

export function getByCategory(id: CategoryId): Article[] {
  return ARTICLES.filter((a) => a.category === id);
}

export function getTrending(limit = 5): Article[] {
  // Deterministic "trending" selection for demo purposes.
  return [...ARTICLES]
    .sort((a, b) => b.readTime - a.readTime)
    .slice(0, limit);
}

export const BREAKING: string[] = [
  "Markets open higher as volatility eases across major indices",
  "New telescope data hints at earlier cosmic dawn than models predicted",
  "City council approves expansion of car-free urban core",
  "Researchers unveil privacy-first AI that forgets by design",
  "Underdogs clinch title in extra time after season-long surge",
  "Distributed grid pilot reaches one million connected homes",
];
