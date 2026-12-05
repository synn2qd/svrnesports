/* eslint-disable @next/next/no-img-element */
/** The official SOVEREIGN wordmark (served as a static SVG so it is cached once). */
export default function Wordmark({ tone = "white", className }: { tone?: "white" | "black"; className?: string }) {
  return <img src={`/brand/sovereign-wordmark-${tone}.svg`} alt="SOVEREIGN" className={className} width={1082} height={100} />;
}
