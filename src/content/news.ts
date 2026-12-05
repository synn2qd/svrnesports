import type { Article, NewsCategory, StatusItem } from "@/lib/types";
import { shopify } from "@/config/site";

export const categories: NewsCategory[] = ["Competitive", "Signings", "Apparel", "Partnerships", "Organization", "Content"];

/**
 * NEWS — only publish genuine announcements. Each article gets /news/<slug>/.
 * {
 *   slug: "drop-001-release-date", title: "DROP 001 release date confirmed", date: "2027-02-14",
 *   category: "Apparel", excerpt: "…", image: "/news/drop-001.jpg", imageAlt: "…",
 *   body: ["Paragraph…", "## Subheading", "Paragraph…"], featured: true,
 * },
 */
const articles: Article[] = [];

export const allArticles = () => [...articles].sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const featuredArticle = () => allArticles().find((a) => a.featured) ?? allArticles()[0];
export const usedCategories = () => categories.filter((c) => articles.some((a) => a.category === c));

/** Pre-launch status board — shown until real articles exist. Keep every line true. */
export const statusBoard: StatusItem[] = [
  { area: "Competitive", title: "Fortnite division", status: "In development", text: "Roster announcement to come.", href: "/teams/" },
  { area: "Apparel", title: "DROP 001", status: "Early access open", text: "Preview the collection now.", href: "/apparel/" },
  { area: "Content", title: "SOVEREIGN MEDIA", status: "Launching soon", text: "Creators and content to follow.", href: "/creators/" },
];

export const earlyAccessUrl = shopify.earlyAccessUrl;
