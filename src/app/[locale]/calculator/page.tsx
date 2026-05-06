import { notFound } from "next/navigation";
import { CostCalculator } from "@/components/CostCalculator";
import type { Locale } from "@/data/types";
import { isLocale } from "@/lib/i18n";

export default async function CalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase text-emerald-200/80">CNY / month</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{locale === "zh" ? "深圳月度预算计算器" : "Shenzhen Cost Calculator"}</h1>
        <p className="mt-4 text-white/66">
          {locale === "zh"
            ? "用可编辑默认值快速估算个人预算、团队月度运营和 3/6 个月资金需求。"
            : "Use editable defaults to estimate personal budget, monthly team operations, and 3/6-month runway."}
        </p>
      </div>
      <div className="mt-10">
        <CostCalculator locale={locale} />
      </div>
    </section>
  );
}
