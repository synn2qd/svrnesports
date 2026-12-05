import Link from "next/link";
import Wordmark from "@/components/brand/Wordmark";
import Emblem from "@/components/brand/Emblem";
import { activeSocials, shopify, site } from "@/config/site";
import { shopHref } from "@/lib/shop";

type FooterLink = { label: string; href: string | null; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "SOVEREIGN",
    links: [
      { label: "Teams", href: "/teams/" },
      { label: "Creators", href: "/creators/" },
      { label: "News", href: "/news/" },
      { label: "About", href: "/about/" },
      { label: "Partners", href: "/partners/" },
    ],
  },
  {
    title: "SHOP",
    links: [
      { label: "Apparel", href: "/apparel/" },
      { label: "DROP 001", href: "/apparel/drop-001/" },
      { label: "Shop now", href: shopHref(), external: true },
      { label: "Early access", href: shopify.earlyAccessUrl, external: true },
    ],
  },
  {
    title: "SUPPORT",
    links: [
      { label: "Contact", href: "/contact/" },
      { label: "Shipping information", href: shopify.policies.shipping, external: true },
      { label: "Returns", href: shopify.policies.returns, external: true },
      { label: "Privacy policy", href: shopify.policies.privacy, external: true },
      { label: "Terms", href: shopify.policies.terms, external: true },
    ],
  },
];

function FooterItem({ link }: { link: FooterLink }) {
  if (!link.href)
    return (
      <span className="text-dark-grey" title="Available when the store launches">
        {link.label}
      </span>
    );
  return link.external ? (
    <a href={link.href} rel="noopener" className="u-link text-silver hover:text-white">
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className="u-link text-silver hover:text-white">
      {link.label}
    </Link>
  );
}

export default function SiteFooter() {
  const socials = activeSocials();
  const year = new Date().getFullYear();
  return (
    <footer className="grain relative overflow-hidden border-t border-dark-grey bg-black pt-20">
      <div className="wrap relative z-[2]">
        <div className="grid gap-12 md:grid-cols-[1.2fr_repeat(4,minmax(0,1fr))]">
          <div className="flex flex-col gap-5">
            <Emblem className="h-10 w-auto self-start text-white" title="SOVEREIGN emblem" />
            <p className="max-w-xs text-sm leading-relaxed text-silver">
              Independent esports, apparel and entertainment. {site.region}. Est. {site.established}.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="eyebrow mb-5 text-white">{col.title}</h2>
              <ul className="flex flex-col gap-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <FooterItem link={l} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="eyebrow mb-5 text-white">SOCIAL</h2>
            {socials.length ? (
              <ul className="flex flex-col gap-3 text-sm">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="u-link text-silver hover:text-white">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-silver">Official channels are announced soon.</p>
            )}
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-3 border-t border-dark-grey pt-6 text-xs text-silver md:flex-row md:items-center md:justify-between">
          <p className="eyebrow text-white">
            {site.name} — {site.slogan}
          </p>
          <p className="eyebrow">{site.hashtag}</p>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
      <div className="relative z-[2] mt-10 -mb-[1.5vw] px-[var(--sv-gutter)]" aria-hidden="true">
        <Wordmark className="h-auto w-full opacity-95" />
      </div>
    </footer>
  );
}
