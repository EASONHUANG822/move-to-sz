import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@/data/types";
import { isLocale, navItems, pick } from "@/lib/i18n";

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale = rawLocale as Locale;
  const guideItems = navItems.filter((item) => item.href !== "guides" && item.href !== "resources");

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase text-emerald-200/80">Guide Index</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">
          {locale === "zh" ? "从落地到开工的深圳指南" : "A Shenzhen Guide From Landing to Building"}
        </h1>
        <p className="mt-4 text-white/66">
          {locale === "zh"
            ? "按租房、区域、创业设立、硬件供应链、活动、签证和预算组织，适合先快速建立全局视图。"
            : "Organized by housing, areas, startup setup, hardware supply chain, events, visas, and budget planning."}
        </p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {guideItems.map((item) => (
          <Link className="glass rounded-2xl p-5 transition hover:border-emerald-300/35" href={`/${locale}/${item.href}`} key={item.href}>
            <h2 className="text-xl font-semibold text-white">{pick(locale, item.labelZh, item.labelEn)}</h2>
            <p className="mt-3 text-sm leading-6 text-white/62">
              {locale === "zh" ? "查看结构化指南、清单和静态资源。" : "Open the structured guide, checklists, and static resources."}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
