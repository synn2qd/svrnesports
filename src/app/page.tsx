import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/config/site";
import { teaser } from "@/config/teaser";
import { allArticles } from "@/content/news";
import { philosophy } from "@/content/brand";
import { recruitment } from "@/content/esports";
import HomeHero from "@/components/home/HomeHero";
import TeaserHero from "@/components/home/TeaserHero";
import TeamsFeature from "@/components/home/TeamsFeature";
import ApparelFeature from "@/components/home/ApparelFeature";
import MoreThanATeam from "@/components/home/MoreThanATeam";
import MediaFeature from "@/components/home/MediaFeature";
import Marquee from "@/components/brand/Marquee";
import StatusBoard from "@/components/editorial/StatusBoard";
import ArticleCard from "@/components/editorial/ArticleCard";
import Community from "@/components/editorial/Community";
import { Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/apparel/ShopLink";

export const metadata: Metadata = { title: { absolute: `${site.name} — ${site.slogan}` }, alternates: { canonical: "/" } };

export default function Home() {
  const news = allArticles().slice(0, 3);
  return (
    <>
      {teaser.enabled ? <TeaserHero name={site.name} established={site.established} /> : <HomeHero />}
      <TeamsFeature />
      {recruitment.open && <Marquee items={["Recruitment open", "Fortnite", "North America", site.hashtag]} />}
      <ApparelFeature />
      <MoreThanATeam />
      <MediaFeature />

      {/* News: real articles, or one consolidated pre-launch board */}
      <section aria-labelledby="news-heading" className="py-20 md:py-28">
        <div className="wrap">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-silver">Newsroom</p>
              <h2 id="news-heading" className="display mt-4 text-[clamp(3rem,8vw,7rem)]">
                {news.length ? "Latest news" : "What's next"}
              </h2>
            </div>
            <Link href="/news/" className="eyebrow u-link inline-flex items-center gap-3 text-white">
              Newsroom <Arrow />
            </Link>
          </div>
          {news.length ? (
            <div className="grid gap-x-6 gap-y-14 md:grid-cols-[1.4fr_1fr_1fr]">
              {news.map((a, i) => (
                <Reveal key={a.slug} delay={i * 0.08}>
                  <ArticleCard article={a} large={i === 0} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <StatusBoard />
            </Reveal>
          )}
        </div>
      </section>

      {/* Organization: about + partners */}
      <section aria-label="The organization" className="grid md:grid-cols-2">
        <Link href="/about/" className="on-light group relative flex min-h-[24rem] flex-col justify-between overflow-hidden bg-off-white p-8 text-black md:p-14">
          <p className="eyebrow text-dark-grey">About</p>
          <div>
            <p className="display text-[clamp(3rem,6vw,5.5rem)] transition-transform duration-500 group-hover:translate-x-2">{philosophy.headline}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-dark-grey">{philosophy.body}</p>
          </div>
        </Link>
        <Link href="/partners/" className="group relative flex min-h-[24rem] flex-col justify-between overflow-hidden bg-black p-8 md:p-14">
          <p className="eyebrow text-silver">Partners</p>
          <div>
            <p className="display text-[clamp(3rem,6vw,5.5rem)] transition-transform duration-500 group-hover:translate-x-2">Build it with us.</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-silver">Esports, apparel collaborations, content production and digital campaigns with an independent organization at the start of its story.</p>
          </div>
        </Link>
      </section>

      <Community />
    </>
  );
}
