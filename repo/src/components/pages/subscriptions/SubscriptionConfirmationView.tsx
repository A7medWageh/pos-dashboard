"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import * as api from "@/lib/api";
import { finalizeStorePaymentGatewayReturn } from "@/lib/finalize-store-payment-gateway";
import { resolvePaymentGate } from "@/lib/payment-status";
import {
  resolveSubscriptionReturnQuery,
  subscriptionReturnQueryToRecord,
  type SubscriptionReturnQuery,
} from "@/lib/subscription-return-context";

export default function SubscriptionConfirmationView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [busy, setBusy] = useState(true);
  const [errorText, setErrorText] = useState<string | null>(null);

  const navigateToSuccess = useCallback(
    (q: SubscriptionReturnQuery) => {
      const params = new URLSearchParams(q).toString();
      router.replace(`/payment-success${params ? `?${params}` : ""}`);
    },
    [router],
  );

  const navigateToFailed = useCallback(
    (q: SubscriptionReturnQuery, message: string) => {
      const merged: SubscriptionReturnQuery = {
        ...q,
        status: "failed",
        message,
      };
      router.replace(
        `/payment-success?${new URLSearchParams(merged).toString()}`,
      );
    },
    [router],
  );

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setBusy(true);
      setErrorText(null);

      const resolved = resolveSubscriptionReturnQuery(searchParams);
      const query = subscriptionReturnQueryToRecord(resolved);
      const paymentId = resolved.payment_id?.trim() ?? "";

      if (!paymentId) {
        if (!cancelled) {
          setErrorText(
            "تعذر استلام بيانات الدفع من بوابة الدفع. أعد المحاولة من صفحة الاشتراك.",
          );
          setBusy(false);
        }
        return;
      }

      try {
        const r = await finalizeStorePaymentGatewayReturn(
          api.get,
          api.post,
          query,
        );

        if (cancelled) return;

        if (!r.skipped && !r.outcome.success) {
          navigateToFailed(resolved, r.outcome.message);
          return;
        }

        const gate = await resolvePaymentGate(api.get, paymentId);
        if (!gate.allow) {
          navigateToFailed(resolved, gate.message);
          return;
        }

        navigateToSuccess(resolved);
      } catch {
        if (!cancelled) {
          navigateToFailed(
            resolved,
            "حدث خطأ غير متوقع أثناء تسجيل بيانات الدفع",
          );
        }
      } finally {
        if (!cancelled) setBusy(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [searchParams, navigateToSuccess, navigateToFailed]);

  return (
    <div
      className="min-h-[50vh] flex flex-col items-center justify-center gap-3 bg-[#F3F3F5] px-4 py-16"
      dir="rtl"
    >
      {busy && (
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#243A96] border-t-transparent" />
      )}
      <p className="max-w-md text-center text-sm text-[#4A5565]">
        {busy
          ? "جاري تسجيل بيانات الدفع والتوجيه لتأكيد الاشتراك…"
          : "تم."}
      </p>
      {errorText && !busy && (
        <>
          <p className="max-w-lg text-center text-xs text-[#92400e]">
            {errorText}
          </p>
          <button
            type="button"
            className="rounded-lg border border-[#E7EAEE] bg-white px-4 py-2 text-xs text-[#131313]"
            onClick={() => router.push("/subscribe")}
          >
            العودة للاشتراك
          </button>
        </>
      )}
    </div>
  );
}
