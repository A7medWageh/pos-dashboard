import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import ContactView from "@/components/pages/contact/ContactView";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_TITLE = "تواصل معنا";
const PAGE_DESCRIPTION =
  "تواصل معنا اليوم لطرح استفساراتك أو الانضمام إلى نظامنا المحاسبي، وابدأ رحلة مالية أكثر دقة وسهولة تدعم نمو أعمالك بثقة.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/contact",
  });
}

export default async function ContactPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return <ContactView />;
}
