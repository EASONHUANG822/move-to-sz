import { notFound } from "next/navigation";
import { ResourceDirectory } from "@/components/ResourceDirectory";
import { resources } from "@/data/resources";
import type { Locale } from "@/data/types";
import { isLocale, ui } from "@/lib/i18n";

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase text-emerald-200/80">Directory</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{ui[locale].directoryTitle}</h1>
        <p className="mt-4 text-white/66">
          {locale === "zh"
            ? "静态资源目录，覆盖住房、区域、创业、硬件、机器人、AI、签证、财务和跨境运营。"
            : "A static directory covering housing, neighborhoods, startup setup, hardware, robotics, AI, visas, finance, and cross-border operations."}
        </p>
      </div>
      <div className="mt-10">
        <ResourceDirectory locale={locale} resources={resources} />
      </div>
    </section>
  );
}
