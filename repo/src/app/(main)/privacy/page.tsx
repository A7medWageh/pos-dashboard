import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import LegalItemsView from "@/components/pages/legal/LegalItemsView";
import { buildPageMetadata } from "@/lib/site-seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: DEFAULT_LOCALE, namespace: "privacy" });
  return buildPageMetadata({
    title: t("label"),
    description: t("title"),
    path: "/privacy",
  });
}

export default async function PrivacyPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <LegalItemsView
      namespace="privacy"
      bodyField="Privacy"
      highlights={["سياسة الخصوصية", "حماية البيانات"]}
    />
  );
}
