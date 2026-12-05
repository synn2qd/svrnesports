"use client";
import { useState } from "react";
import type { Article, NewsCategory } from "@/lib/types";
import ArticleCard from "./ArticleCard";

export default function NewsIndex({ articles, categories }: { articles: Article[]; categories: NewsCategory[] }) {
  const [active, setActive] = useState<NewsCategory | "All">("All");
  const list = active === "All" ? articles : articles.filter((a) => a.category === active);
  return (
    <div>
      {categories.length > 1 && (<div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {(["All", ...categories] as const).map((c) => (
          <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)} className={`btn min-h-11 px-4 ${active === c ? "btn-solid" : "btn-ghost"}`}>
            {c}
          </button>
        ))}
      </div>)}
      <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
      {!list.length && <p className="mt-12 text-silver">No {active.toLowerCase()} announcements yet.</p>}
    </div>
  );
}
