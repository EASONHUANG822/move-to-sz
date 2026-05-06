import { notFound } from "next/navigation";
import { NeighborhoodCard } from "@/components/NeighborhoodCard";
import { neighborhoods } from "@/data/neighborhoods";
import type { Locale } from "@/data/types";
import { isLocale } from "@/lib/i18n";

export default async function NeighborhoodsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase text-emerald-200/80">Neighborhoods</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{locale === "zh" ? "深圳创业区域指南" : "Founder Neighborhoods in Shenzhen"}</h1>
        <p className="mt-4 text-white/66">
          {locale === "zh"
            ? "按团队类型、交通、供应链和生活方式理解深圳不同区域。"
            : "Understand Shenzhen areas by team type, transport, supply-chain access, and lifestyle."}
        </p>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {neighborhoods.map((neighborhood) => (
          <NeighborhoodCard key={neighborhood.id} locale={locale} neighborhood={neighborhood} />
        ))}
      </div>
    </section>
  );
}
