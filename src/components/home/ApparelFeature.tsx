import Link from "next/link";
import { currentCollection } from "@/content/collections";
import { featuredProducts } from "@/content/products";
import { collectionHref, shopLabel } from "@/lib/shop";
import { ImageReveal, MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import ProductCard from "@/components/apparel/ProductCard";
import { Arrow } from "@/components/apparel/ShopLink";

/** Homepage apparel block: campaign image + featured garments with real photography. */
export default function ApparelFeature() {
  const drop = currentCollection;
  const items = featuredProducts().slice(0, 4);
  return (
    <section aria-labelledby="apparel-heading" className="border-t border-dark-grey bg-black py-20 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-silver">Apparel · {drop.releaseInfo}</p>
            <div id="apparel-heading">
              <MaskedHeadline lines={[drop.name]} className="display mt-4 text-[clamp(4.25rem,12vw,11rem)]" />
            </div>
          </div>
          <div className="flex flex-wrap gap-3 md:pb-4">
            <Link href={`/apparel/${drop.slug}/`} className="btn btn-solid">
              View collection <Arrow />
            </Link>
            <a href={collectionHref(drop)} rel="noopener" className="btn btn-ghost">
              {shopLabel()}
            </a>
          </div>
        </div>

        <ImageReveal className="relative mt-12 overflow-hidden bg-graphite">
          <Link href={`/apparel/${drop.slug}/`} className="group block" aria-label={`Explore ${drop.name}`}>
            <picture>
              {drop.heroImagePortrait && <source media="(max-width: 767px)" srcSet={drop.heroImagePortrait} />}
              <img src={drop.heroImage.src} alt={drop.heroImage.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.02] md:aspect-[2/1]" />
            </picture>
          </Link>
        </ImageReveal>

        <div className={`mt-14 grid gap-x-5 gap-y-14 sm:grid-cols-2 ${items.length > 2 ? "lg:grid-cols-4" : "lg:grid-cols-[1fr_1fr_1.1fr]"}`}>
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
          {items.length <= 2 && (
            <Reveal delay={0.16} className="flex flex-col justify-between gap-8 border-t border-dark-grey pt-6 sm:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="display text-4xl">{drop.tagline}</p>
                <p className="body-copy mt-4 text-silver">{drop.story[0]}</p>
              </div>
              <Link href="/apparel/" className="eyebrow u-link inline-flex items-center gap-3 self-start text-white">
                All apparel <Arrow />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
