import { awaitingPhotography } from "@/content/products";

/**
 * Honest notice for garments whose photography hasn't been supplied. Never shows artwork in place of clothing.
 * Lists the exact files the team needs to add.
 */
export default function MissingPhotography({ categories = awaitingPhotography }: { categories?: string[] }) {
  if (!categories.length) return null;
  return (
    <div className="border border-dashed border-dark-grey p-6 md:p-8">
      <p className="eyebrow text-silver">More of the collection coming soon</p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-silver">
        {categories.join(" and ")} will appear here once their product photography is added. Front and back photos for each colorway are needed, for example{" "}
        {categories.map((c, i) => (
          <code key={c} className="text-white">
            public/apparel/{c.toLowerCase()}/{c.toLowerCase().replace(/s$/, "")}-black-front.webp{i < categories.length - 1 ? ", " : ""}
          </code>
        ))}
        .
      </p>
    </div>
  );
}
