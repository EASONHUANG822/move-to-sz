import Link from "next/link";
import type { Locale } from "@/data/types";
import { localeNames } from "@/lib/i18n";

type Props = {
  locale: Locale;
  path?: string;
};

export function LanguageSwitcher({ locale, path = "" }: Props) {
  const other = locale === "zh" ? "en" : "zh";
  return (
    <Link
      className="rounded-full border border-white/10 px-3 py-2 text-sm text-white/80 transition hover:border-emerald-300/50 hover:text-white"
      href={`/${other}${path}`}
    >
      {localeNames[other]}
    </Link>
  );
}
