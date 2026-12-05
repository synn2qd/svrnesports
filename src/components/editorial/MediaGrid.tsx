/* eslint-disable @next/next/no-img-element */
import type { MediaItem } from "@/lib/types";
import { formatDate } from "@/lib/format";

const kindLabel = { youtube: "Video", twitch: "Live", short: "Short", release: "Release" } as const;

function hrefOf(m: MediaItem) {
  if (m.kind === "youtube") return `https://www.youtube.com/watch?v=${m.ref}`;
  if (m.kind === "twitch") return `https://www.twitch.tv/${m.ref}`;
  return m.ref;
}

/** Content grid. YouTube videos load a privacy-friendly embed; everything else links out. */
export default function MediaGrid({ items }: { items: MediaItem[] }) {
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m) => (
        <article key={m.kind + m.ref}>
          {m.kind === "youtube" ? (
            <div className="aspect-video bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${m.ref}`}
                title={m.title}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <a href={hrefOf(m)} target="_blank" rel="noopener noreferrer" className="group block aspect-video overflow-hidden bg-black">
              {m.thumbnail ? (
                <img src={m.thumbnail} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <span className="display flex h-full items-center justify-center text-5xl text-dark-grey">{kindLabel[m.kind]}</span>
              )}
            </a>
          )}
          <p className="eyebrow mt-4 text-[0.62rem] text-silver">
            {kindLabel[m.kind]}
            {m.date ? ` · ${formatDate(m.date)}` : ""}
          </p>
          <h3 className="mt-1 font-semibold">
            <a href={hrefOf(m)} target="_blank" rel="noopener noreferrer" className="u-link">
              {m.title}
            </a>
          </h3>
        </article>
      ))}
    </div>
  );
}
