import { notFound } from "next/navigation";
import { ChecklistSection } from "@/components/ChecklistSection";
import { hardwareChecklists } from "@/data/checklists";
import type { Locale } from "@/data/types";
import { isLocale } from "@/lib/i18n";

const sections = {
  zh: [
    ["原型打样", "把需求拆成电路、结构、固件、外观、测试和包装，先小步验证再扩大样品量。"],
    ["电子市场", "电子元器件和模块采购适合先明确规格、替代料和测试方法，避免只按价格筛选。"],
    ["工厂与供应商", "评估供应商时关注沟通响应、工程理解、质量流程、样品记录和交付透明度。"],
    ["工业设计", "外观、结构、散热、装配和维修路径应尽早和工程团队一起评审。"],
    ["机器人零部件", "传感器、驱动、结构件、线束、电池和控制板都需要版本管理和测试记录。"],
    ["测试与认证", "根据目标市场和产品类别提前确认测试、认证、安全和标签要求。"],
    ["制造清单", "进入试产前确保 BOM、图纸、固件、测试夹具、质检标准和包装方案可追踪。"]
  ],
  en: [
    ["Prototyping", "Break requirements into electronics, mechanics, firmware, appearance, testing, and packaging; validate in small steps."],
    ["Electronics markets", "Define specs, alternates, and test methods before sourcing; avoid choosing only by price."],
    ["Factories and suppliers", "Evaluate response speed, engineering understanding, quality process, sample records, and delivery transparency."],
    ["Industrial design", "Review appearance, mechanics, thermal behavior, assembly, and repair paths early with engineering."],
    ["Robotics parts", "Sensors, actuators, structural parts, wire harnesses, batteries, and control boards need versioned testing."],
    ["Testing and certification", "Confirm target-market testing, certification, safety, and labeling needs early."],
    ["Manufacturing checklist", "Before pilot production, make BOM, drawings, firmware, fixtures, QC standards, and packaging traceable."]
  ]
};

export default async function HardwarePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-white">{locale === "zh" ? "硬件供应链与制造" : "Hardware Supply Chain"}</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sections[locale].map(([title, body]) => (
          <section className="glass rounded-2xl p-5" key={title}>
            <h2 className="text-xl font-semibold text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/64">{body}</p>
          </section>
        ))}
      </div>
      <div className="mt-8">
        {hardwareChecklists.map((checklist) => (
          <ChecklistSection checklist={checklist} key={checklist.id} locale={locale} />
        ))}
      </div>
    </section>
  );
}
