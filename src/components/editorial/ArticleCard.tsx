/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  return (
    <article className="group">
      <Link href={`/news/${article.slug}/`} className="block">
        <div className={`overflow-hidden bg-graphite ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
          <img src={article.image} alt={article.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <div className="mt-4 flex items-center gap-3 text-silver">
          <span className="eyebrow text-[0.62rem] text-white">{article.category}</span>
          <time dateTime={article.date} className="text-xs">
            {formatDate(article.date)}
          </time>
        </div>
        <h3 className={`display mt-2 ${large ? "text-[clamp(2.25rem,4.5vw,4rem)]" : "text-3xl"}`}>
          <span className="u-link">{article.title}</span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-silver">{article.excerpt}</p>
      </Link>
    </article>
  );
}
