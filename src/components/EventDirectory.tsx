"use client";

import { useState } from "react";
import type { EventRecord, Locale } from "@/data/types";
import { pick, ui } from "@/lib/i18n";

type Props = {
  events: EventRecord[];
  locale: Locale;
};

export function EventDirectory({ events, locale }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<EventRecord["category"] | "all">("all");
  const categories = ["all", ...Array.from(new Set(events.map((event) => event.category)))] as const;
  const filtered = events.filter((event) => {
    const text = [event.nameZh, event.nameEn, event.descriptionZh, event.descriptionEn, event.area, ...event.tags]
      .join(" ")
      .toLowerCase();
    return (category === "all" || event.category === category) && text.includes(query.toLowerCase().trim());
  });
  return (
    <div className="space-y-5">
      <div className="glass grid gap-4 rounded-2xl p-4 lg:grid-cols-[1fr_auto]">
        <input
          className="w-full rounded-full border border-white/10 bg-black/24 px-5 py-3 text-sm text-white outline-none placeholder:text-white/38 focus:border-emerald-300/50"
          onChange={(event) => setQuery(event.target.value)}
          placeholder={ui[locale].searchPlaceholder}
          value={query}
        />
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((item) => (
            <button
              className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                category === item ? "bg-emerald-300 text-[#06100f]" : "border border-white/10 bg-white/6 text-white/70"
              }`}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item === "all" ? ui[locale].allCategories : item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((event) => (
          <article className="glass rounded-2xl p-5" key={event.id}>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/50">
              <span className="rounded-full bg-white/8 px-2.5 py-1 text-emerald-100">{event.category}</span>
              <span>{event.area}</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold text-white">{pick(locale, event.nameZh, event.nameEn)}</h2>
            <p className="mt-3 text-sm leading-6 text-white/64">{pick(locale, event.descriptionZh, event.descriptionEn)}</p>
            <p className="mt-4 text-sm text-white/50">{pick(locale, event.cadenceZh, event.cadenceEn)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
