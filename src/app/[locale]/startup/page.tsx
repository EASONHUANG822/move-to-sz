import { notFound } from "next/navigation";
import { ChecklistSection } from "@/components/ChecklistSection";
import { startupChecklists } from "@/data/checklists";
import type { Locale } from "@/data/types";
import { isLocale } from "@/lib/i18n";

const sections = {
  zh: [
    ["公司注册清单", "先明确业务范围、股权结构、注册地址、法定代表人和后续税务合规需求。"],
    ["银行账户清单", "银行可能需要业务真实性材料、到场人员、章证和预约信息，提前确认可减少往返。"],
    ["办公选择", "可从共享办公、产业园、孵化器、研发空间或轻仓储组合开始，根据团队阶段调整。"],
    ["孵化器与加速器", "优先核验服务内容、费用、办公地址规则、资源承诺和退出条件。"],
    ["融资资源", "准备清晰的产品进展、客户验证、财务计划和本地化需求，再安排投资人或产业方沟通。"],
    ["法律与会计提醒", "本页不提供法律或税务建议；涉及注册、雇佣、外汇、税务和股权事项请咨询合格专业人士。"]
  ],
  en: [
    ["Company registration checklist", "Clarify business scope, ownership structure, registered address, legal representative, and tax compliance needs."],
    ["Bank account checklist", "Banks may ask for business-substance materials, attendees, chops, certificates, and appointment details."],
    ["Office options", "Start with coworking, industrial parks, incubators, R&D space, or light storage depending on stage."],
    ["Incubators and accelerators", "Verify services, fees, registered-address rules, resource promises, and exit terms."],
    ["Fundraising resources", "Prepare product progress, customer validation, financial plans, and localization needs before meetings."],
    ["Legal/accounting reminders", "This page is not legal or tax advice; consult qualified professionals for registration, employment, FX, tax, and equity matters."]
  ]
};

export default async function StartupPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-white">{locale === "zh" ? "深圳创业设立" : "Startup Setup in Shenzhen"}</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sections[locale].map(([title, body]) => (
          <section className="glass rounded-2xl p-5" key={title}>
            <h2 className="text-xl font-semibold text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/64">{body}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {startupChecklists.map((checklist) => (
          <ChecklistSection checklist={checklist} key={checklist.id} locale={locale} />
        ))}
      </div>
    </section>
  );
}
