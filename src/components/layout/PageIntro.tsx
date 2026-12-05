import { MaskedHeadline } from "@/components/motion/Reveal";
import Emblem from "@/components/brand/Emblem";

/** Opening block for inner pages. `variant` changes the composition so pages don't repeat one layout. */
export default function PageIntro({ eyebrow, title, intro, variant = "left", children }: { eyebrow: string; title: string[]; intro?: string; variant?: "left" | "split" | "light"; children?: React.ReactNode }) {
  const light = variant === "light";
  return (
    <section className={`grain relative overflow-hidden pt-[calc(var(--sv-header-h)+4rem)] ${light ? "on-light bg-off-white text-black" : "bg-obsidian"} pb-16 md:pb-24`}>
      {variant === "split" && <div className="absolute inset-y-0 right-0 w-[38%] bg-black [clip-path:polygon(30%_0,100%_0,100%_100%,0_100%)]" aria-hidden="true" />}
      <Emblem className={`pointer-events-none absolute -right-[12%] bottom-[-18%] h-auto w-[60%] ${light ? "text-[#e6e6e6]" : "text-graphite"}`} />
      <div className={`wrap relative z-[2] ${variant === "split" ? "grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end" : ""}`}>
        <div>
          <p className={`eyebrow ${light ? "text-dark-grey" : "text-silver"}`}>{eyebrow}</p>
          <MaskedHeadline lines={title} as="h1" immediate className="display mt-6 text-[clamp(3.75rem,12vw,12rem)]" />
        </div>
        {(intro || children) && (
          <div className={variant === "split" ? "" : "mt-10 max-w-2xl"}>
            {intro && <p className={`body-copy ${light ? "text-dark-grey" : "text-silver"}`}>{intro}</p>}
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
