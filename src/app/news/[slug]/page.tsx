/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { allArticles, getArticle } from "@/content/news";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { MaskedHeadline } from "@/components/motion/Reveal";
import ShareLinks from "@/components/editorial/ShareLinks";
import ArticleCard from "@/components/editorial/ArticleCard";

export const dynamicParams = false;

/**
 * Static export needs at least one path. With no articles published we emit a single
 * placeholder path that renders the 404 page, so no fake article ever exists.
 */
export const generateStaticParams = () => {
  const slugs = allArticles().map((a) => ({ slug: a.slug }));
  return slugs.length ? slugs : [{ slug: "_none" }];
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return { title: "Not found", robots: { index: false } };
  return { ...pageMeta(a.title, a.excerpt, `/news/${a.slug}/`, a.image), openGraph: { type: "article", publishedTime: a.date, title: a.title, description: a.excerpt, images: [a.image] } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const related = allArticles()
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);

  return (
    <article className="pb-24">
      <header className="wrap pt-[calc(var(--sv-header-h)+4rem)]">
        <Link href="/news/" className="eyebrow u-link text-silver hover:text-white">
          ← News
        </Link>
        <div className="mt-8 flex items-center gap-4 text-silver">
          <span className="eyebrow text-white">{article.category}</span>
          <time dateTime={article.date} className="text-sm">
            {formatDate(article.date)}
          </time>
        </div>
        <MaskedHeadline lines={[article.title]} as="h1" immediate className="display mt-4 max-w-5xl text-[clamp(3rem,8vw,7.5rem)]" />
      </header>
      <div className="wrap mt-12">
        <img src={article.image} alt={article.imageAlt} className="aspect-[16/9] w-full bg-graphite object-cover" />
      </div>
      <div className="wrap mt-14 grid gap-12 md:grid-cols-[1fr_minmax(0,42rem)_1fr]">
        <div className="md:col-start-2">
          <p className="text-xl leading-relaxed text-white">{article.excerpt}</p>
          <div className="mt-8 flex flex-col gap-6">
            {article.body.map((para, i) =>
              para.startsWith("## ") ? (
                <h2 key={i} className="display mt-6 text-4xl">
                  {para.slice(3)}
                </h2>
              ) : (
                <p key={i} className="body-copy text-silver">
                  {para}
                </p>
              ),
            )}
          </div>
          <div className="mt-12 border-t border-dark-grey pt-6">
            <ShareLinks title={article.title} path={`/news/${article.slug}/`} />
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="wrap mt-24 border-t border-dark-grey pt-12">
          <h2 id="related-heading" className="display mb-10 text-5xl">
            Related
          </h2>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
