import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import { events, recruitment, results, teams } from "@/content/esports";
import { formatDate } from "@/lib/format";
import { MaskedHeadline, Reveal } from "@/components/motion/Reveal";
import { Wipe } from "@/components/motion/Wipe";
import PlayerProfile from "@/components/esports/PlayerProfile";
import { Arrow } from "@/components/apparel/ShopLink";

export const metadata = pageMeta("Teams", "SOVEREIGN's competitive divisions. Fortnite is our first division, in development in North America — roster announcement to come.", "/teams/");

export default function TeamsPage() {
  const hasRecord = results.length > 0 || events.length > 0;
  return (
    <>
      {/* Intro */}
      <section className="grain relative isolate overflow-hidden bg-black pb-16 pt-[calc(var(--sv-header-h)+4rem)] md:pb-24">
        <Wipe className="absolute inset-0 bg-off-white" from="polygon(100% 0,100% 0,100% 100%,100% 100%)" to="polygon(76% 0,100% 0,100% 100%,60% 100%)" />
        <div className="wrap relative">
          <p className="eyebrow mix-blend-difference">SOVEREIGN · Competitive</p>
          <div className="mix-blend-difference">
            <MaskedHeadline lines={["Teams"]} as="h1" immediate className="display mt-6 text-[clamp(6rem,24vw,24rem)] leading-[0.8]" />
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1fr]">
            <p className="body-copy max-w-xl text-silver">
              Competition is the core of SOVEREIGN. We build each division patiently — scouting, preparation and presentation held to one standard — and only announce what is official.
            </p>
            <p className="display self-end text-3xl mix-blend-difference md:justify-self-end md:text-5xl">{site.slogan}</p>
          </div>
        </div>
      </section>

      {/* Game selection */}
      <nav aria-label="Divisions" className="border-y border-dark-grey bg-obsidian">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-3 py-5">
          <span className="eyebrow text-[0.62rem] text-silver">Divisions</span>
          {teams.map((t, i) => (
            <a key={t.slug} href={`#${t.slug}`} className="group flex items-baseline gap-3">
              <span className="display text-xl text-dark-grey">{String(i + 1).padStart(2, "0")}</span>
              <span className="display u-link text-3xl">{t.game}</span>
              <span className="eyebrow text-[0.58rem] text-silver">{t.statusLabel}</span>
            </a>
          ))}
          <span className="eyebrow ml-auto text-[0.6rem] text-dark-grey">More titles when the time is right</span>
        </div>
      </nav>

      {teams.map((t) => (
        <section key={t.slug} id={t.slug} aria-labelledby={`${t.slug}-title`} className="scroll-mt-24 py-20 md:py-28">
          <div className="wrap">
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <p className="eyebrow text-silver">
                  Division · {t.region}
                </p>
                <h2 id={`${t.slug}-title`} className="display mt-4 text-[clamp(5rem,16vw,15rem)] leading-[0.8]">
                  {t.game}
                </h2>
              </div>
              <Reveal>
                <span className="eyebrow inline-block bg-white px-3 py-2 text-[0.62rem] text-black">{t.statusLabel}</span>
                <p className="body-copy mt-5 text-silver">{t.intro}</p>
              </Reveal>
            </div>

            {t.players.length ? (
              <div className="mt-16">
                <h3 className="eyebrow mb-8 text-silver">Roster</h3>
                <div className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
                  {t.players.map((p) => (
                    <PlayerProfile key={p.alias} player={p} game={t.game} />
                  ))}
                </div>
              </div>
            ) : (
              <Reveal className="mt-16">
                <div className="grid gap-px bg-dark-grey md:grid-cols-3">
                  {t.focus.map((f, i) => (
                    <div key={f.title} className="bg-obsidian p-7 md:p-10">
                      <p className="display text-xl text-dark-grey">{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="display mt-6 text-4xl">{f.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-silver">{f.text}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm text-silver">The roster will be revealed here and in the newsroom when it is official.</p>
              </Reveal>
            )}

            {t.socials.length > 0 && (
              <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-dark-grey pt-6">
                {t.socials.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="display u-link text-3xl">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* Results & events — only when there is something real to show */}
      <section aria-labelledby="record-heading" className="border-t border-dark-grey bg-black py-16 md:py-24">
        <div className="wrap">
          <h2 id="record-heading" className="display text-5xl md:text-7xl">
            Results &amp; schedule
          </h2>
          {hasRecord ? (
            <div className="mt-10 grid gap-14 md:grid-cols-2">
              {results.length > 0 && (
                <ul className="border-t border-dark-grey">
                  {results.map((r) => (
                    <li key={r.event + r.date} className="grid grid-cols-[1fr_auto] gap-4 border-b border-dark-grey py-4">
                      <div>
                        <p className="font-semibold">{r.url ? <a href={r.url} className="u-link" target="_blank" rel="noopener noreferrer">{r.event}</a> : r.event}</p>
                        <p className="text-xs text-silver">
                          {r.team} · {formatDate(r.date)}
                        </p>
                      </div>
                      <p className="display text-3xl">{r.placement}</p>
                    </li>
                  ))}
                </ul>
              )}
              {events.length > 0 && (
                <ul className="border-t border-dark-grey">
                  {events.map((e) => (
                    <li key={e.name + e.date} className="flex justify-between gap-4 border-b border-dark-grey py-4">
                      <span className="font-semibold">{e.url ? <a href={e.url} className="u-link" target="_blank" rel="noopener noreferrer">{e.name}</a> : e.name}</span>
                      <span className="shrink-0 text-sm text-silver">
                        {e.team} · {formatDate(e.date)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <p className="body-copy mt-6 max-w-xl text-silver">Verified results and confirmed events will be published here once our divisions begin competing.</p>
          )}
        </div>
      </section>

      {/* Recruitment */}
      <section aria-labelledby="recruit-heading" className="on-light relative overflow-hidden bg-off-white py-20 text-black md:py-32">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[35%] bg-[repeating-linear-gradient(153.43deg,transparent_0_40px,#e2e2e0_40px_52px)]" />
        <div className="wrap relative grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="eyebrow text-dark-grey">Recruitment {recruitment.open ? "· Open" : "· Closed"}</p>
            <div id="recruit-heading">
              <MaskedHeadline lines={[recruitment.headline]} className="display mt-6 text-[clamp(4rem,11vw,10rem)]" />
            </div>
          </div>
          <div>
            <p className="body-copy text-dark-grey">{recruitment.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/?type=competitive" className="btn btn-solid">
                Apply to compete <Arrow />
              </Link>
              <Link href="/creators/" className="btn btn-ghost">
                Creators
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
