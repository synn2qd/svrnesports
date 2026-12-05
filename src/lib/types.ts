export type Availability = "in-stock" | "low-stock" | "sold-out" | "pre-order";

export interface ProductImage {
  src: string; // path under /public
  alt: string;
}

export interface Product {
  /** URL slug, unique within its collection, e.g. "thermal-long-sleeve-black" */
  slug: string;
  name: string;
  /** Collection slug, e.g. "drop-001" */
  collection: string;
  /** Category used for filtering, e.g. "Thermals", "Sweatpants", "Shorts" */
  category: string;
  colorway: string;
  /** Products sharing a group are shown as colorways of each other. */
  group?: string;
  description: string;
  front: ProductImage;
  back?: ProductImage;
  details?: ProductImage[];
  /** Verified Shopify product URL. Never guess this. */
  shopifyUrl?: string | null;
  /** Display price, e.g. "$85". Shown only after launch. */
  price?: string | null;
  availability?: Availability | null;
  featured?: boolean;
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  story: string[];
  releaseInfo: string;
  status: "upcoming" | "early-access" | "released";
  heroImage: ProductImage;
  heroImagePortrait?: string;
  /** Verified Shopify collection URL. */
  shopifyUrl?: string | null;
  /** Lifestyle / campaign photography for this collection. */
  lifestyle: ProductImage[];
}

export type NewsCategory = "Competitive" | "Signings" | "Apparel" | "Partnerships" | "Organization" | "Content";

export interface Article {
  slug: string;
  title: string;
  date: string; // yyyy-mm-dd
  category: NewsCategory;
  excerpt: string;
  image: string;
  imageAlt: string;
  /** Paragraphs. Lines starting with "## " render as subheadings. */
  body: string[];
  featured?: boolean;
}

export interface SocialLink {
  label: string; // "X", "Twitch", "YouTube", "TikTok", "Instagram"…
  url: string;
}

export interface Player {
  alias: string;
  realName?: string | null; // only if publicly authorized
  photo?: string | null;
  role: string;
  region: string;
  bio: string;
  socials?: SocialLink[];
  accomplishments?: { title: string; date: string; url?: string }[];
}

export interface Team {
  slug: string;
  game: string;
  status: "in-development" | "announced";
  statusLabel: string;
  region: string;
  intro: string;
  focus: { title: string; text: string }[];
  players: Player[];
  socials: SocialLink[];
}

export interface Result {
  event: string;
  team: string;
  placement: string;
  date: string;
  url?: string;
}

export interface EventItem {
  name: string;
  team: string;
  date: string;
  url?: string;
}

export interface Creator {
  name: string;
  photo?: string | null;
  focus: string; // e.g. "Fortnite streamer"
  bio: string;
  socials: SocialLink[];
}

export interface MediaItem {
  title: string;
  kind: "youtube" | "twitch" | "short" | "release";
  /** youtube: the video ID (the part after v=). twitch: channel name. short/release: full URL. */
  ref: string;
  date?: string;
  thumbnail?: string;
}

export interface StatusItem {
  area: string;
  title: string;
  status: string;
  text: string;
  href: string;
  external?: boolean;
}
