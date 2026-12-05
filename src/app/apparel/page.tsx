/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PRE_LAUNCH } from "@/config/site";
import { collections, currentCollection } from "@/content/collections";
import { products } from "@/content/products";
import { collectionHref, shopLabel } from "@/lib/shop";
import { MaskedHeadline, Reveal, ImageReveal } from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import ApparelCatalogue from "@/components/apparel/ApparelCatalogue";
import MissingPhotography from "@/components/apparel/MissingPhotography";
import { Arrow } from "@/components/apparel/ShopLink";

export const metadata = pageMeta("Apparel", "SOVEREIGN apparel — DROP 001. Preview every piece, front and back, then shop through the official SOVEREIGN store.", "/apparel/", "/apparel/campaigns/drop-001-campaign.jpg");

export default function ApparelPage() {
  const drop = currentCollection;
  const details = products.flatMap((p) => p.details ?? []);
  return (
    <>
      {/* Campaign hero */}
      <section aria-labelledby="apparel-title" className="relative h-[92svh] min-h-[38rem] overflow-hidden bg-black">
        <Parallax distance={110} className="absolute inset-[-55px_0]">
          <picture>
            {drop.heroImagePortrait && <source media="(max-width: 767px)" srcSet={drop.heroImagePortrait} />}
            <img src={drop.heroImage.src} alt={drop.heroImage.alt} fetchPriority="high" className="h-full w-full object-cover" />
          </picture>
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="wrap relative flex h-full flex-col justify-end pb-10 md:pb-14">
          <p className="eyebrow text-silver">SOVEREIGN Apparel · {PRE_LAUNCH ? "Early access" : drop.releaseInfo}</p>
          <MaskedHeadline lines={[drop.name]} as="h1" immediate className="display mt-3 text-[clamp(5rem,18vw,18rem)] leading-[0.8]" />
          <span id="apparel-title" className="sr-only">
            SOVEREIGN apparel
          </span>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#catalogue" className="btn btn-solid">
              Browse the collection
            </a>
            <a href={collectionHref(drop)} rel="noopener" className="btn btn-ghost bg-black/40">
              {shopLabel()} <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* Collection navigation */}
      <nav aria-label="Collections" className="sticky top-[var(--sv-header-h)] z-30 border-b border-dark-grey bg-obsidian/95 backdrop-blur">
        <div className="wrap flex items-center gap-6 overflow-x-auto py-4">
          <span className="eyebrow shrink-0 text-[0.62rem] text-silver">Collections</span>
          <a href="#catalogue" className="eyebrow shrink-0 text-white">
            All apparel
          </a>
          {collections.map((c) => (
            <Link key={c.slug} href={`/apparel/${c.slug}/`} className="eyebrow u-link shrink-0 text-silver hover:text-white">
              {c.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Catalogue */}
      <section id="catalogue" aria-labelledby="catalogue-heading" className="scroll-mt-36 py-16 md:py-24">
        <div className="wrap">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 id="catalogue-heading" className="display text-[clamp(3rem,7vw,6rem)]">
              The catalogue
            </h2>
            <p className="hidden max-w-xs text-right text-sm text-silver md:block">Hover to see the back. Checkout happens securely on the official SOVEREIGN store.</p>
          </div>
          <ApparelCatalogue products={products} />
          <div className="mt-16">
            <MissingPhotography />
          </div>
        </div>
      </section>

      {/* Collection story + detail photography */}
      <section aria-labelledby="story-heading" className="on-light bg-off-white py-20 text-black md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="eyebrow text-dark-grey">The story · {drop.name}</p>
            <div id="story-heading">
              <MaskedHeadline lines={[drop.tagline]} className="display mt-5 text-[clamp(3.25rem,7vw,6.5rem)]" />
            </div>
            {drop.story.map((p) => (
              <p key={p} className="body-copy mt-5 text-dark-grey">
                {p}
              </p>
            ))}
            <Link href={`/apparel/${drop.slug}/`} className="btn btn-solid mt-8">
              Explore {drop.name}
            </Link>
          </div>
          <div className="grid grid-cols-5 gap-4 md:col-span-7">
            {details[0] && (
              <ImageReveal className="col-span-3 aspect-[4/5] overflow-hidden bg-black">
                <img src={details[0].src} alt={details[0].alt} loading="lazy" className="h-full w-full object-cover" />
              </ImageReveal>
            )}
            {details[1] && (
              <ImageReveal className="col-span-2 mt-16 aspect-[1/3] max-h-[34rem] overflow-hidden bg-black">
                <img src={details[1].src} alt={details[1].alt} loading="lazy" className="h-full w-full object-cover" />
              </ImageReveal>
            )}
          </div>
        </div>
      </section>

      {/* Lifestyle — only when real photography exists */}
      {drop.lifestyle.length > 0 && (
        <section aria-label="Lifestyle" className="grid gap-3 py-3 md:grid-cols-2">
          {drop.lifestyle.map((img) => (
            <Reveal key={img.src}>
              <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </Reveal>
          ))}
        </section>
      )}

      <section className="border-t border-dark-grey py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="display text-[clamp(2.25rem,5vw,4.5rem)]">{PRE_LAUNCH ? "Early access is open." : `Shop ${drop.name}.`}</p>
          <a href={collectionHref(drop)} rel="noopener" className="btn btn-solid">
            {shopLabel()} <Arrow />
          </a>
        </div>
      </section>
    </>
  );
}
