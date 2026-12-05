"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

/** Catalogue with category and colorway filters. */
export default function ApparelCatalogue({ products }: { products: Product[] }) {
  const cats = useMemo(() => ["All", ...new Set(products.map((p) => p.category))], [products]);
  const colors = useMemo(() => ["All", ...new Set(products.map((p) => p.colorway))], [products]);
  const [cat, setCat] = useState("All");
  const [color, setColor] = useState("All");
  const list = products.filter((p) => (cat === "All" || p.category === cat) && (color === "All" || p.colorway === color));
  const Chip = ({ v, on, set }: { v: string; on: boolean; set: (v: string) => void }) => (
    <button type="button" aria-pressed={on} onClick={() => set(v)} className={`btn min-h-10 px-4 text-[0.68rem] ${on ? "btn-solid" : "btn-ghost"}`}>
      {v}
    </button>
  );
  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-dark-grey py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          <span className="eyebrow mr-2 text-[0.62rem] text-silver">Category</span>
          {cats.map((c) => (
            <Chip key={c} v={c} on={cat === c} set={setCat} />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by colorway">
          <span className="eyebrow mr-2 text-[0.62rem] text-silver">Colorway</span>
          {colors.map((c) => (
            <Chip key={c} v={c} on={color === c} set={setColor} />
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-silver" aria-live="polite">
        {list.length} {list.length === 1 ? "piece" : "pieces"}
      </p>
      <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 3} size="lg" />
        ))}
      </div>
    </div>
  );
}
