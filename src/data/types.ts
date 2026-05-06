export type Locale = "zh" | "en";

export type ResourceCategory =
  | "housing"
  | "neighborhood"
  | "startup"
  | "hardware"
  | "robotics"
  | "ai"
  | "manufacturing"
  | "community"
  | "events"
  | "visa"
  | "finance"
  | "legal"
  | "crossBorder"
  | "lifestyle";

export type Resource = {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  category: ResourceCategory;
  area?: string;
  website?: string;
  tags: string[];
};

export type Neighborhood = {
  id: string;
  nameZh: string;
  nameEn: string;
  bestForZh: string;
  bestForEn: string;
  startupRelevanceZh: string;
  startupRelevanceEn: string;
  transportZh: string;
  transportEn: string;
  lifestyleZh: string;
  lifestyleEn: string;
  tags: string[];
};

export type ChecklistItem = {
  id: string;
  textZh: string;
  textEn: string;
};

export type Checklist = {
  id: string;
  titleZh: string;
  titleEn: string;
  items: ChecklistItem[];
};

export type EventRecord = {
  id: string;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
  category: "community" | "startup" | "hardware" | "robotics" | "ai" | "crossBorder";
  area: string;
  cadenceZh: string;
  cadenceEn: string;
  website?: string;
  tags: string[];
};
