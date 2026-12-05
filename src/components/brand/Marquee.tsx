/** Slow scrolling brand band. Purely decorative, hidden from assistive tech, static with reduced motion. */
export default function Marquee({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden border-y py-4 ${tone === "light" ? "border-black bg-white text-black" : "border-dark-grey bg-black text-white"}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="display flex items-center px-6 text-3xl md:text-5xl">
                {t}
                <svg viewBox="0 0 20 10" className="ml-12 h-3 w-6 fill-current" aria-hidden="true"><polygon points="0,10 20,0 20,4 8,10" /></svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
