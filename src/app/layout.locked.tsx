import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { anton, inter } from "./fonts";
import { site } from "@/config/site";
import { teaser } from "@/config/teaser";
import Emblem from "@/components/brand/Emblem";
import MotionProvider from "@/components/motion/MotionProvider";

// The layout of the site while it is locked to the teaser (teaser.lockdown in src/config/teaser.ts).
// The mark and the name, then the page. No menu, no footer, and nothing in the page's description
// or link preview that the teaser itself does not say.
const title = `${site.name} — ${teaser.dateLabel}`;
const description = `${teaser.headline} ${teaser.dateLabel}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SOVEREIGN — BUILT TO REIGN." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function LockedLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`} data-locked="">
      <body>
        <MotionProvider>
          <header className="absolute inset-x-0 top-0 z-50 mix-blend-difference">
            <div className="wrap flex h-[var(--sv-header-h)] items-center">
              <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
                <Emblem className="h-7 w-auto text-white md:h-8" />
                <span className="display text-2xl tracking-wide">{site.name}</span>
              </Link>
            </div>
          </header>
          <main id="main">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
