import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { partnerOpportunities } from "@/content/brand";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import Emblem from "@/components/brand/Emblem";
import { Arrow } from "@/components/apparel/ShopLink";

export const metadata = pageMeta("Partners", "Partner with SOVEREIGN — competitive esports, apparel collaborations, content production, digital campaigns and community activations.", "/partners/");

export default function PartnersPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-black pb-20 pt-[calc(var(--sv-header-h)+4rem)] md:pb-28">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-off-white [clip-path:polygon(40%_0,100%_0,100%_100%,0_100%)] md:block" aria-hidden="true">
          <Emblem className="absolute -right-[10%] bottom-[8%] h-auto w-[85%] text-black" />
        </div>
        <div className="wrap relative z-[2]">
          <p className="eyebrow text-silver">Partnerships</p>
          <MaskedHeadline lines={["Build it", "with us."]} as="h1" immediate className="display mt-6 text-[clamp(4rem,13vw,13rem)]" />
          <p className="body-copy mt-10 max-w-xl text-silver">
            SOVEREIGN is an emerging, independent esports and entertainment organization at the start of its story. We have no partners to list yet — we are looking for the first ones: brands who want to grow with a team that takes competition, design and culture seriously, and who value honest work over inflated promises.
          </p>
          <Link href="/contact/?type=partnerships" className="btn btn-solid mt-10">
            Partnership inquiry <Arrow />
          </Link>
        </div>
      </section>

      <section aria-labelledby="opps-heading" className="py-24 md:py-32">
        <div className="wrap">
          <h2 id="opps-heading" className="eyebrow mb-10 text-silver">
            Opportunities
          </h2>
          <ul className="border-t border-dark-grey">
            {partnerOpportunities.map((o, i) => (
              <Reveal key={o.title}>
                <li className="group grid gap-4 border-b border-dark-grey py-8 transition-colors hover:bg-graphite md:grid-cols-[6rem_1.2fr_1fr] md:items-baseline md:px-4">
                  <span className="display text-2xl text-dark-grey group-hover:text-silver">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display text-4xl md:text-6xl">{o.title}</h3>
                  <p className="text-sm leading-relaxed text-silver md:text-base">{o.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-light bg-off-white py-20 text-black md:py-28">
        <div className="wrap flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="display max-w-4xl text-[clamp(3rem,7vw,6.5rem)]">Let&rsquo;s talk about what we could make together.</p>
          <Link href="/contact/?type=partnerships" className="btn btn-solid shrink-0">
            Start a conversation
          </Link>
        </div>
      </section>
    </>
  );
}
