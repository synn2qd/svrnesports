"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { teaser } from "@/config/teaser";

const ease = [0.2, 0.7, 0.2, 1] as const;
const TARGET = new Date(teaser.target).getTime();
const CUT = "26.565deg"; // the emblem's 1:2 diagonal
const BAR_WIDTHS = ["72%", "46%", "60%"];

type Parts = { days: string; hours: string; minutes: string; seconds: string; done: boolean };

function partsAt(now: number): Parts {
  const s = Math.max(0, Math.floor((TARGET - now) / 1000));
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    days: pad(Math.floor(s / 86400)),
    hours: pad(Math.floor((s % 86400) / 3600)),
    minutes: pad(Math.floor((s % 3600) / 60)),
    seconds: pad(s % 60),
    done: s === 0,
  };
}

/** One of the two giant numerals; slides in from behind a mask. */
function Numeral({ from, delay }: { from: "below" | "above"; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span className="block" initial={{ y: from === "below" ? "105%" : "-105%" }} animate={{ y: "0%" }} transition={{ duration: 1, delay, ease }}>
        01
      </motion.span>
    </span>
  );
}

/** Digits in fixed-width cells so the row does not shift as the numbers change. */
function Digits({ value }: { value: string }) {
  return (
    <span className="display block text-[clamp(2.5rem,7vw,4.5rem)] leading-none">
      {value.split("").map((d, i) => (
        <span key={i} className="inline-block w-[0.56em] text-center">
          {d}
        </span>
      ))}
    </span>
  );
}

/**
 * Countdown teaser. A black field split along the emblem's diagonal, which doubles as the slash in "01/01".
 * It says when, and nothing else. It must not import src/config/site.ts or any content file:
 * whatever it imports is sent to the browser, also while the rest of the site is locked away.
 */
export default function TeaserHero({ name, established }: { name: string; established: number }) {
  // null until the page is running in the browser, so the pre-built HTML never shows a stale time.
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const tick = () => setParts(partsAt(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: "Days", value: parts?.days },
    { label: "Hours", value: parts?.hours },
    { label: "Min", value: parts?.minutes },
    { label: "Sec", value: parts?.seconds },
  ];
  const headline = parts?.done ? teaser.headlineAfter : teaser.headline;
  const fade = (delay: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });

  return (
    <section aria-labelledby="teaser-title" className="grain relative isolate h-[100svh] min-h-[42rem] overflow-hidden bg-black">
      <h1 id="teaser-title" className="sr-only">
        {name}. {teaser.headline} {teaser.dateLabel}.
      </h1>

      <div className="wrap flex h-full flex-col justify-between pb-8 pt-[calc(var(--sv-header-h)+1.5rem)] md:pb-12">
        <motion.div className="flex items-center justify-between" {...fade(0.9)}>
          <p className="eyebrow flex items-center gap-3 text-white">
            <span aria-hidden="true" className="teaser-pulse block h-2 w-2 bg-white" />
            Stand by
          </p>
          <p className="eyebrow text-silver">Est. {established}</p>
        </motion.div>

        <div className="flex flex-col items-center">
          {/* 01 / 01 — the slash is the cut itself. Nothing between here and the section may create a
              stacking context, or the tonal panel would cover the copy instead of sitting behind it. */}
          <div aria-hidden="true" className="display flex items-center text-[clamp(7rem,min(37vw,calc(max(100svh,42rem)-31rem)),38rem)] leading-[0.8]">
            <Numeral from="below" delay={0.15} />
            <span className="relative block w-[0.5em] self-stretch">
              <span className="absolute left-1/2 top-1/2 block h-0 w-0">
                <motion.span
                  className="absolute left-0 top-0 -z-10 block h-[300vmax] w-[150vmax] bg-[#0e0e0e]"
                  style={{ transform: `translateY(-50%) rotate(${CUT})`, transformOrigin: "0 50%" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.4, delay: 0.5, ease }}
                />
                <span className="absolute left-0 top-0 block h-[1.02em] w-[0.035em]" style={{ transform: `translate(-50%, -50%) rotate(${CUT})` }}>
                  <motion.span className="block h-full w-full bg-white" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1, delay: 0.55, ease }} />
                </span>
              </span>
            </span>
            <Numeral from="above" delay={0.25} />
          </div>

          <motion.p className="display mt-6 text-[clamp(2.25rem,6vw,4.75rem)] md:mt-9" {...fade(1)}>
            {headline}
          </motion.p>

          <motion.div
            role="timer"
            aria-label={parts ? `${Number(parts.days)} days, ${Number(parts.hours)} hours and ${Number(parts.minutes)} minutes to go` : "Countdown"}
            className="mt-6 grid w-full max-w-xl grid-cols-4 border-y border-dark-grey md:mt-8"
            {...fade(1.1)}
          >
            {cells.map((c, i) => (
              <div key={c.label} aria-hidden="true" className={`py-4 text-center ${i ? "border-l border-dark-grey" : ""}`}>
                <Digits value={c.value ?? "--"} />
                <span className="eyebrow mt-2 block text-[0.62rem] text-silver">{c.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4" {...fade(1.25)}>
          {teaser.redacted.map((label, i) => (
            <div key={label}>
              <dt className="eyebrow text-[0.62rem] text-silver">{label}</dt>
              <dd className="mt-2">
                <span className="sr-only">Not disclosed</span>
                <span aria-hidden="true" className="block h-3 bg-white" style={{ width: BAR_WIDTHS[i % BAR_WIDTHS.length] }} />
              </dd>
            </div>
          ))}
          <div>
            <dt className="eyebrow text-[0.62rem] text-silver">When</dt>
            <dd className="display mt-2 text-2xl leading-none">
              <time dateTime={teaser.target}>{teaser.dateLabel}</time>
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
