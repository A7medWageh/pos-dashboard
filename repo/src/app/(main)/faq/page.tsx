import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import FaqPageView from "@/components/pages/faq/FaqPageView";
import { buildPageMetadata } from "@/lib/site-seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: DEFAULT_LOCALE, namespace: "faq" });
  return buildPageMetadata({
    title: t("label"),
    description: t("subDescription"),
    path: "/faq",
  });
}

export default async function FaqPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return <FaqPageView />;
}
