"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { availabilityLabel, productHref, productPage, shopLabel, showCommerceDetails } from "@/lib/shop";
import { getCollection } from "@/content/collections";

/** Product tile: real photography, front→back on hover (desktop) or Front/Back toggle (touch). */
export default function ProductCard({ product, priority = false, size = "md" }: { product: Product; priority?: boolean; size?: "md" | "lg" }) {
  const [showBack, setShowBack] = useState(false);
  const href = productHref(product);
  const collectionName = getCollection(product.collection)?.name ?? product.collection;
  const commerce = showCommerceDetails();
  const hasBack = Boolean(product.back);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e9e7]">
        <a href={href} rel="noopener" aria-label={`${product.name}, ${product.colorway} — ${shopLabel("product")}`} className="block h-full w-full">
          <img
            src={product.front.src}
            alt={product.front.alt}
            loading={priority ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-contain p-[6%] transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03] ${
              hasBack ? (showBack ? "opacity-0" : "opacity-100 md:group-hover:opacity-0") : ""
            }`}
          />
          {product.back && (
            <img
              src={product.back.src}
              alt={product.back.alt}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-contain p-[6%] transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03] ${
                showBack ? "opacity-100" : "opacity-0 md:group-hover:opacity-100"
              }`}
            />
          )}
        </a>
        <span className="eyebrow pointer-events-none absolute left-3 top-3 text-[0.6rem] text-dark-grey">{product.colorway}</span>
        {hasBack && (
          <div className="absolute bottom-3 right-3 flex md:hidden" role="group" aria-label={`${product.name} views`}>
            {(["Front", "Back"] as const).map((v) => {
              const active = (v === "Back") === showBack;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => setShowBack(v === "Back")}
                  aria-pressed={active}
                  className={`eyebrow min-h-11 min-w-16 px-3 text-[0.62rem] ${active ? "bg-black text-white" : "bg-white text-black"}`}
                >
                  {v}
                </button>
              );
            })}
          </div>
        )}
        {commerce && product.availability === "sold-out" && <span className="eyebrow absolute right-3 top-3 bg-black px-3 py-2 text-[0.62rem]">Sold out</span>}
      </div>
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <p className="eyebrow text-[0.62rem] text-silver">
            {collectionName} · {product.category}
          </p>
          <h3 className={`mt-1 font-semibold uppercase tracking-wide ${size === "lg" ? "text-lg" : "text-base"}`}>
            <a href={href} rel="noopener" className="u-link">
              {product.name}
            </a>
          </h3>
          <p className="mt-0.5 text-sm text-silver">
            {product.colorway}
            {commerce && product.availability ? ` · ${availabilityLabel[product.availability]}` : ""}
          </p>
        </div>
        {commerce && product.price && <p className="text-base font-semibold">{product.price}</p>}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        <a href={href} rel="noopener" className="eyebrow u-link text-[0.66rem] text-white">
          {shopLabel("product")}
        </a>
        <Link href={productPage(product)} className="eyebrow u-link text-[0.66rem] text-silver hover:text-white">
          View details
        </Link>
      </div>
    </article>
  );
}
