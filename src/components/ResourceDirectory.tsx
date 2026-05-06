"use client";

import { useMemo, useState } from "react";
import type { Locale, Resource, ResourceCategory } from "@/data/types";
import { categoryLabels, ui } from "@/lib/i18n";
import { CategoryFilter } from "./CategoryFilter";
import { ResourceCard } from "./ResourceCard";

type Props = {
  locale: Locale;
  resources: Resource[];
};

export function ResourceDirectory({ locale, resources }: Props) {
  const categories = useMemo(
    () => [
      { value: "all" as const, label: ui[locale].allCategories },
      ...Array.from(new Set(resources.map((resource) => resource.category))).map((category) => ({
        value: category,
        label: categoryLabels[category][locale]
      }))
    ],
    [locale, resources]
  );
  const [category, setCategory] = useState<ResourceCategory | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = resources.filter((resource) => {
    const haystack = [
      resource.titleZh,
      resource.titleEn,
      resource.descriptionZh,
      resource.descriptionEn,
      resource.area ?? "",
      ...resource.tags
    ]
      .join(" ")
      .toLowerCase();
    return (category === "all" || resource.category === category) && haystack.includes(query.trim().toLowerCase());
  });

  return (
    <div className="space-y-5">
      <div className="glass rounded-2xl p-4">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <input
            aria-label={ui[locale].searchPlaceholder}
            className="w-full rounded-full border border-white/10 bg-black/24 px-5 py-3 text-sm text-white outline-none transition placeholder:text-white/38 focus:border-emerald-300/50"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={ui[locale].searchPlaceholder}
            value={query}
          />
          <CategoryFilter categories={categories} onChange={setCategory} value={category} />
        </div>
      </div>
      {filtered.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((resource) => (
            <ResourceCard key={resource.id} locale={locale} resource={resource} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white/60">{ui[locale].noResults}</p>
      )}
    </div>
  );
}
