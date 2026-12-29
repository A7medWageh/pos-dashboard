import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import AppsPageClient from "@/components/pages/apps/AppsPageClient";
import QuerySuspense from "@/components/providers/QuerySuspense";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_LABEL = "التطبيقات";
const PAGE_DESCRIPTION =
  "يوفّر نظام حل المحاسبي تكاملًا سلسًا مع مجموعة من التطبيقات والخدمات الأساسية التي يعتمد عليها نشاطك اليومي، مما يسهّل تبادل البيانات بشكل تلقائي ويقلّل من الأخطاء التشغيلية";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_LABEL,
    description: PAGE_DESCRIPTION,
    path: "/apps",
  });
}

export default async function AppsPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <QuerySuspense>
      <AppsPageClient />
    </QuerySuspense>
  );
}
