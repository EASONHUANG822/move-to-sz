import type { Locale } from "@/data/types";
import { ui } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-white/10 px-4 py-10 text-sm text-white/54 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>{ui[locale].footer}</p>
        <p>Move to SZ</p>
      </div>
    </footer>
  );
}
