import { notFound } from "next/navigation";
import { ChecklistSection } from "@/components/ChecklistSection";
import { housingChecklists } from "@/data/checklists";
import type { Locale } from "@/data/types";
import { isLocale } from "@/lib/i18n";

const sections = {
  zh: [
    ["租房基础", "先确定通勤半径、预算上限、是否需要英文服务、是否接受合租或短租过渡。"],
    ["短期落脚", "初到深圳可优先选择服务式公寓、酒店式公寓或月租房，给看房和办公选址留时间。"],
    ["长期公寓", "长期租约适合稳定团队，但应仔细确认押金、维修、发票、网络和退租条款。"],
    ["创业者友好区域", "南山、福田、蛇口、前海适合会面和办公；宝安、龙华、光明更适合部分硬件和制造团队控成本。"],
    ["签约前检查", "拍照记录房屋状态，确认费用边界，并在真实通勤时段测试路线。"],
    ["实用清单", "用清单把身份、合同、费用、设施和通勤逐项过一遍。"]
  ],
  en: [
    ["Renting basics", "Start with commute radius, budget ceiling, English-service needs, and whether shared or short-term housing works."],
    ["Short-term stay", "Serviced apartments, aparthotels, or monthly rentals can buy time for apartment and office searching."],
    ["Long-term apartments", "Long leases are useful once plans stabilize, but confirm deposit, repairs, invoices, internet, and exit terms."],
    ["Founder-friendly areas", "Nanshan, Futian, Shekou, and Qianhai work well for meetings and offices; Bao'an, Longhua, and Guangming can suit some hardware teams."],
    ["What to check before signing", "Photo-document the apartment, confirm fee boundaries, and test routes during real commute hours."],
    ["Useful checklist", "Use a checklist to review identity, contract, costs, facilities, and commute."]
  ]
};

export default async function HousingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <GuideFrame locale={locale} titleZh="深圳租房与落脚" titleEn="Housing and Apartments">
      <SectionGrid items={sections[locale]} />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {housingChecklists.map((checklist) => (
          <ChecklistSection checklist={checklist} key={checklist.id} locale={locale} />
        ))}
      </div>
    </GuideFrame>
  );
}

function GuideFrame({ children, locale, titleZh, titleEn }: { children: React.ReactNode; locale: Locale; titleZh: string; titleEn: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-white">{locale === "zh" ? titleZh : titleEn}</h1>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function SectionGrid({ items }: { items: string[][] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, body]) => (
        <section className="glass rounded-2xl p-5" key={title}>
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-white/64">{body}</p>
        </section>
      ))}
    </div>
  );
}
