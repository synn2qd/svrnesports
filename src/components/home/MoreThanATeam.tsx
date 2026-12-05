/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { products } from "@/content/products";
import { MaskedHeadline, Reveal, ImageReveal } from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";

const pillars = [
  { title: "Competition", text: "A competitive division at the heart of everything we do.", href: "/teams/" },
  { title: "Apparel", text: "Numbered drops designed to be worn on match day and every day.", href: "/apparel/" },
  { title: "Entertainment", text: "Creators, streams and original series under SOVEREIGN MEDIA.", href: "/creators/" },
  { title: "Culture", text: "A community that carries the crown — #SVRNWIN.", href: "/about/" },
];

/** Editorial section connecting competition, apparel, entertainment and culture. Uses supplied product photography. */
export default function MoreThanATeam() {
  const details = products.flatMap((p) => p.details ?? []);
  const graphic = details[0];
  const sleeve = details[1];
  return (
    <section aria-labelledby="mtat-heading" className="on-light relative overflow-hidden bg-off-white py-20 text-black md:py-32">
      <div className="wrap">
        <div id="mtat-heading">
          <MaskedHeadline lines={["More than", "a team."]} className="display text-[clamp(4.5rem,15vw,15.5rem)] leading-[0.84]" />
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-12 md:gap-8">
          {sleeve && (
            <div className="hidden md:col-span-3 md:block">
              <Parallax distance={70} className="h-full">
                <ImageReveal className="aspect-[1/3] max-h-[34rem] overflow-hidden bg-black">
                  <img src={sleeve.src} alt={sleeve.alt} loading="lazy" className="h-full w-full object-cover" />
                </ImageReveal>
              </Parallax>
            </div>
          )}
          <div className="md:col-span-5 md:pt-24">
            <ul className="border-t border-black/20">
              {pillars.map((p, i) => (
                <li key={p.title} className="border-b border-black/20">
                  <Reveal delay={i * 0.06}>
                    <Link href={p.href} className="group grid grid-cols-[1fr_auto] items-baseline gap-4 py-5">
                      <span>
                        <span className="display block text-4xl transition-transform duration-300 group-hover:translate-x-2 md:text-5xl">{p.title}</span>
                        <span className="mt-1 block text-sm text-dark-grey">{p.text}</span>
                      </span>
                      <span aria-hidden="true" className="display text-2xl text-dark-grey">→</span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          {graphic && (
            <div className="md:col-span-4">
              <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-black [clip-path:polygon(0_0,100%_0,100%_100%,18%_100%)]">
                <img src={graphic.src} alt={graphic.alt} loading="lazy" className="h-full w-full object-cover" />
              </ImageReveal>
              <p className="eyebrow mt-4 text-[0.62rem] text-dark-grey">DROP 001 · back crest detail</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
