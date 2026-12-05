# Missing assets and configuration

## Supplied and in use

- Official crown emblem and SOVEREIGN wordmark (exact geometry)
- X header and profile picture (`public/brand/`)
- **DROP 001 Script Thermal Long Sleeve — black and white, front and back** → `public/apparel/thermals/`
  - Detail close-ups cut from the supplied high-resolution black back photo
  - DROP 001 campaign images composed from these photos → `public/apparel/campaigns/`

The white-colourway photos and the black front photo were supplied at about 640 px wide. They look fine in the grid, but larger originals (at least 1200 px tall) will look sharper on product pages.

## Apparel photography still needed

Front and back for every colourway, at least 1200 px tall, on a transparent or plain light background:

| Garment | Suggested files |
|---|---|
| Sweatpants | `public/apparel/sweatpants/sweatpants-<colour>-front.webp`, `…-back.webp` |
| Shorts | `public/apparel/shorts/shorts-<colour>-front.webp`, `…-back.webp` |
| Any other DROP 001 pieces | `public/apparel/<category>/<name>-<colour>-front.webp`, `…-back.webp` |
| Fabric/detail close-ups (optional) | `public/apparel/<category>/<name>-<colour>-detail-<what>.webp` |
| Lifestyle / on-body photography | `public/apparel/campaigns/lifestyle-01.jpg` … (shown on the Apparel page) |

The Apparel page currently lists sweatpants and shorts as "coming soon", with these filenames. If they aren't part of DROP 001, remove them from `awaitingPhotography` in `src/content/products.ts`.

## Product information to confirm

- Product names and descriptions for the thermals (written from the photos)
- Verified Shopify product URLs, collection URL and an all-products URL, once the store is public
- Prices and availability
- Shipping, returns, privacy and terms policy URLs; order support URL

## Competitive & media

- Competitive photography with usage rights (players, events, team shoots). None was supplied, so the esports sections use typography and brand geometry.
- Fortnite: the site names the game in text only. Epic Games' logos are trademarks and aren't included. If you get permission, add the logo files to `public/brand/partners/` and reference them.
- Roster, player photos, team social accounts, results, events
- Creators, YouTube/Twitch/short-form content

## Configuration

- Organization social URLs (X, Instagram, TikTok, YouTube, Twitch, Discord)
- Public contact email and contact form endpoint
- Leadership names (only people who agree to be listed)
