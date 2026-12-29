import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import IndustriesPageClient from "@/components/pages/industries/IndustriesPageClient";
import QuerySuspense from "@/components/providers/QuerySuspense";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_LABEL = "مجالات العمل";
const PAGE_DESCRIPTION =
  "نقدم حلولاً متكاملة لإدارة العمليات اليومية، مع التركيز على الكفاءة والدقة، ما يضمن سير العمل بسلاسة ويعزز إنتاجية فرق العمل  نطور أنظمة مبتكرة وأدوات رقمية متقدمة";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_LABEL,
    description: PAGE_DESCRIPTION,
    path: "/industries",
  });
}

export default async function IndustriesPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <QuerySuspense>
      <IndustriesPageClient />
    </QuerySuspense>
  );
}
