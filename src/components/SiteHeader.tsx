import Link from "next/link";
import type { Locale } from "@/data/types";
import { navItems, pick, ui } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = {
  locale: Locale;
};

export function SiteHeader({ locale }: Props) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06100f]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link className="shrink-0 text-base font-semibold tracking-normal text-white" href={`/${locale}`}>
          {ui[locale].shortName}
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              className="rounded-full px-3 py-2 text-sm text-white/66 transition hover:bg-white/8 hover:text-white"
              href={`/${locale}/${item.href}`}
              key={item.href}
            >
              {pick(locale, item.labelZh, item.labelEn)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
