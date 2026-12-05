import Link from "next/link";
import { statusBoard } from "@/content/news";

/** Consolidated pre-launch announcements: one line per area, every statement true. */
export default function StatusBoard() {
  return (
    <ol className="grid gap-px bg-dark-grey md:grid-cols-3">
      {statusBoard.map((s) => (
        <li key={s.title} className="bg-obsidian">
          <Link href={s.href} className="group flex h-full flex-col justify-between gap-10 p-7 transition-colors hover:bg-graphite md:p-9">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-[0.62rem] text-silver">{s.area}</span>
              <span className="eyebrow border border-silver px-2 py-1 text-[0.58rem]">{s.status}</span>
            </div>
            <div>
              <h3 className="display text-4xl md:text-5xl">{s.title}</h3>
              <p className="mt-2 text-sm text-silver">
                {s.text} <span className="text-white transition-transform group-hover:translate-x-1">→</span>
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
