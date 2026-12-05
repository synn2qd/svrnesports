import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { allArticles, featuredArticle, usedCategories, earlyAccessUrl } from "@/content/news";
import { formatDate } from "@/lib/format";
import ArticleCard from "@/components/editorial/ArticleCard";
import NewsIndex from "@/components/editorial/NewsIndex";
import StatusBoard from "@/components/editorial/StatusBoard";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/apparel/ShopLink";

export const metadata = pageMeta("News", "Official SOVEREIGN announcements: competitive news, signings, apparel drops, partnerships, organization updates and content releases.", "/news/");

export default function NewsPage() {
  const all = allArticles();
  const featured = featuredArticle();
  const rest = all.filter((a) => a.slug !== featured?.slug);
  return (
    <>
      {/* Masthead */}
      <section className="border-b border-dark-grey pt-[calc(var(--sv-header-h)+3rem)]">
        <div className="wrap">
          <div className="flex items-center justify-between border-b border-dark-grey pb-4">
            <p className="eyebrow text-[0.62rem] text-silver">The SOVEREIGN newsroom</p>
            <p className="eyebrow text-[0.62rem] text-silver">{all.length ? `Updated ${formatDate(all[0].date)}` : "Official announcements only"}</p>
          </div>
          <MaskedHeadline lines={["Newsroom"]} as="h1" immediate className="display py-6 text-[clamp(4.5rem,17vw,17rem)] leading-[0.82]" />
        </div>
      </section>

      {featured ? (
        <section className="py-16 md:py-24">
          <div className="wrap">
            <Reveal>
              <ArticleCard article={featured} large />
            </Reveal>
            {rest.length > 0 && (
              <div className="mt-24">
                <h2 className="display mb-8 text-5xl">Latest</h2>
                <NewsIndex articles={rest} categories={usedCategories()} />
              </div>
            )}
          </div>
        </section>
      ) : (
        <section aria-labelledby="prelaunch-heading" className="py-16 md:py-24">
          <div className="wrap">
            <div className="mb-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
              <h2 id="prelaunch-heading" className="display text-[clamp(2.75rem,6vw,5.5rem)]">
                The first announcements are on their way.
              </h2>
              <p className="body-copy text-silver md:justify-self-end">
                Roster reveals, signings, drop dates and partnerships will be published here first. Until then, here is where everything stands.
              </p>
            </div>
            <StatusBoard />
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href={earlyAccessUrl} rel="noopener" className="btn btn-solid">
                Get notified <Arrow />
              </a>
              <Link href="/contact/?type=media" className="eyebrow u-link text-silver hover:text-white">
                Media inquiries
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
