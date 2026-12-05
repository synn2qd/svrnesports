"use client";
import { motion } from "motion/react";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Fades content up once as it enters the viewport. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose lines slide up from behind a mask. Pass each line as an array item.
 *  The in-view trigger sits on the visible wrapper (a fully masked line never "intersects"). */
const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3 } as const;

export function MaskedHeadline({
  lines,
  as = "h2",
  className,
  delay = 0,
  immediate = false,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      aria-label={lines.join(" ")}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -5% 0px" } })}
      transition={{ staggerChildren: 0.09, delayChildren: delay }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
          <motion.span className="block" variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease } } }}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Image wrapper that wipes open along the emblem's diagonal. */
export function ImageReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
      whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease }}
    >
      {children}
    </motion.div>
  );
}
