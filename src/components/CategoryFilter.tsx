"use client";

import type { ResourceCategory } from "@/data/types";

type Props = {
  categories: { value: ResourceCategory | "all"; label: string }[];
  value: ResourceCategory | "all";
  onChange: (value: ResourceCategory | "all") => void;
};

export function CategoryFilter({ categories, value, onChange }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <button
          className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
            value === category.value ? "bg-emerald-300 text-[#06100f]" : "border border-white/10 bg-white/6 text-white/70"
          }`}
          key={category.value}
          onClick={() => onChange(category.value)}
          type="button"
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
