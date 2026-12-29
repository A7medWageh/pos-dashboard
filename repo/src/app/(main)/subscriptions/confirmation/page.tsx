import type { Metadata } from "next";
import { Suspense } from "react";
import SubscriptionConfirmationView from "@/components/pages/subscriptions/SubscriptionConfirmationView";

export const metadata: Metadata = {
  title: "تأكيد الدفع — حل",
  robots: { index: false, follow: false },
};

export default function SubscriptionConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center bg-[#F3F3F5]">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#243A96] border-t-transparent" />
        </div>
      }
    >
      <SubscriptionConfirmationView />
    </Suspense>
  );
}
