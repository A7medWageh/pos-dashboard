import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import PaymentSuccessView from "@/components/pages/payment-success/PaymentSuccessView";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_TITLE = "تأكيد الاشتراك - حل التقنية";
const PAGE_DESCRIPTION =
  "تم تأكيد اشتراكك بنجاح. مرحباً بك في عائلة حل، يمكنك الآن الاستفادة من جميع مميزات النظام.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/payment-success",
  });
}

export default async function PaymentSuccessPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F3F3F5] flex items-center justify-center">
          جاري التحميل...
        </div>
      }
    >
      <PaymentSuccessView />
    </Suspense>
  );
}
