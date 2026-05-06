import { notFound } from "next/navigation";
import { EventDirectory } from "@/components/EventDirectory";
import { events } from "@/data/events";
import type { Locale } from "@/data/types";
import { isLocale, ui } from "@/lib/i18n";

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold text-white">{locale === "zh" ? "社区与活动" : "Communities and Events"}</h1>
      <p className="mt-4 max-w-3xl text-white/66">{ui[locale].updatedManually}</p>
      <div className="mt-8">
        <EventDirectory events={events} locale={locale} />
      </div>
    </section>
  );
}
