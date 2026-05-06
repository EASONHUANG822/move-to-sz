import type { Checklist } from "./types";

export const housingChecklists: Checklist[] = [
  {
    id: "before-signing",
    titleZh: "签约前检查",
    titleEn: "Before Signing",
    items: [
      {
        id: "landlord-identity",
        textZh: "确认房东或代理身份、房源权属和可签约主体。",
        textEn: "Confirm the landlord or agent identity, ownership status, and signing party."
      },
      {
        id: "deposit-terms",
        textZh: "写清押金、租金周期、退租条件、维修责任和转租规则。",
        textEn: "Write down deposit, rent cycle, exit terms, repair responsibilities, and sublease rules."
      },
      {
        id: "internet",
        textZh: "检查网络、手机信号、空调、热水、电器和门锁。",
        textEn: "Check internet, mobile signal, air conditioning, hot water, appliances, and door locks."
      },
      {
        id: "commute",
        textZh: "在真实通勤时间段测试去办公室、供应商或口岸的路线。",
        textEn: "Test office, supplier, or border routes during real commute hours."
      }
    ]
  }
];

export const startupChecklists: Checklist[] = [
  {
    id: "company-registration",
    titleZh: "公司注册准备",
    titleEn: "Company Registration Prep",
    items: [
      {
        id: "scope",
        textZh: "整理业务范围、股权结构、注册地址和实际办公计划。",
        textEn: "Prepare business scope, ownership structure, registered address, and office plan."
      },
      {
        id: "advisor",
        textZh: "与合格顾问确认适合的公司类型、税务和后续合规义务。",
        textEn: "Discuss entity type, tax, and compliance obligations with qualified advisors."
      },
      {
        id: "docs",
        textZh: "准备股东、董事、法定代表人和财务负责人的身份及授权材料。",
        textEn: "Prepare identity and authorization documents for shareholders, directors, legal representative, and finance contact."
      }
    ]
  },
  {
    id: "bank-account",
    titleZh: "银行开户准备",
    titleEn: "Bank Account Prep",
    items: [
      {
        id: "appointment",
        textZh: "提前预约并确认所需原件、翻译件、章证和到场人员。",
        textEn: "Book ahead and confirm originals, translations, company chops, certificates, and required attendees."
      },
      {
        id: "business-proof",
        textZh: "准备商业计划、合同、发票、网站或客户材料用于解释业务真实性。",
        textEn: "Prepare business plans, contracts, invoices, websites, or client materials to explain business substance."
      }
    ]
  }
];

export const hardwareChecklists: Checklist[] = [
  {
    id: "manufacturing",
    titleZh: "制造前清单",
    titleEn: "Before Manufacturing",
    items: [
      {
        id: "bom",
        textZh: "维护 BOM、替代料、关键参数、供应风险和版本记录。",
        textEn: "Maintain BOM, alternates, key specs, supply risks, and revision history."
      },
      {
        id: "samples",
        textZh: "用小批量样品验证结构、电气、固件、包装和测试流程。",
        textEn: "Use pilot samples to validate mechanics, electronics, firmware, packaging, and testing."
      },
      {
        id: "quality",
        textZh: "明确质检标准、验收方式、返工责任和交付节点。",
        textEn: "Define QC standards, acceptance methods, rework responsibility, and delivery milestones."
      }
    ]
  }
];

export const visaChecklists: Checklist[] = [
  {
    id: "visa-questions",
    titleZh: "咨询前准备问题",
    titleEn: "Questions Before Consulting",
    items: [
      {
        id: "status",
        textZh: "确认你的当前入境身份、停留期限、工作安排和家庭成员需求。",
        textEn: "Clarify current entry status, stay duration, work plans, and family member needs."
      },
      {
        id: "official",
        textZh: "保留官方页面、预约记录、申请材料和顾问书面建议。",
        textEn: "Keep official pages, appointment records, application materials, and written advisor guidance."
      }
    ]
  }
];
