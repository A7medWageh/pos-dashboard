"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/navigation";
import AppButton from "@/components/global/AppButton";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";

export default function ZidErrorView() {
  const searchParams = useSearchParams();

  const rawMessage = useMemo(() => {
    const msg =
      searchParams.get("message") ||
      searchParams.get("error") ||
      searchParams.get("error_description") ||
      searchParams.get("msg");
    return msg ? msg.trim() : "";
  }, [searchParams]);

  const displayMessage =
    rawMessage ||
    "حدث خطأ أثناء عملية الربط مع متجر زد. يرجى إعادة المحاولة لاحقاً.";

  // Helpful Arabic explanation if the error is a known message like "This Zid store is already connected to another account"
  const arabicExplanation = useMemo(() => {
    if (!rawMessage) return null;
    const lower = rawMessage.toLowerCase();
    if (lower.includes("already connected to another account")) {
      return "هذا المتجر في زد مرتبط بالفعل بحساب آخر على نظام حل. يرجى تسجيل الدخول بالحساب المرتبط أو إلغاء ربط المتجر من الحساب السابق قبل المحاولة مجدداً.";
    }
    return null;
  }, [rawMessage]);

  return (
    <div className="zid-error-page min-h-[calc(100vh-140px)] flex flex-col justify-center bg-[#F9FAFB]" dir="rtl">
      <AppSection bg="light" py="lg">
        <AppContainer>
          <div className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-[24px] border border-[#E7EAEE] bg-white p-[clamp(24px,4vw,40px)] text-center ">


            {/* Title & Badge */}
            <div className="flex flex-col items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] px-3.5 py-1 text-[12px] font-semibold text-[#DC2626]">
                تكامل منصة زد (Zid)
              </span>
              <h1 className="text-[clamp(20px,2vw,26px)] font-bold text-[#101828] leading-[1.4]">
                تعذر إتمام الربط مع متجر زد
              </h1>
              <p className="max-w-md text-[14px] leading-relaxed text-[#4A5565]">
                واجهنا مشكلة أثناء استلام بيانات الربط من منصة زد. يرجى مراجعة التفاصيل أدناه.
              </p>
            </div>

            {/* Validation Box */}
            <div
              role="alert"
              aria-live="assertive"
              className="w-full rounded-[16px] border border-[#FECACA] bg-[#FEF2F2] p-5 text-right transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0 text-[#DC2626]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[13px] font-bold text-[#991B1B]">
                    رسالة التحقق (Validation Message):
                  </p>
                  <p
                    className="break-words text-[14px] font-medium leading-relaxed text-[#7F1D1D]"
                    dir="auto"
                  >
                    {displayMessage}
                  </p>
                  {arabicExplanation && (
                    <div className="mt-2.5 pt-2.5 border-t border-[#FECACA]/70 text-[13px] text-[#991B1B] leading-relaxed">
                      <span className="font-semibold ml-1">توضيح:</span>
                      {arabicExplanation}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <AppButton variant="filled" size="md" href="/apps">
                العودة للتطبيقات
              </AppButton>
              <AppButton variant="ghost" size="md" href="/">
                الرئيسية
              </AppButton>
            </div>

            {/* Support Link */}
            <p className="text-[13px] text-[#64748B]">
              تواجه صعوبة في الربط؟{" "}
              <Link
                href="/contact"
                className="font-medium text-[#243A96] underline underline-offset-2 hover:text-[#1a2d7a]"
              >
                تواصل مع الدعم الفني
              </Link>
            </p>
          </div>
        </AppContainer>
      </AppSection>
    </div>
  );
}

