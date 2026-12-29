import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import SubscribeView from "@/components/pages/subscribe/SubscribeView";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_TITLE = "الاشتراك - حل التقنية";
const PAGE_DESCRIPTION =
  "انضم إلى أكثر من 25,000+ شركة تثق في نظام حل المحاسبي. تجربة سلسة، آمنة ومضمونة، ويمكن الإلغاء في أي وقت.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/subscribe",
  });
}

export default async function SubscribePage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          جاري التحميل...
        </div>
      }
    >
      <SubscribeView />
    </Suspense>
  );
}
