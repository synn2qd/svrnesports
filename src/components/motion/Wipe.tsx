"use client";
import { motion } from "motion/react";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Shape that wipes into place from a collapsed clip-path (used for precision-cut panels). */
export function Wipe({ from, to, className, delay = 0, style }: { from: string; to: string; className?: string; delay?: number; style?: React.CSSProperties }) {
  return <motion.div aria-hidden="true" className={className} style={style} initial={{ clipPath: from }} animate={{ clipPath: to }} transition={{ duration: 1.2, delay, ease }} />;
}

/** Element that slides in once along the emblem's diagonal. */
export function Slide({ children, className, delay = 0, x = -120, y = 60 }: { children?: React.ReactNode; className?: string; delay?: number; x?: number; y?: number }) {
  return (
    <motion.div aria-hidden="true" className={className} initial={{ x, y, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: 1.3, delay, ease }}>
      {children}
    </motion.div>
  );
}
