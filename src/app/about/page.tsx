import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import { leadership, philosophy, values } from "@/content/brand";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import PageIntro from "@/components/layout/PageIntro";
import Emblem from "@/components/brand/Emblem";

export const metadata = pageMeta("About", "Who SOVEREIGN is: an independent esports, apparel, entertainment and lifestyle organization from North America.", "/about/");

const chapters = [
  { n: "01", title: "Who we are", text: `SOVEREIGN is an independent esports, apparel, entertainment and lifestyle organization from ${site.region}, launching in ${site.established}. Competition is at our core; apparel, content and culture are built around it.` },
  { n: "02", title: "Why we exist", text: "We want to build a competitive organization people are proud to represent — and a brand they would wear even if they never watched a match." },
  { n: "03", title: "Competitive ambition", text: "Our first division is Fortnite. We are building it patiently and will announce players, events and results only when they are real." },
  { n: "04", title: "Apparel", text: "Our apparel division releases numbered drops, beginning with DROP 001. It funds and represents the organization, and is designed to stand on its own." },
  { n: "05", title: "Entertainment & culture", text: "SOVEREIGN MEDIA will bring creators, streams and original stories from inside the organization to the community around it." },
  { n: "06", title: "Talent development", text: "We want to find players and creators early and give them structure, presentation and a brand worth representing." },
  { n: "07", title: "Long-term vision", text: "Become an internationally recognized organization — one division, one drop, one season at a time." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About SOVEREIGN" title={["Independent", "by design."]} intro={philosophy.body} variant="split" />

      <section aria-label="Our story" className="py-20 md:py-28">
        <div className="wrap">
          {chapters.map((c, i) => (
            <Reveal key={c.n}>
              <article className={`grid gap-6 border-t border-dark-grey py-10 md:grid-cols-12 md:py-14 ${i % 2 ? "md:[&>div]:col-start-6" : ""}`}>
                <p className="display text-3xl text-dark-grey md:col-span-1">{c.n}</p>
                <div className="md:col-span-7">
                  <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">{c.title}</h2>
                  <p className="body-copy mt-4 max-w-2xl text-silver">{c.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-heading" className="grain on-light relative overflow-hidden bg-off-white py-24 text-black md:py-36">
        <div className="wrap relative z-[2]">
          <div id="values-heading">
            <MaskedHeadline lines={["What we", "stand on."]} className="display text-[clamp(3.5rem,10vw,9rem)]" />
          </div>
          <ol className="mt-16 grid gap-px bg-black/15 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.name} className="bg-off-white p-8 md:p-10">
                <p className="eyebrow text-dark-grey">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-6 text-4xl">{v.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-grey">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="leadership-heading" className="py-24 md:py-32">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_2fr]">
          <h2 id="leadership-heading" className="display text-5xl md:text-6xl">
            Leadership
          </h2>
          {leadership.length ? (
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.map((p) => (
                <li key={p.name}>
                  <p className="display text-3xl">{p.name}</p>
                  <p className="text-sm text-silver">{p.role}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="body-copy max-w-xl text-silver">The people behind SOVEREIGN will be introduced here.</p>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-dark-grey bg-black py-24">
        <Emblem className="pointer-events-none absolute -right-[8%] top-1/2 h-auto w-[40%] -translate-y-1/2 text-graphite" />
        <div className="wrap relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="display max-w-3xl text-[clamp(3rem,7vw,6rem)]">{site.slogan}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/teams/" className="btn btn-solid">
              Our teams
            </Link>
            <Link href="/apparel/" className="btn btn-ghost">
              Apparel
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
