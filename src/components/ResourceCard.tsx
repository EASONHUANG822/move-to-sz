import Link from "next/link";
import type { Locale, Resource } from "@/data/types";
import { categoryLabels, pick, ui } from "@/lib/i18n";

type Props = {
  resource: Resource;
  locale: Locale;
};

export function ResourceCard({ resource, locale }: Props) {
  return (
    <article className="glass flex h-full flex-col rounded-2xl p-5 transition hover:-translate-y-1 hover:border-emerald-300/35">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-white/8 px-3 py-1 text-xs text-emerald-100">
          {categoryLabels[resource.category][locale]}
        </span>
        {resource.area ? <span className="text-xs text-white/44">{resource.area}</span> : null}
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{pick(locale, resource.titleZh, resource.titleEn)}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-white/64">
        {pick(locale, resource.descriptionZh, resource.descriptionEn)}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {resource.tags.slice(0, 3).map((tag) => (
          <span className="rounded-full bg-black/20 px-2.5 py-1 text-xs text-white/50" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      {resource.website ? (
        <Link className="mt-5 text-sm font-semibold text-emerald-200" href={resource.website}>
          {ui[locale].readMore}
        </Link>
      ) : null}
    </article>
  );
}
