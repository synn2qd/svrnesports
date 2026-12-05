import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import MissingPhotography from "./MissingPhotography";

export default function ProductGrid({ products, columns = 4 }: { products: Product[]; columns?: 2 | 3 | 4 }) {
  if (!products.length) return <MissingPhotography />;
  const cols = columns === 2 ? "lg:grid-cols-2" : columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <div className={`grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 md:gap-x-5 ${cols}`}>
      {products.map((p, i) => (
        <ProductCard key={p.slug} product={p} priority={i < 2} />
      ))}
    </div>
  );
}
