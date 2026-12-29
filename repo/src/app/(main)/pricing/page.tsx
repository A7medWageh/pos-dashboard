import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import PricingPageView from "@/components/pages/pricing/PricingPageView";
import QuerySuspense from "@/components/providers/QuerySuspense";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_LABEL = "الباقات";
const PAGE_DESCRIPTION =
  "يقدم مجموعة مرنة من الباقات لتناسب مختلف أحجام الأعمال واحتياجاتها، بدءًا من الشركات الناشئة وصولاً إلى المؤسسات الكبرى. تتيح لك الباقات اختيار المزايا التي تتوافق مع طبيعة عملك.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_LABEL,
    description: PAGE_DESCRIPTION,
    path: "/pricing",
  });
}

export default async function PricingPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <QuerySuspense>
      <PricingPageView />
    </QuerySuspense>
  );
}
