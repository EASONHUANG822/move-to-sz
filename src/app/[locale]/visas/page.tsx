import { notFound } from "next/navigation";
import { ChecklistSection } from "@/components/ChecklistSection";
import { visaChecklists } from "@/data/checklists";
import type { Locale } from "@/data/types";
import { isLocale, ui } from "@/lib/i18n";

const sections = {
  zh: [
    ["总体原则", "签证、居留和工作许可要求会随个人情况、雇佣关系和政策更新而变化，应以官方信息为准。"],
    ["创业者常见问题", "先明确是否会在境内工作、是否有雇佣主体、停留时长、家庭成员和出入境频率。"],
    ["材料准备", "保留护照、入境记录、公司文件、聘用或合作文件、地址证明和官方预约记录。"],
    ["专业协助", "涉及身份转换、工作安排、家属、长期居留或复杂历史记录时，建议咨询合格顾问。"]
  ],
  en: [
    ["General overview", "Visa, residence, and work-permit requirements depend on personal facts, employment setup, and policy updates; verify official sources."],
    ["Common founder questions", "Clarify whether you will work in China, the employing entity, stay length, family needs, and travel frequency."],
    ["Document prep", "Keep passport, entry records, company documents, employment or cooperation documents, address proof, and official appointment records."],
    ["Professional help", "For status changes, work arrangements, dependents, long-term residence, or complex history, consult qualified advisors."]
  ]
};

export default async function VisasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-white">{locale === "zh" ? "签证与居留概览" : "Visa and Immigration Overview"}</h1>
      <p className="mt-5 rounded-2xl border border-amber-300/25 bg-amber-300/10 p-5 text-sm leading-6 text-amber-50">
        {ui[locale].visaDisclaimer}
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {sections[locale].map(([title, body]) => (
          <section className="glass rounded-2xl p-5" key={title}>
            <h2 className="text-xl font-semibold text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/64">{body}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {visaChecklists.map((checklist) => (
          <ChecklistSection checklist={checklist} key={checklist.id} locale={locale} />
        ))}
      </div>
    </section>
  );
}
