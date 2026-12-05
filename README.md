# SOVEREIGN — official website

The digital flagship for **SOVEREIGN** — an independent esports, apparel, entertainment and lifestyle organization. BUILT TO REIGN. #SVRNWIN

A static Next.js site: no server, database or paid services. Visitors browse teams, creators, news and the full apparel catalogue (with real product photography) on this site; Shopify only handles buying (cart, checkout, payments, inventory, accounts, shipping, returns).

## Requirements

- Node.js 20 or newer (tested with Node 22) and npm

## Install

```bash
npm install
```

## Develop locally

```bash
npm run dev
```

Open http://localhost:3000

## Check and build for production

```bash
npx tsc --noEmit     # type check
npm run lint         # lint
npm run build        # builds the static site into ./out
```

Preview the production build locally:

```bash
npx serve out
```

## Before going live — required

1. **Domain**: `site.url` in `src/config/site.ts` is set to `https://svrnesports.org` (used for the sitemap, canonical links and share previews). Change it only if the domain changes.
2. Add any **social accounts**, **contact email** and **form endpoint** in the same file (see `docs/CONTENT.md`).
3. Deploy (see `docs/DEPLOYMENT.md`).

## Where things live

| What | File |
|---|---|
| Launch mode, Shopify URLs, policies, socials, contact & form settings | `src/config/site.ts` |
| Products (front/back/detail photos, colorway, description, Shopify URLs, prices) | `src/content/products.ts` |
| Collections (DROP 001 and future drops) | `src/content/collections.ts` |
| Creators and media (YouTube, Twitch, shorts, releases) | `src/content/creators.ts` |
| News articles + pre-launch status board | `src/content/news.ts` |
| Teams, players, team socials, results, events, recruitment | `src/content/esports.ts` |
| Philosophy, values, leadership, partner opportunities, inquiry types | `src/content/brand.ts` |
| Brand tokens (colours, type, buttons, halftone, grain) | `src/app/globals.css` |
| Logos, favicons, X header/profile | `public/brand`, `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico` |
| Apparel photography | `public/apparel/<category>/`, campaign images in `public/apparel/campaigns/` |

Full editing guide: **`docs/CONTENT.md`**. What is still missing: **`docs/MISSING-ASSETS.md`**.

## Project structure

```
src/
  app/                 routes: / teams/ creators/ apparel/ apparel/[collection]/ apparel/[collection]/[product]/
                       news/ news/[slug]/ about/ partners/ contact/ + not-found, sitemap, robots, icons
  components/
    navigation/        header + mobile menu
    layout/            footer, page intros
    home/              homepage sections: hero, OUR TEAMS, apparel, MORE THAN A TEAM, SOVEREIGN MEDIA
    apparel/           product card, catalogue + filters, product gallery, missing-photography notice
    editorial/         news cards, status board, media grid, sharing, community
    esports/           reusable player profile
    forms/             contact form
    motion/            reveal, masked headline, image reveal, parallax, reduced-motion provider
    brand/             emblem (exact geometry), wordmark, marquee
  config/              site + navigation configuration
  content/             editable content files
  lib/                 types, shop-link logic (pre-launch), SEO and date helpers
  fonts/               self-hosted Anton + Inter (SIL Open Font License), Latin subset
public/                brand + campaign images, social share image
scripts/               regenerate logos/favicons/share image; build DROP 001 campaign images from product photos;
                       make-preview.py builds a script-free preview copy (not for production)
docs/                  content guide, deployment, missing assets
```

## Stack

Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS 4 · Motion. No other runtime dependencies.

## Design notes

- Strict monochrome palette as CSS variables (`--sv-*`), square-cut buttons, no gradients-as-decoration, no glass, no glow.
- Display type: Anton (condensed, as in the X header). Text: Inter.
- Recurring brand devices come from the emblem and the X header: the 1:2 diagonal cut, type that inverts where it crosses a cut (CSS `mix-blend-mode: difference`), oversized outlined SVRN lettering and restrained halftone.
- Motion: masked headline reveals, image wipes, light parallax, page fade, a slow marquee. All honour the visitor's reduced-motion setting.

## Future integrations (not built yet, by design)

The code is arranged so these can be added later without rewriting components:
- **Shopify Storefront API** — replace the arrays in `src/content/products.ts` / `collections.ts` with fetched data of the same `Product` / `Collection` types (`src/lib/types.ts`); link logic stays in `src/lib/shop.ts`.
- **CMS** — map CMS entries to the `Article`, `Team` and `Collection` types.
- **Newsletter** — swap `shopify.earlyAccessUrl` for a real list provider form.
- Admin dashboard, player management, recruitment applications, sponsorship management, live results.
