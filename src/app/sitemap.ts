import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { collections } from "@/content/collections";
import { products } from "@/content/products";
import { allArticles } from "@/content/news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["/", "/teams/", "/creators/", "/apparel/", "/news/", "/about/", "/partners/", "/contact/"];
  return [
    ...pages.map((p) => ({ url: base + p, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...collections.map((c) => ({ url: `${base}/apparel/${c.slug}/`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${base}/apparel/${p.collection}/${p.slug}/`, priority: 0.7 })),
    ...allArticles().map((a) => ({ url: `${base}/news/${a.slug}/`, lastModified: a.date, priority: 0.6 })),
  ];
}
