import type { Locale, ResourceCategory } from "@/data/types";

export const locales: Locale[] = ["zh", "en"];

export function isLocale(value: string): value is Locale {
  return value === "zh" || value === "en";
}

export const localeNames: Record<Locale, string> = {
  zh: "中文",
  en: "EN"
};

export const navItems = [
  { href: "guides", labelZh: "指南", labelEn: "Guides" },
  { href: "housing", labelZh: "租房", labelEn: "Housing" },
  { href: "neighborhoods", labelZh: "区域", labelEn: "Areas" },
  { href: "startup", labelZh: "创业", labelEn: "Startup" },
  { href: "hardware", labelZh: "硬件", labelEn: "Hardware" },
  { href: "events", labelZh: "活动", labelEn: "Events" },
  { href: "visas", labelZh: "签证", labelEn: "Visas" },
  { href: "calculator", labelZh: "预算", labelEn: "Calculator" },
  { href: "resources", labelZh: "资源", labelEn: "Resources" }
];

export const categoryLabels: Record<ResourceCategory, { zh: string; en: string }> = {
  housing: { zh: "住房", en: "Housing" },
  neighborhood: { zh: "区域", en: "Neighborhood" },
  startup: { zh: "创业", en: "Startup" },
  hardware: { zh: "硬件", en: "Hardware" },
  robotics: { zh: "机器人", en: "Robotics" },
  ai: { zh: "AI", en: "AI" },
  manufacturing: { zh: "制造", en: "Manufacturing" },
  community: { zh: "社区", en: "Community" },
  events: { zh: "活动", en: "Events" },
  visa: { zh: "签证", en: "Visa" },
  finance: { zh: "财务", en: "Finance" },
  legal: { zh: "法律", en: "Legal" },
  crossBorder: { zh: "跨境", en: "Cross-border" },
  lifestyle: { zh: "生活", en: "Lifestyle" }
};

export const ui = {
  zh: {
    siteName: "Move to SZ｜来深圳创业",
    shortName: "Move to SZ",
    startGuide: "开始阅读指南",
    browseResources: "查看资源",
    heroTitle: "来深圳，做你的下一家公司",
    heroSubtitle: "面向创业者、机器人团队、AI 硬件开发者和跨境创业者的深圳迁移与创业指南。",
    whyTitle: "为什么是深圳？",
    resourcesTitle: "核心资源",
    directoryTitle: "资源目录",
    allCategories: "全部分类",
    searchPlaceholder: "搜索资源、区域或标签",
    noResults: "没有匹配结果。试试其他关键词或分类。",
    readMore: "查看",
    updatedManually: "样例数据需手动更新，请勿视为实时活动信息。",
    calculator: "预算计算器",
    monthlyPersonal: "月度个人预算",
    monthlyStartup: "月度团队运营估算",
    runway3: "3 个月资金需求",
    runway6: "6 个月资金需求",
    footer: "独立制作的深圳迁移与创业指南。内容为一般信息，请自行核验关键决策。",
    visaDisclaimer: "本页面不构成法律或移民建议，请以官方信息和专业顾问意见为准。"
  },
  en: {
    siteName: "Move to SZ",
    shortName: "Move to SZ",
    startGuide: "Start the Guide",
    browseResources: "Browse Resources",
    heroTitle: "Move to Shenzhen. Build What’s Next.",
    heroSubtitle:
      "A practical Shenzhen guide for founders, builders, robotics teams, AI hardware startups, and cross-border entrepreneurs.",
    whyTitle: "Why Shenzhen?",
    resourcesTitle: "Key Resources",
    directoryTitle: "Resource Directory",
    allCategories: "All categories",
    searchPlaceholder: "Search resources, areas, or tags",
    noResults: "No matching results. Try another keyword or category.",
    readMore: "Open",
    updatedManually: "Sample data is manually maintained and should not be treated as live event accuracy.",
    calculator: "Cost Calculator",
    monthlyPersonal: "Monthly personal budget",
    monthlyStartup: "Monthly startup operating estimate",
    runway3: "3-month runway estimate",
    runway6: "6-month runway estimate",
    footer: "An independent Shenzhen relocation and startup guide. General information only; verify key decisions.",
    visaDisclaimer:
      "This page does not constitute legal or immigration advice. Always verify with official sources or qualified advisors."
  }
} satisfies Record<Locale, Record<string, string>>;

export function pick(locale: Locale, zh: string, en: string) {
  return locale === "zh" ? zh : en || zh;
}
