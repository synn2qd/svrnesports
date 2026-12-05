/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { creatorRecruitment, creators, media } from "@/content/creators";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import MediaGrid from "@/components/editorial/MediaGrid";
import { Arrow } from "@/components/apparel/ShopLink";

export const metadata = pageMeta("Creators", "SOVEREIGN MEDIA — the creators, streams, videos and short-form content of SOVEREIGN.", "/creators/");

const formats = [
  { name: "Live", text: "Competitive streams, scrims and community nights." },
  { name: "Video", text: "Original series, match stories and behind the scenes." },
  { name: "Short-form", text: "Clips, drops and moments made for the feed." },
  { name: "Releases", text: "Official announcements and media assets." },
];

export default function CreatorsPage() {
  const videos = media.filter((m) => m.kind === "youtube");
  const live = media.filter((m) => m.kind === "twitch");
  const shorts = media.filter((m) => m.kind === "short");
  const releases = media.filter((m) => m.kind === "release");
  return (
    <>
      <section className="grain relative overflow-hidden bg-graphite pb-16 pt-[calc(var(--sv-header-h)+4rem)] md:pb-24">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[45%] bg-black [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)]" />
        <div className="wrap relative">
          <p className="eyebrow text-silver">Entertainment</p>
          <MaskedHeadline lines={["SOVEREIGN", "MEDIA"]} as="h1" immediate className="display mt-6 text-[clamp(4.5rem,15vw,15rem)] leading-[0.82]" />
          <p className="body-copy mt-10 max-w-xl text-silver">
            The creators, streams and stories behind the crown. SOVEREIGN MEDIA is where competition, apparel and culture meet the people who follow them.
          </p>
        </div>
      </section>

      {/* Creators */}
      <section aria-labelledby="creators-heading" className="py-20 md:py-28">
        <div className="wrap">
          <h2 id="creators-heading" className="display text-[clamp(3rem,7vw,6rem)]">
            Creators
          </h2>
          {creators.length ? (
            <div className="mt-12 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {creators.map((c) => (
                <article key={c.name}>
                  <div className="aspect-[3/4] overflow-hidden bg-graphite">
                    {c.photo ? <img src={c.photo} alt={c.name} loading="lazy" className="h-full w-full object-cover" /> : <span className="display flex h-full items-end p-5 text-5xl text-dark-grey">{c.name}</span>}
                  </div>
                  <h3 className="display mt-4 text-4xl">{c.name}</h3>
                  <p className="eyebrow mt-1 text-[0.62rem] text-silver">{c.focus}</p>
                  <p className="mt-3 text-sm leading-relaxed text-silver">{c.bio}</p>
                  <ul className="mt-4 flex flex-wrap gap-4">
                    {c.socials.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="eyebrow u-link text-[0.62rem]">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <Reveal className="mt-10 grid gap-10 border-t border-dark-grey pt-10 md:grid-cols-[1fr_1fr]">
              <p className="display text-[clamp(2.25rem,4.5vw,4rem)]">Our first creators will be introduced here.</p>
              <div>
                <p className="body-copy text-silver">{creatorRecruitment.text}</p>
                {creatorRecruitment.open && (
                  <Link href="/contact/?type=creator" className="btn btn-solid mt-8">
                    Apply as a creator <Arrow />
                  </Link>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Content */}
      {media.length > 0 ? (
        <section aria-label="Content" className="border-t border-dark-grey py-20 md:py-28">
          <div className="wrap flex flex-col gap-20">
            {[
              ["Video", videos],
              ["Live", live],
              ["Short-form", shorts],
              ["Releases", releases],
            ].map(([title, items]) =>
              (items as typeof media).length ? (
                <div key={title as string}>
                  <h2 className="display mb-8 text-5xl">{title as string}</h2>
                  <MediaGrid items={items as typeof media} />
                </div>
              ) : null,
            )}
          </div>
        </section>
      ) : (
        <section aria-labelledby="formats-heading" className="on-light bg-off-white py-20 text-black md:py-28">
          <div className="wrap grid gap-12 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 id="formats-heading" className="display text-[clamp(3rem,6vw,5.5rem)]">
                What we&rsquo;ll make
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-dark-grey">Content goes live here as it is published — videos play right on this page.</p>
            </div>
            <ul className="border-t border-black/20">
              {formats.map((f) => (
                <li key={f.name} className="grid gap-2 border-b border-black/20 py-6 sm:grid-cols-[12rem_1fr] sm:items-baseline">
                  <span className="display text-4xl">{f.name}</span>
                  <span className="text-sm text-dark-grey">{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
