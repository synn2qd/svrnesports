import type { Collection } from "@/lib/types";

/** COLLECTIONS — newest first. Each gets /apparel/<slug>/ automatically. */
export const collections: Collection[] = [
  {
    slug: "drop-001",
    name: "DROP 001",
    tagline: "The first chapter.",
    story: [
      "DROP 001 is the first SOVEREIGN apparel release — designed in black and white, finished with the flowing SOVEREIGN script and four-point star that sit alongside our crown.",
      "It is built to be worn on match days and every day in between. Early access is open now through the official SOVEREIGN store.",
    ],
    releaseInfo: "Early access open",
    status: "early-access",
    heroImage: {
      src: "/apparel/campaigns/drop-001-campaign.jpg",
      alt: "DROP 001: the black and white SOVEREIGN script thermals, shown from the back on a split black-and-white field",
    },
    heroImagePortrait: "/apparel/campaigns/drop-001-campaign-portrait.jpg",
    shopifyUrl: null,
    lifestyle: [],
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const currentCollection = collections[0];
