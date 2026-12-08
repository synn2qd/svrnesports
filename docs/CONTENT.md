# Editing content

All edits are plain TypeScript files. After any change, run `npm run build` and redeploy.

## 1. Launch status — `src/config/site.ts`

```ts
export const PRE_LAUNCH = true;
```

| | `PRE_LAUNCH = true` (now) | `PRE_LAUNCH = false` |
|---|---|---|
| Product photos, names, colorways, descriptions | **shown** | shown |
| Buttons | GET EARLY ACCESS | SHOP NOW (products) / SHOP THE COLLECTION |
| Product & collection links | the store (early-access page) | each item's verified `shopifyUrl` (falls back to the store) |
| Prices & availability | hidden | shown where supplied |

The APPAREL menu item always opens the internal /apparel/ page. Only the bag icon and "Shop now" go to Shopify.

## 1b. Countdown teaser and site lock — `src/config/teaser.ts`

```ts
export const teaser = { enabled: true, lockdown: true, target: "2027-01-01T00:00:00-05:00", ... };
```

| `enabled` | `lockdown` | What visitors get |
|---|---|---|
| `true` | `true` (now) | Only the "01/01" countdown. No menu, no footer, no other pages. Any other address shows the countdown too. |
| `true` | `false` | The full site, with the countdown as the top of the home page. |
| `false` | either | The full site with the regular hero. |

- **To open the site:** set `lockdown: false` (and `enabled: false` for the regular hero), then commit to `main`.
  The countdown reaching zero does not open the site by itself.
- `target` is the moment the countdown hits zero, written with its UTC offset (`-05:00` is Eastern
  Time in winter). When it gets there the numbers stay at zero and the headline switches to `headlineAfter`.
- `headline`, `headlineAfter`, `dateLabel` and the blacked-out labels in `redacted` are plain text.
- The big "01/01" itself lives in `src/components/home/TeaserHero.tsx`.

How the lock works: while locked, `next.config.ts` only builds the `*.locked.tsx` files in `src/app`
(a bare layout, the home page and the not-found page), so the other pages are never built, and
`scripts/postbuild.mjs` removes the product photos and brand files from the export. There is no
`robots.txt` or `sitemap.xml` while locked. This repository is public, so the source of the full
site can still be read on GitHub.

## 2. Shopify settings — `src/config/site.ts`

- `storefrontUrl` — `https://sovereign2020.shop/`
- `earlyAccessUrl` — currently the store root, which shows the "Drop 001 – Early Access" signup.
- `allProductsUrl` — e.g. `https://sovereign2020.shop/collections/all`, **once the store is public and you have checked it opens**.
- `policies.shipping / returns / privacy / terms` — Shopify policy URLs (usually `https://sovereign2020.shop/policies/shipping-policy`, `/refund-policy`, `/privacy-policy`, `/terms-of-service`). Fill each in only after confirming it opens publicly. Empty ones show as greyed-out text in the footer.
- `orderSupportUrl` — where customers get order help (e.g. the store's contact page).

**Never guess a Shopify URL.** Copy it from the Shopify admin or the live store.

## 3. Products — `src/content/products.ts`

1. Photograph each garment front and back (transparent or plain light background, at least 1000 px tall). WebP or JPG.
2. Save into `public/apparel/<category>/`, e.g. `public/apparel/sweatpants/sweatpants-black-front.webp`.
3. Add an entry (copy an existing one): `slug`, `name`, `collection`, `category`, `colorway`, `group` (same value for colorways of one garment), `description`, `front`, `back`, optional `details` (close-ups), `shopifyUrl`, `price`, `availability`, `featured`.
4. Remove the category from `awaitingPhotography` at the bottom of the file once its photos are in.

Each product automatically gets a page at `/apparel/<collection>/<slug>/` with a gallery, colorway switcher and shop button, and appears in the catalogue filters. Up to four `featured` products show on the homepage.

**Current products:** the two DROP 001 script thermals (black and white). Their names and descriptions were written from the photos — please check them against your Shopify listings.

To rebuild the DROP 001 campaign image after changing photos: `python3 scripts/make-campaign-from-products.py`.

## 4. Collections — `src/content/collections.ts`

Add an object per drop (newest first). It gets `/apparel/<slug>/` automatically and a link in the Apparel collection bar. `lifestyle` takes real lifestyle photography (shown on the Apparel page once added).

## 4b. Creators & media — `src/content/creators.ts`

Add creators (photo, focus, bio, socials) and media items: `youtube` (video ID — plays on the page via the privacy-friendly youtube-nocookie player), `twitch` (channel name), `short` (link), `release` (link). Empty lists show one launch statement, never fake profiles.

## 5. News — `src/content/news.ts`

Add an `Article` (example in the file). Body paragraphs are an array of strings; a string starting with `## ` becomes a subheading. Images go in `public/news/`. Each article gets `/news/<slug>/`, appears on the homepage, the news page (with category filters) and in the sitemap, and has real share buttons.

While no articles exist, the homepage and newsroom show one consolidated status board (`statusBoard` in the same file — keep every line true). Category filters only appear for categories that have articles. (Technical note: the build produces one hidden `/news/_none/` page that shows the 404 screen — static export needs at least one path. It is not linked or listed anywhere.)

## 6. Teams — `src/content/esports.ts`

- `teams` — one entry per game (Fortnite today). Change `status` to `"announced"`, update `statusLabel`, and add `players` to show the roster with the reusable player profile.
- Player fields: `alias`, `realName` (only with permission), `photo` (`public/players/…`), `role`, `region`, `bio`, `socials`, `accomplishments` (verified only).
- `socials` per team — shown under the division once added.
- `results` and `events` — verified items only.
- `recruitment` — toggle `open` and edit the text.

## 7. Brand copy — `src/content/brand.ts`

Philosophy text, core values, leadership (empty → "will be introduced here"), partner opportunities and contact inquiry types.

## 8. Socials & contact — `src/config/site.ts`

- `socials` — set `url` for each live account (X, Instagram, TikTok, YouTube, Discord). Accounts without a URL are hidden everywhere.
- `contact.email` — shown on the Contact page and in the form notice.
- `contact.formEndpoint` — see below.

## 9. Contact form

The form validates input in the browser and POSTs JSON `{ name, email, inquiry, message }` to `contact.formEndpoint`. It shows "Message sent" **only** when the service returns a 2xx response; otherwise it says the message was not sent. With no endpoint set, it says online messages aren't switched on yet.

Free-tier services that accept this: **Formspree** (`https://formspree.io/f/<id>`), **Basin** or **Getform** — create a form, paste its endpoint URL into `formEndpoint`, rebuild. A hidden honeypot field filters simple bots.

## 10. Regenerating brand files

`python3 scripts/generate-brand-assets.py` rebuilds the SVG logos, favicons, social share image and temporary campaign artwork from the official geometry in `scripts/brand-geometry.json` (needs `pip install numpy pillow cairosvg scipy`).
