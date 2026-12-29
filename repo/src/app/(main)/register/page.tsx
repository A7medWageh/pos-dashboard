import type { Metadata } from "next";
import { Suspense } from "react";
import GuestOnlyGate from "@/components/providers/GuestOnlyGate";
import RegisterView from "@/components/pages/register/RegisterView";

export const metadata: Metadata = {
  title: "ابدأ مجاناً - حل التقنية",
};

export default function RegisterPage() {
  return (
    <GuestOnlyGate>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            جاري التحميل...
          </div>
        }
      >
        <RegisterView />
      </Suspense>
    </GuestOnlyGate>
  );
}
