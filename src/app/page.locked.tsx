import type { Metadata } from "next";
import { site } from "@/config/site";
import TeaserHero from "@/components/home/TeaserHero";

// The home page while the site is locked to the teaser: the teaser and nothing else.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function LockedHome() {
  return <TeaserHero name={site.name} established={site.established} />;
}
