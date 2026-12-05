import Link from "next/link";
import { teams, recruitment } from "@/content/esports";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/apparel/ShopLink";
import Emblem from "@/components/brand/Emblem";

/** OUR TEAMS — the first and largest content block on the homepage. */
export default function TeamsFeature() {
  const team = teams[0];
  return (
    <section aria-labelledby="teams-heading" className="relative bg-obsidian py-20 md:py-32">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <p className="eyebrow text-silver">Competitive</p>
            <div id="teams-heading">
              <MaskedHeadline lines={["Our teams"]} className="display mt-4 text-[clamp(4.25rem,13vw,13rem)]" />
            </div>
          </div>
          <Reveal className="md:pb-6">
            <p className="body-copy max-w-md text-silver">
              SOVEREIGN is a competitive organization first. Every division is built to compete at the highest level it can reach — and to represent the crown properly while doing it.
            </p>
            <Link href="/teams/" className="eyebrow u-link mt-6 inline-flex items-center gap-3 text-white">
              All teams <Arrow />
            </Link>
          </Reveal>
        </div>

        {team && (
          <Reveal className="mt-14 md:mt-20">
            <article aria-labelledby={`div-${team.slug}`} className="grain relative grid overflow-hidden border border-dark-grey bg-black lg:grid-cols-[1.35fr_1fr]">
              {/* left: division identity */}
              <div className="relative min-h-[26rem] overflow-hidden p-7 md:p-12">
                <div aria-hidden="true" className="absolute inset-0 bg-[repeating-linear-gradient(153.43deg,transparent_0_46px,#141414_46px_58px)]" />
                <Emblem className="absolute -bottom-10 -right-16 h-auto w-[55%] text-[#161616]" />
                <div className="relative flex h-full flex-col justify-between gap-16">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="eyebrow bg-white px-3 py-2 text-[0.62rem] text-black">Division 01</span>
                    <span className="eyebrow border border-silver px-3 py-[0.45rem] text-[0.62rem] text-silver">{team.statusLabel}</span>
                  </div>
                  <div>
                    <h3 id={`div-${team.slug}`} className="display text-[clamp(4.5rem,12vw,11rem)] leading-[0.82]">
                      {team.game}
                    </h3>
                    <p className="display mt-2 text-2xl text-silver md:text-3xl">SOVEREIGN {team.game} · {team.region}</p>
                  </div>
                </div>
              </div>
              {/* right: division information */}
              <div className="flex flex-col justify-between gap-10 border-t border-dark-grey bg-graphite p-7 md:p-12 lg:border-l lg:border-t-0">
                <dl className="grid grid-cols-2 gap-px bg-dark-grey">
                  {[
                    ["Game", team.game],
                    ["Region", team.region],
                    ["Roster", team.players.length ? `${team.players.length} players` : "To be announced"],
                    ["Recruitment", recruitment.open ? "Open" : "Closed"],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-graphite py-4 pr-4">
                      <dt className="eyebrow text-[0.6rem] text-silver">{k}</dt>
                      <dd className="display mt-2 text-2xl">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-sm leading-relaxed text-silver">{team.intro}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/teams/#${team.slug}`} className="btn btn-solid">
                    View division <Arrow />
                  </Link>
                  <Link href="/contact/?type=competitive" className="btn btn-ghost">
                    Apply to compete
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {team && (
          <ol className="mt-5 grid gap-px bg-dark-grey md:grid-cols-3">
            {team.focus.map((f, i) => (
              <li key={f.title} className="bg-obsidian p-7 md:p-9">
                <Reveal delay={i * 0.08}>
                  <p className="display text-xl text-dark-grey">{String(i + 1).padStart(2, "0")}</p>
                  <h4 className="display mt-4 text-3xl">{f.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
