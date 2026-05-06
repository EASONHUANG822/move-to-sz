import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import type { Locale } from "@/data/types";
import { isLocale } from "@/lib/i18n";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const title =
    locale === "zh" ? "Move to SZ｜深圳创业者迁移指南" : "Move to SZ｜Shenzhen Founder Relocation Guide";
  const description =
    locale === "zh"
      ? "面向创业者、机器人团队、AI 硬件开发者和跨境创业者的深圳迁移与创业指南。"
      : "A practical Shenzhen relocation and startup guide for founders, robotics teams, AI hardware startups, and cross-border entrepreneurs.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: "Move to SZ",
      images: ["/hero-shenzhen.png"],
      locale: locale === "zh" ? "zh_CN" : "en_US",
      type: "website"
    }
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return (
    <>
      <SiteHeader locale={locale as Locale} />
      <main>{children}</main>
      <Footer locale={locale as Locale} />
    </>
  );
}
