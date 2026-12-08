/**
 * SOVEREIGN — central site configuration.
 * Everything a non-developer may need to change lives here or in /src/content.
 * See docs/CONTENT.md for a field-by-field guide.
 */

export const site = {
  name: "SOVEREIGN",
  abbreviation: "SVRN",
  slogan: "BUILT TO REIGN.",
  hashtag: "#SVRNWIN",
  established: 2027,
  region: "North America",
  /** Public URL of this website once deployed (used for sitemap, canonical and share links). */
  url: "https://svrnesports.org",
  description:
    "SOVEREIGN is an independent esports, apparel and entertainment organization from North America. BUILT TO REIGN.",
} as const;

/**
 * LAUNCH STATUS
 * true  → pre-launch: buttons read "GET EARLY ACCESS", everything links to the store root,
 *         prices and availability are hidden.
 * false → launched: buttons read "SHOP NOW" / "SHOP THE COLLECTION", products and
 *         collections link to their verified Shopify URLs.
 */
export const PRE_LAUNCH = true;
// Product photography is ALWAYS shown, in both modes — pre-launch only changes buttons, links and prices.

/**
 * TEASER
 * While `enabled` is true, the home page opens with the countdown teaser instead of the regular hero.
 * Set it to false to bring the regular hero back. Nothing else needs to change.
 */
export const teaser = {
  enabled: true,
  /** The moment the countdown reaches zero: midnight Eastern Time at the start of January 1, 2027. */
  target: "2027-01-01T00:00:00-05:00",
  /** The date as written in the "When" line. */
  dateLabel: "01.01.27",
  headline: "GET READY.",
  /** Replaces the headline once the countdown has reached zero. */
  headlineAfter: "IT'S TIME.",
  /** Labels shown with their answers blacked out. */
  redacted: ["What", "Who", "Where"],
} as const;

export const shopify = {
  /** Storefront root. While pre-launch this is the password / early-access page. */
  storefrontUrl: "https://sovereign2020.shop/",
  /** Early-access signup. The live store currently shows the signup on its root page. */
  earlyAccessUrl: "https://sovereign2020.shop/",
  /** All-products page. Only fill in once the store is public and the URL is verified. */
  allProductsUrl: null as string | null,
  /** Shopify policy pages. Add each URL once you have confirmed it opens publicly. */
  policies: {
    shipping: null as string | null,
    returns: null as string | null,
    privacy: null as string | null,
    terms: null as string | null,
  },
  /** Order help (e.g. the store's contact page). null → the Contact page explains it. */
  orderSupportUrl: null as string | null,
};

/** Official social accounts. Only accounts with a URL are shown anywhere on the site. */
export const socials: { label: string; url: string | null }[] = [
  { label: "X", url: null },
  { label: "Instagram", url: null },
  { label: "TikTok", url: null },
  { label: "YouTube", url: null },
  { label: "Twitch", url: null },
  { label: "Discord", url: null },
];

export const contact = {
  /** Public contact address. null → hidden. */
  email: null as string | null,
  /**
   * Form submission endpoint (e.g. a Formspree or Basin form URL) that accepts a JSON POST
   * and returns 2xx on success. null → the form is shown but submission is disabled and says so.
   */
  formEndpoint: null as string | null,
};

export const activeSocials = () => socials.filter((s): s is { label: string; url: string } => Boolean(s.url));
