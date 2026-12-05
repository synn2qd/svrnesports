import type { Product } from "@/lib/types";

/**
 * APPAREL CATALOGUE — the products shown on the SOVEREIGN site.
 * Photos live in /public/apparel/<category>/. Shopify only handles checkout.
 *
 * Product names, descriptions and colorway labels below are written from the supplied photos.
 * Confirm or edit them to match your Shopify listings, and add each verified `shopifyUrl`.
 */
export const products: Product[] = [
  {
    slug: "thermal-long-sleeve-black",
    name: "Script Thermal Long Sleeve",
    collection: "drop-001",
    category: "Thermals",
    colorway: "Black",
    group: "script-thermal",
    description:
      "Waffle-knit thermal long sleeve with a boxy fit. The SOVEREIGN script and four-point star crest across the back, script prints running down both sleeves and a star detail at the neck.",
    front: { src: "/apparel/thermals/thermal-black-front.webp", alt: "Black SOVEREIGN script thermal long sleeve, front view with white script prints on both sleeves" },
    back: { src: "/apparel/thermals/thermal-black-back.webp", alt: "Black SOVEREIGN script thermal long sleeve, back view with the large script and star crest" },
    details: [
      { src: "/apparel/thermals/thermal-black-detail-back-graphic.webp", alt: "Close-up of the white SOVEREIGN script and star crest printed on the black thermal's back" },
      { src: "/apparel/thermals/thermal-black-detail-sleeve.webp", alt: "Close-up of the vertical SOVEREIGN script print on the black thermal's sleeve" },
    ],
    shopifyUrl: null,
    price: null,
    availability: null,
    featured: true,
  },
  {
    slug: "thermal-long-sleeve-white",
    name: "Script Thermal Long Sleeve",
    collection: "drop-001",
    category: "Thermals",
    colorway: "White",
    group: "script-thermal",
    description:
      "Waffle-knit thermal long sleeve with a boxy fit. The SOVEREIGN script and four-point star crest across the back in black, with script prints running down both sleeves.",
    front: { src: "/apparel/thermals/thermal-white-front.webp", alt: "White SOVEREIGN script thermal long sleeve, front view with black script prints on both sleeves" },
    back: { src: "/apparel/thermals/thermal-white-back.webp", alt: "White SOVEREIGN script thermal long sleeve, back view with the large black script and star crest" },
    shopifyUrl: null,
    price: null,
    availability: null,
    featured: true,
  },
];

export const productsIn = (collection: string) => products.filter((p) => p.collection === collection);
export const featuredProducts = () => products.filter((p) => p.featured);
export const getProduct = (collection: string, slug: string) => products.find((p) => p.collection === collection && p.slug === slug);
export const colorwaysOf = (p: Product) => (p.group ? products.filter((o) => o.group === p.group) : [p]);
export const categories = () => [...new Set(products.map((p) => p.category))];

/** Categories planned for DROP 001 whose photography has not been supplied yet (see docs/MISSING-ASSETS.md). */
export const awaitingPhotography = ["Sweatpants", "Shorts"];
