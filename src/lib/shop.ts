import { PRE_LAUNCH, shopify } from "@/config/site";
import type { Collection, Product } from "./types";

/** Label for shopping actions. */
export const shopLabel = (context: "collection" | "product" = "collection") => {
  if (PRE_LAUNCH) return "Get early access";
  return context === "product" ? "Shop now" : "Shop the collection";
};

/** Shopify destination for a product: its verified URL after launch, otherwise the storefront. */
export const productHref = (p: Product) => (!PRE_LAUNCH && p.shopifyUrl ? p.shopifyUrl : PRE_LAUNCH ? shopify.earlyAccessUrl : shopify.storefrontUrl);

export const collectionHref = (c?: Collection) =>
  PRE_LAUNCH ? shopify.earlyAccessUrl : c?.shopifyUrl || shopify.allProductsUrl || shopify.storefrontUrl;

export const shopHref = () => (PRE_LAUNCH ? shopify.earlyAccessUrl : shopify.allProductsUrl || shopify.storefrontUrl);

/** Internal product page on the SOVEREIGN site. */
export const productPage = (p: Product) => `/apparel/${p.collection}/${p.slug}/`;

/** Prices and availability are hidden in pre-launch mode (photos never are). */
export const showCommerceDetails = () => !PRE_LAUNCH;

export const availabilityLabel: Record<string, string> = {
  "in-stock": "Available",
  "low-stock": "Low stock",
  "sold-out": "Sold out",
  "pre-order": "Pre-order",
};
