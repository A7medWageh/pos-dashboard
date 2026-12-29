import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import LegalItemsView from "@/components/pages/legal/LegalItemsView";
import { buildPageMetadata } from "@/lib/site-seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: DEFAULT_LOCALE, namespace: "terms" });
  return buildPageMetadata({
    title: t("label"),
    description: t("title"),
    path: "/terms",
  });
}

export default async function TermsPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <LegalItemsView
      namespace="terms"
      bodyField="terms"
      highlights={["الشروط والأحكام", "يضمن حقوق"]}
    />
  );
}
