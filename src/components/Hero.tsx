import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/data/types";
import { ui } from "@/lib/i18n";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative isolate min-h-[calc(100vh-76px)] overflow-hidden">
      <Image
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fill
        priority
        src="/hero-shenzhen.png"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,13,12,0.92)_0%,rgba(4,13,12,0.72)_42%,rgba(4,13,12,0.22)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#06100f] to-transparent" />
      <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-2 text-sm font-medium text-emerald-100">
            {ui[locale].siteName}
          </p>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
            {ui[locale].heroTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76 sm:text-xl">{ui[locale].heroSubtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              className="rounded-full bg-emerald-300 px-6 py-3 text-center text-sm font-semibold text-[#06100f] transition hover:bg-emerald-200"
              href={`/${locale}/guides`}
            >
              {ui[locale].startGuide}
            </Link>
            <Link
              className="rounded-full border border-white/15 bg-white/8 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/14"
              href={`/${locale}/resources`}
            >
              {ui[locale].browseResources}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
