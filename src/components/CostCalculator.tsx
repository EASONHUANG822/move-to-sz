"use client";

import { useMemo, useState } from "react";
import { costDefaults } from "@/data/costDefaults";
import type { Locale } from "@/data/types";
import { ui } from "@/lib/i18n";

type Field = keyof typeof costDefaults;

const fieldLabels: Record<Field, { zh: string; en: string }> = {
  rent: { zh: "房租", en: "Rent" },
  food: { zh: "餐饮", en: "Food" },
  transport: { zh: "交通", en: "Transport" },
  coworking: { zh: "工位/办公室", en: "Coworking / Office" },
  hardwarePrototyping: { zh: "硬件打样", en: "Hardware prototyping" },
  personalExpenses: { zh: "个人开支", en: "Personal expenses" },
  teamSize: { zh: "团队人数", en: "Team size" }
};

export function CostCalculator({ locale }: { locale: Locale }) {
  const [values, setValues] = useState(costDefaults);
  const totals = useMemo(() => {
    const personal = values.rent + values.food + values.transport + values.personalExpenses;
    const startup = personal * values.teamSize + values.coworking * values.teamSize + values.hardwarePrototyping;
    return {
      personal,
      startup,
      runway3: startup * 3,
      runway6: startup * 6
    };
  }, [values]);

  const format = (value: number) =>
    new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US", {
      style: "currency",
      currency: "CNY",
      maximumFractionDigits: 0
    }).format(value);

  const update = (field: Field, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: Math.max(0, Number(value) || 0)
    }));
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="glass rounded-2xl p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {(Object.keys(costDefaults) as Field[]).map((field) => (
            <label className="space-y-2" key={field}>
              <span className="text-sm text-white/66">{fieldLabels[field][locale]}</span>
              <input
                className="w-full rounded-xl border border-white/10 bg-black/24 px-4 py-3 text-white outline-none focus:border-emerald-300/50"
                min={field === "teamSize" ? 1 : 0}
                onChange={(event) => update(field, event.target.value)}
                type="number"
                value={values[field]}
              />
            </label>
          ))}
        </div>
      </div>
      <div className="glass rounded-2xl p-5">
        <h3 className="text-xl font-semibold text-white">{ui[locale].calculator}</h3>
        <dl className="mt-5 space-y-4">
          {[
            [ui[locale].monthlyPersonal, totals.personal],
            [ui[locale].monthlyStartup, totals.startup],
            [ui[locale].runway3, totals.runway3],
            [ui[locale].runway6, totals.runway6]
          ].map(([label, value]) => (
            <div className="rounded-xl bg-white/6 p-4" key={label as string}>
              <dt className="text-sm text-white/56">{label as string}</dt>
              <dd className="mt-1 text-2xl font-semibold text-emerald-100">{format(value as number)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
