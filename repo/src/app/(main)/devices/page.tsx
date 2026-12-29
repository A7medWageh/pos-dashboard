import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import DevicesPageClient from "@/components/pages/devices/DevicesPageClient";
import QuerySuspense from "@/components/providers/QuerySuspense";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_LABEL = "الأجهزة";
const PAGE_DESCRIPTION =
  "قسم الأجهزة يقدم لك أحدث الأجهزة المخصصة لدعم النظام المحاسبي، مع مواصفات عالية أسعار تنافسية، لتضمن تشغيل سلس وفعال وتحقيق أقصى استفادة من حلولنا المالية.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_LABEL,
    description: PAGE_DESCRIPTION,
    path: "/devices",
  });
}

export default async function DevicesPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <QuerySuspense>
      <DevicesPageClient />
    </QuerySuspense>
  );
}
