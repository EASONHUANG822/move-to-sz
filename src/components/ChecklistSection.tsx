import type { Checklist, Locale } from "@/data/types";
import { pick } from "@/lib/i18n";

export function ChecklistSection({ checklist, locale }: { checklist: Checklist; locale: Locale }) {
  return (
    <section className="glass rounded-2xl p-5">
      <h3 className="text-xl font-semibold text-white">{pick(locale, checklist.titleZh, checklist.titleEn)}</h3>
      <ul className="mt-4 space-y-3">
        {checklist.items.map((item) => (
          <li className="flex gap-3 text-sm leading-6 text-white/66" key={item.id}>
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-300" />
            <span>{pick(locale, item.textZh, item.textEn)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
