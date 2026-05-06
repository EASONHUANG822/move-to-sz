import type { EventRecord } from "./types";

export const events: EventRecord[] = [
  {
    id: "hardware-founder-night",
    nameZh: "硬件创业者夜谈",
    nameEn: "Hardware Founder Night",
    descriptionZh: "样例社区记录：面向硬件、机器人和供应链团队的小型分享与同行交流。",
    descriptionEn: "Sample community record: small-format talks and peer exchange for hardware, robotics, and supply-chain teams.",
    category: "hardware",
    area: "Nanshan / Bao'an",
    cadenceZh: "手动更新，频率不固定",
    cadenceEn: "Manually updated, irregular cadence",
    tags: ["hardware", "founders", "supply-chain"]
  },
  {
    id: "ai-builders-salon",
    nameZh: "AI Builders Salon",
    nameEn: "AI Builders Salon",
    descriptionZh: "样例社区记录：围绕 AI 产品、智能硬件和出海应用的讨论。",
    descriptionEn: "Sample community record: discussions around AI products, smart hardware, and global applications.",
    category: "ai",
    area: "Nanshan / Futian",
    cadenceZh: "手动更新，频率不固定",
    cadenceEn: "Manually updated, irregular cadence",
    tags: ["ai", "product", "global"]
  },
  {
    id: "robotics-demo-table",
    nameZh: "机器人 Demo Table",
    nameEn: "Robotics Demo Table",
    descriptionZh: "样例社区记录：团队展示机器人原型、传感器方案和测试经验。",
    descriptionEn: "Sample community record: teams show robotics prototypes, sensor stacks, and testing lessons.",
    category: "robotics",
    area: "Guangming / Longhua / Nanshan",
    cadenceZh: "手动更新，频率不固定",
    cadenceEn: "Manually updated, irregular cadence",
    tags: ["robotics", "prototype", "demo"]
  },
  {
    id: "cross-border-breakfast",
    nameZh: "跨境创业早餐会",
    nameEn: "Cross-Border Founder Breakfast",
    descriptionZh: "样例社区记录：讨论物流、支付、海外销售和香港协作。",
    descriptionEn: "Sample community record: conversations on logistics, payments, overseas sales, and Hong Kong coordination.",
    category: "crossBorder",
    area: "Qianhai / Futian / Shekou",
    cadenceZh: "手动更新，频率不固定",
    cadenceEn: "Manually updated, irregular cadence",
    tags: ["cross-border", "trade", "hong-kong"]
  }
];
