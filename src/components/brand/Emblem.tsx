import { EMBLEM_PATH, EMBLEM_VIEWBOX } from "./geometry";

/** The official crown emblem. Colour follows `currentColor`; never stretch it (aspect ratio is fixed). */
export default function Emblem({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={EMBLEM_VIEWBOX} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} preserveAspectRatio="xMidYMid meet">
      <path d={EMBLEM_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
