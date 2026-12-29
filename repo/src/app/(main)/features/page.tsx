import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import FeaturesListView from "@/components/pages/features/FeaturesListView";
import QuerySuspense from "@/components/providers/QuerySuspense";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_LABEL = "المميزات";
const PAGE_DESCRIPTION =
  "يتميّز نظام حل المحاسبي بتوفير إدارة مالية متكاملة وسهلة الاستخدام، تمنحك تحكمًا دقيقًا في حساباتك وتقاريرك، وتساعدك على اتخاذ قرارات ذكية تدعم نمو أعمالك بثقة وكفاءة.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_LABEL,
    description: PAGE_DESCRIPTION,
    path: "/features",
  });
}

export default async function FeaturesPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <QuerySuspense>
      <FeaturesListView />
    </QuerySuspense>
  );
}
