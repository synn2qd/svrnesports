import type { Metadata } from "next";
import { site } from "@/config/site";

export const pageMeta = (title: string, description: string, path: string, image = "/og.png"): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} — ${site.name}`, description, url: path, images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: `${title} — ${site.name}`, description, images: [image] },
});
