# Deployment

## Live setup: GitHub Pages at https://svrnesports.org

The site is published from this repository by GitHub Actions (`.github/workflows/deploy.yml`).
Every push to `main` runs `npm ci` and `npm run build`, then pushes `./out` to the `gh-pages` branch,
which GitHub Pages serves. Nothing else to do: edit a file (even in GitHub's web editor), commit to
`main`, and the live site updates in a few minutes. Never edit the `gh-pages` branch by hand; it is
replaced on every deploy.

- Repository settings → Pages → Source: **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**;
  Custom domain: **svrnesports.org**; Enforce HTTPS: on.
- `public/CNAME` (the custom domain) and `public/.nojekyll` are there for GitHub Pages. Leave them in place.
- GitHub Pages on the free plan needs the repository to be public.

The domain is registered at Spaceship, but its DNS is hosted at Cloudflare (nameservers
`alberto.ns.cloudflare.com` and `gene.ns.cloudflare.com`). Edit records in the Cloudflare dashboard,
not at Spaceship.

| Type | Host | Value | Proxy status |
|---|---|---|---|
| A | @ | 185.199.108.153 | DNS only |
| A | @ | 185.199.109.153 | DNS only |
| A | @ | 185.199.110.153 | DNS only |
| A | @ | 185.199.111.153 | DNS only |
| CNAME | www | synn2qd.github.io | DNS only |

Keep all five on **DNS only** (grey cloud). Proxied (orange cloud) records stop GitHub Pages from
issuing and renewing the HTTPS certificate.

`www.svrnesports.org` redirects to `svrnesports.org` automatically once both are set.

DNSSEC is off. Before changing nameservers again, make sure it is still off at the registrar, or the
domain stops resolving until the old record expires.

## Other free static hosts

`npm run build` produces a complete static site in `./out`. Any static host works.

### Cloudflare Pages (free plan, commercial use permitted)

**Option A — Git (automatic deploys)**
1. Push this project to a GitHub or GitLab repository.
2. Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → choose the repo.
3. Build settings:
   - Framework preset: **None** (or Next.js (Static HTML Export))
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variable: `NODE_VERSION` = `22`
4. Deploy. Every push to the main branch redeploys.

**Option B — direct upload**
```bash
npm run build
npx wrangler pages deploy out --project-name sovereign
```

**Custom domain:** Pages project → *Custom domains* → add your domain and follow the DNS steps. Then set `site.url` in `src/config/site.ts` to that domain and redeploy.

The custom 404 page (`out/404.html`) is used automatically by Cloudflare Pages.

## Alternatives

- **Netlify** (free tier): build `npm run build`, publish directory `out`.

Note: Vercel's free *Hobby* plan is for non-commercial use only, so it is not recommended for a store-linked brand site.

## Checklist after each deploy

- [ ] `site.url` matches the live domain
- [ ] Homepage hero and shop buttons open https://sovereign2020.shop/
- [ ] `/sitemap.xml` and `/robots.txt` load (not while the site is locked to the teaser, see `docs/CONTENT.md` 1b)
- [ ] Share a page link on X/Discord and check the preview image
