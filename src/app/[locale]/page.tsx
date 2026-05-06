import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { ResourceCard } from "@/components/ResourceCard";
import { resources } from "@/data/resources";
import type { Locale } from "@/data/types";
import { isLocale, ui } from "@/lib/i18n";

const why = {
  zh: [
    "深圳适合把想法快速变成可测试的产品：设计、工程、采购、打样和制造伙伴之间的距离更短。",
    "硬件、机器人、消费电子和 AI 设备团队可以更容易接触到供应链语境，减少沟通损耗。",
    "跨境贸易、香港与大湾区连接，让深圳适合同时面向中国市场和全球市场的团队。",
    "这里的创业者社区重视行动、迭代和交付，适合希望边落地边学习的 builders。"
  ],
  en: [
    "Shenzhen is useful when ideas need to become testable products quickly: design, engineering, sourcing, prototyping, and manufacturing partners are closer together.",
    "Hardware, robotics, consumer electronics, and AI device teams can work nearer to the language and rhythms of the supply chain.",
    "Cross-border trade links, Hong Kong access, and the Greater Bay Area make Shenzhen practical for teams serving both China and global markets.",
    "Founder communities here tend to value motion, iteration, and delivery, which helps builders learn while landing."
  ]
};

const keyCards = resources;

export default async function LandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale = rawLocale as Locale;

  return (
    <>
      <Hero locale={locale} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase text-emerald-200/80">Move to SZ</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{ui[locale].resourcesTitle}</h2>
          </div>
          <Link className="hidden text-sm font-semibold text-emerald-200 sm:block" href={`/${locale}/resources`}>
            {ui[locale].browseResources}
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {keyCards.map((resource) => (
            <ResourceCard key={resource.id} locale={locale} resource={resource} />
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 bg-white/[0.03] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl font-semibold text-white">{ui[locale].whyTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {why[locale].map((item) => (
              <p className="glass rounded-2xl p-5 text-sm leading-7 text-white/68" key={item}>
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
