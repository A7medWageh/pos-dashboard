import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import ZidErrorView from "@/components/pages/zid-error/ZidErrorView";

export const metadata: Metadata = {
  title: "خطأ في الربط مع زد - حل التقنية",
  description: "حدث خطأ أثناء عملية الربط مع متجر زد.",
  robots: { index: false, follow: false },
};

export default async function ZidErrorPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center bg-[#F9FAFB]" dir="rtl">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#243A96] border-t-transparent" />
        </div>
      }
    >
      <ZidErrorView />
    </Suspense>
  );
}

