/* eslint-disable @next/next/no-img-element */
import type { Player } from "@/lib/types";
import { formatDate } from "@/lib/format";

/** Reusable player profile: real photo, alias, role, bio, socials, verified accomplishments. */
export default function PlayerProfile({ player, game }: { player: Player; game: string }) {
  const id = `player-${player.alias.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <article id={id} aria-labelledby={`${id}-name`} className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-graphite">
        {player.photo ? (
          <img src={player.photo} alt={`${player.alias}, ${player.role}`} loading="lazy" className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
        ) : (
          <span className="display absolute inset-0 flex items-end p-5 text-6xl text-dark-grey">{player.alias}</span>
        )}
        <span className="eyebrow absolute left-3 top-3 bg-black px-2 py-1 text-[0.58rem]">{game}</span>
      </div>
      <h3 id={`${id}-name`} className="display mt-4 text-4xl">
        {player.alias}
      </h3>
      {player.realName && <p className="text-sm text-silver">{player.realName}</p>}
      <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-dark-grey pt-3 text-xs">
        <div>
          <dt className="eyebrow text-[0.58rem] text-silver">Role</dt>
          <dd className="mt-1 font-medium">{player.role}</dd>
        </div>
        <div>
          <dt className="eyebrow text-[0.58rem] text-silver">Region</dt>
          <dd className="mt-1 font-medium">{player.region}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm leading-relaxed text-silver">{player.bio}</p>
      {player.accomplishments?.length ? (
        <ul className="mt-4 text-xs">
          {player.accomplishments.map((a) => (
            <li key={a.title + a.date} className="flex justify-between gap-3 border-b border-dark-grey py-1.5">
              <span>{a.url ? <a href={a.url} target="_blank" rel="noopener noreferrer" className="u-link">{a.title}</a> : a.title}</span>
              <span className="shrink-0 text-silver">{formatDate(a.date)}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {player.socials?.length ? (
        <ul className="mt-4 flex flex-wrap gap-4">
          {player.socials.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="eyebrow u-link text-[0.62rem]">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
