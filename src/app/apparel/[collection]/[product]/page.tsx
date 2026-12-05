import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { colorwaysOf, getProduct, products } from "@/content/products";
import { getCollection } from "@/content/collections";
import { availabilityLabel, productHref, productPage, shopLabel, showCommerceDetails } from "@/lib/shop";
import { pageMeta } from "@/lib/seo";
import { PRE_LAUNCH } from "@/config/site";
import ProductGallery from "@/components/apparel/ProductGallery";
import ProductCard from "@/components/apparel/ProductCard";
import { Arrow } from "@/components/apparel/ShopLink";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ collection: p.collection, product: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ collection: string; product: string }> }): Promise<Metadata> {
  const { collection, product } = await params;
  const p = getProduct(collection, product);
  return p ? pageMeta(`${p.name} — ${p.colorway}`, p.description, productPage(p), p.back?.src ?? p.front.src) : {};
}

export default async function ProductPage({ params }: { params: Promise<{ collection: string; product: string }> }) {
  const { collection, product } = await params;
  const p = getProduct(collection, product);
  if (!p) notFound();
  const c = getCollection(p.collection);
  const images = [p.front, ...(p.back ? [p.back] : []), ...(p.details ?? [])];
  const colorways = colorwaysOf(p);
  const commerce = showCommerceDetails();
  const more = products.filter((o) => o.collection === p.collection && o.slug !== p.slug).slice(0, 3);

  return (
    <>
      <div className="wrap pt-[calc(var(--sv-header-h)+2rem)]">
        <nav aria-label="Breadcrumb" className="eyebrow flex flex-wrap gap-2 text-[0.62rem] text-silver">
          <Link href="/apparel/" className="u-link hover:text-white">Apparel</Link>
          <span aria-hidden="true">/</span>
          {c && (
            <>
              <Link href={`/apparel/${c.slug}/`} className="u-link hover:text-white">{c.name}</Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-white">{p.name}</span>
        </nav>
      </div>
      <section className="wrap mt-6 grid gap-10 pb-20 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <ProductGallery images={images} />
        <div className="lg:sticky lg:top-[calc(var(--sv-header-h)+2rem)] lg:self-start">
          <p className="eyebrow text-silver">
            {c?.name} · {p.category}
          </p>
          <h1 className="display mt-3 text-[clamp(3rem,5vw,4.5rem)]">{p.name}</h1>
          <p className="mt-2 text-lg">{p.colorway}</p>
          {commerce && p.price && <p className="display mt-4 text-4xl">{p.price}</p>}
          {commerce && p.availability && <p className="mt-1 text-sm text-silver">{availabilityLabel[p.availability]}</p>}
          <p className="body-copy mt-6 text-silver">{p.description}</p>

          {colorways.length > 1 && (
            <div className="mt-8">
              <p className="eyebrow text-[0.62rem] text-silver">Colorway</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {colorways.map((o) => (
                  <Link key={o.slug} href={productPage(o)} aria-current={o.slug === p.slug ? "page" : undefined} className={`btn min-h-11 px-5 ${o.slug === p.slug ? "btn-solid" : "btn-ghost"}`}>
                    {o.colorway}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <a href={productHref(p)} rel="noopener" className="btn btn-solid mt-10 w-full">
            {shopLabel("product")} <Arrow />
          </a>
          <p className="mt-3 text-xs leading-relaxed text-silver">
            {PRE_LAUNCH
              ? "The official store is in early access. Sign up there to be first in line when DROP 001 opens."
              : "Sizing, checkout, shipping and returns are handled securely on the official SOVEREIGN store."}
          </p>
        </div>
      </section>
      {more.length > 0 && (
        <section aria-labelledby="more-heading" className="border-t border-dark-grey py-16 md:py-20">
          <div className="wrap">
            <h2 id="more-heading" className="display mb-10 text-5xl">
              More from {c?.name}
            </h2>
            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((o) => (
                <ProductCard key={o.slug} product={o} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
