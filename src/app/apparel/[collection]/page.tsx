import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { collections, getCollection } from "@/content/collections";
import { productsIn } from "@/content/products";
import { collectionHref, shopLabel } from "@/lib/shop";
import { pageMeta } from "@/lib/seo";
import { PRE_LAUNCH } from "@/config/site";
import { MaskedHeadline } from "@/components/motion/Reveal";
import ProductGrid from "@/components/apparel/ProductGrid";
import MissingPhotography from "@/components/apparel/MissingPhotography";
import { Arrow } from "@/components/apparel/ShopLink";

export const dynamicParams = false;
export const generateStaticParams = () => collections.map((c) => ({ collection: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ collection: string }> }): Promise<Metadata> {
  const c = getCollection((await params).collection);
  return c ? pageMeta(c.name, c.story[0], `/apparel/${c.slug}/`, c.heroImage.src) : {};
}

export default async function CollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  const c = getCollection((await params).collection);
  if (!c) notFound();
  const items = productsIn(c.slug);
  return (
    <>
      <section className="pt-[calc(var(--sv-header-h)+3rem)]">
        <div className="wrap">
          <Link href="/apparel/" className="eyebrow u-link text-silver hover:text-white">
            ← Apparel
          </Link>
          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="eyebrow text-silver">{PRE_LAUNCH ? "Early access" : c.releaseInfo}</p>
              <MaskedHeadline lines={[c.name]} as="h1" immediate className="display mt-3 text-[clamp(5rem,17vw,16rem)] leading-[0.8]" />
            </div>
            <a href={collectionHref(c)} rel="noopener" className="btn btn-solid self-start md:self-end">
              {shopLabel()} <Arrow />
            </a>
          </div>
        </div>
        <div className="mt-10">
          <picture>
            {c.heroImagePortrait && <source media="(max-width: 767px)" srcSet={c.heroImagePortrait} />}
            <img src={c.heroImage.src} alt={c.heroImage.alt} className="aspect-[4/5] w-full object-cover md:aspect-[21/9]" fetchPriority="high" />
          </picture>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2.2fr]">
          <div>
            <p className="display text-4xl">{c.tagline}</p>
            {c.story.map((p) => (
              <p key={p} className="body-copy mt-4 text-silver">
                {p}
              </p>
            ))}
          </div>
          <div>
            <ProductGrid products={items} columns={2} />
            <div className="mt-14">
              <MissingPhotography />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
