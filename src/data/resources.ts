import type { Resource } from "./types";

export const resources: Resource[] = [
  {
    id: "short-stay-apartments",
    titleZh: "短租与服务式公寓清单",
    titleEn: "Short-Stay and Serviced Apartment List",
    descriptionZh: "适合落地前 2-8 周使用的临时住宿、服务式公寓和可拎包入住选项。",
    descriptionEn: "Temporary stays, serviced apartments, and move-in-ready options for the first 2-8 weeks.",
    category: "housing",
    area: "Nanshan / Futian / Shekou",
    tags: ["landing", "apartments", "short-term"]
  },
  {
    id: "founder-neighborhood-map",
    titleZh: "创业者区域选择地图",
    titleEn: "Founder Neighborhood Map",
    descriptionZh: "按办公、生活、交通、硬件供应链和跨境出行需求整理深圳主要区域。",
    descriptionEn: "A practical area guide organized around work, life, transport, hardware access, and cross-border needs.",
    category: "neighborhood",
    tags: ["areas", "transport", "lifestyle"]
  },
  {
    id: "company-setup-checklist",
    titleZh: "公司设立准备清单",
    titleEn: "Company Setup Preparation Checklist",
    descriptionZh: "非法律建议的准备清单，帮助你和专业顾问沟通注册、税务、银行和办公地址事项。",
    descriptionEn: "A non-legal preparation checklist for discussing registration, tax, banking, and address needs with advisors.",
    category: "startup",
    tags: ["registration", "banking", "operations"]
  },
  {
    id: "hardware-prototype-route",
    titleZh: "硬件原型路线",
    titleEn: "Hardware Prototype Route",
    descriptionZh: "从电子元器件、外壳、结构、测试到小批量试产的深圳原型路径。",
    descriptionEn: "A Shenzhen prototyping path covering components, enclosure, mechanical work, testing, and pilot runs.",
    category: "hardware",
    area: "Huaqiangbei / Bao'an / Longhua",
    tags: ["prototype", "suppliers", "pilot-run"]
  },
  {
    id: "robotics-ai-stack",
    titleZh: "机器人与 AI 硬件生态入口",
    titleEn: "Robotics and AI Hardware Ecosystem Entry Points",
    descriptionZh: "面向机器人、AI 硬件和具身智能团队的社区、供应链和测试资源入口。",
    descriptionEn: "Entry points for robotics, AI hardware, and embodied intelligence teams seeking community and supply-chain resources.",
    category: "robotics",
    tags: ["robotics", "ai", "embodied-ai"]
  },
  {
    id: "cross-border-ops",
    titleZh: "跨境业务运营备忘",
    titleEn: "Cross-Border Operations Notes",
    descriptionZh: "面向出海团队的物流、支付、合同、样品寄送和香港衔接事项提醒。",
    descriptionEn: "Notes for global teams covering logistics, payments, contracts, sample shipping, and Hong Kong coordination.",
    category: "crossBorder",
    tags: ["trade", "logistics", "hong-kong"]
  },
  {
    id: "visa-official-sources",
    titleZh: "签证与居留官方信息入口",
    titleEn: "Visa and Residence Official Source Entry Points",
    descriptionZh: "整理应核验的官方入口和咨询问题，不替代移民律师或专业顾问意见。",
    descriptionEn: "Official source entry points and questions to verify; not a substitute for immigration or legal advice.",
    category: "visa",
    tags: ["visa", "residence", "official"]
  },
  {
    id: "monthly-budget-calculator",
    titleZh: "深圳月度预算计算器",
    titleEn: "Shenzhen Monthly Budget Calculator",
    descriptionZh: "用可编辑默认值快速估算个人生活成本、团队运营和 3/6 个月资金需求。",
    descriptionEn: "Editable defaults for estimating personal costs, team operations, and 3/6-month runway.",
    category: "finance",
    tags: ["budget", "runway", "calculator"]
  }
];
