"use client";

import { useEffect } from "react";
import AppButton from "@/components/global/AppButton";

export default function MainError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[MainLayout] client render error:", error);
  }, [error]);

  return (
    <div
      className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6 py-16 text-center"
      dir="rtl"
    >
      <h1 className="text-[20px] font-semibold text-[#131313]">
        حدث خطأ أثناء تحميل الصفحة
      </h1>
      <p className="max-w-md text-[14px] leading-relaxed text-[#64748B]">
        نعتذر عن الإزعاج. يمكنك إعادة المحاولة أو تحديث الصفحة.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <AppButton variant="filled" size="md" onClick={() => reset()}>
          إعادة المحاولة
        </AppButton>
        <AppButton variant="ghost" size="md" href="/">
          العودة للرئيسية
        </AppButton>
      </div>
    </div>
  );
}
