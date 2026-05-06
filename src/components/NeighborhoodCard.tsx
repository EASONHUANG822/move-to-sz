import type { Locale, Neighborhood } from "@/data/types";
import { pick } from "@/lib/i18n";

export function NeighborhoodCard({ locale, neighborhood }: { locale: Locale; neighborhood: Neighborhood }) {
  return (
    <article className="glass rounded-2xl p-5">
      <h3 className="text-2xl font-semibold text-white">{pick(locale, neighborhood.nameZh, neighborhood.nameEn)}</h3>
      <dl className="mt-5 space-y-4 text-sm leading-6">
        <div>
          <dt className="text-emerald-100">{locale === "zh" ? "适合" : "Best for"}</dt>
          <dd className="text-white/66">{pick(locale, neighborhood.bestForZh, neighborhood.bestForEn)}</dd>
        </div>
        <div>
          <dt className="text-emerald-100">{locale === "zh" ? "创业相关性" : "Startup relevance"}</dt>
          <dd className="text-white/66">{pick(locale, neighborhood.startupRelevanceZh, neighborhood.startupRelevanceEn)}</dd>
        </div>
        <div>
          <dt className="text-emerald-100">{locale === "zh" ? "交通" : "Transport"}</dt>
          <dd className="text-white/66">{pick(locale, neighborhood.transportZh, neighborhood.transportEn)}</dd>
        </div>
        <div>
          <dt className="text-emerald-100">{locale === "zh" ? "生活方式" : "Lifestyle"}</dt>
          <dd className="text-white/66">{pick(locale, neighborhood.lifestyleZh, neighborhood.lifestyleEn)}</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-wrap gap-2">
        {neighborhood.tags.map((tag) => (
          <span className="rounded-full bg-white/8 px-2.5 py-1 text-xs text-white/56" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
