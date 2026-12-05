import Link from "next/link";
import { site } from "@/config/site";
import { MaskedHeadline } from "@/components/motion/Reveal";
import { Slide, Wipe } from "@/components/motion/Wipe";
import Parallax from "@/components/motion/Parallax";
import { Arrow } from "@/components/apparel/ShopLink";

/**
 * Organization hero. Built from the X-header language: a black field, a precision-cut light panel,
 * type that inverts where it crosses the cut (mix-blend difference), oversized SVRN lettering and the S-cut bar.
 */
export default function HomeHero() {
  const panel = "polygon(var(--p1) 0, 100% 0, 100% 100%, var(--p2) 100%)";
  return (
    <section
      aria-labelledby="hero-title"
      className="grain relative isolate h-[100svh] min-h-[44rem] overflow-hidden bg-black [--p1:84%] [--p2:66%] md:[--p1:70%] md:[--p2:50%]"
    >
      {/* oversized background lettering */}
      <Parallax distance={90} className="pointer-events-none absolute inset-x-0 top-[6%]">
        <p aria-hidden="true" className="display whitespace-nowrap pl-[2vw] text-[clamp(14rem,44vw,46rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_#2c2c2c]">
          SVRN
        </p>
      </Parallax>

      {/* precision-cut light panel */}
      <Wipe className="absolute inset-0 bg-off-white" from="polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" to={panel} />

      {/* halftone where the panel meets the field */}
      <div aria-hidden="true" className="halftone absolute bottom-0 left-[34%] h-[42%] w-[34%] text-[#2a2a2a] [mask-image:radial-gradient(ellipse_at_70%_100%,#000_20%,transparent_70%)]" />

      {/* S-cut bar — inverts whatever it crosses */}
      <Slide className="pointer-events-none absolute inset-0 mix-blend-difference" delay={0.5}>
        <div className="absolute inset-0 bg-[#8c8c8c] [clip-path:polygon(0_58%,46%_0,51%_0,0_66%)]" />
        <div className="absolute inset-0 bg-white [clip-path:polygon(34%_100%,88%_0,88.5%_0,34.8%_100%)]" />
      </Slide>

      <div className="wrap relative flex h-full flex-col justify-between pb-10 pt-[calc(var(--sv-header-h)+2rem)] md:pb-14">
        <div className="flex items-start justify-between mix-blend-difference">
          <p className="eyebrow text-white">Esports · Apparel · Entertainment</p>
          <p className="eyebrow hidden text-white sm:block">
            Est. {site.established} · {site.region}
          </p>
        </div>

        <div>
          <div className="mix-blend-difference text-white">
            <MaskedHeadline lines={["SOVEREIGN"]} as="h1" immediate delay={0.2} className="display text-[clamp(5rem,19.5vw,22rem)] leading-[0.8]" />
          </div>
          <span id="hero-title" className="sr-only">
            SOVEREIGN — esports and entertainment organization
          </span>
          <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-[1fr_auto] md:items-end">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 mix-blend-difference">
                <p className="display text-[clamp(2rem,4.5vw,4rem)] text-white">{site.slogan}</p>
                <p className="display text-[clamp(1.5rem,3vw,2.5rem)] text-silver">{site.hashtag}</p>
              </div>
              <div className="flex flex-col items-start gap-3 sm:flex-row">
                <Link href="/teams/" className="btn btn-solid">
                  Explore our teams <Arrow />
                </Link>
                <Link href="/apparel/" className="btn btn-ghost bg-black/40 backdrop-blur-[2px]">
                  Discover apparel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
