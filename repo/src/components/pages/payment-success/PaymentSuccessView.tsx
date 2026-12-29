"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import gsap from "gsap";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import { Link } from "@/i18n/navigation";
import {
  requestCurrentSubscription,
  requestRenewSubscription,
} from "@/services/subscription";
import type { SubscriptionItem } from "@/services/subscription";
import * as api from "@/lib/api";
import { finalizeStorePaymentGatewayReturn } from "@/lib/finalize-store-payment-gateway";
import {
  readPendingPaymentContext,
  clearPendingPaymentContext,
} from "@/lib/payment-pending-context";
import {
  buildInvoicePricingFromPackage,
  clearPaymentInvoicePricing,
  readPaymentInvoicePricing,
  type PaymentInvoicePricing,
} from "@/lib/payment-invoice-pricing";
import {
  extractPaymentIdFromSnapshot,
  resolvePaymentGate,
  resolvePaymentIdFromSources,
} from "@/lib/payment-status";
import { peekMoyasarPaymentSnapshot } from "@/lib/moyasar-payment-snapshot";
import AppButton from "@/components/global/AppButton";
import TestimonialRatingModal from "@/components/pages/homepage/TestimonialRatingModal";
import { useAuthStore } from "@/stores/auth";

type UiPhase = "loading" | "success" | "soft_success" | "failed" | "uncertain";

function money(n: number | null | undefined): string {
  return `${Number(n ?? 0).toLocaleString("en-SA", { maximumFractionDigits: 2, minimumFractionDigits: 2 })} ريال`;
}

function firstRouteQuery(
  sp: URLSearchParams,
  ...keys: string[]
): string | undefined {
  for (const k of keys) {
    const v = sp.get(k);
    if (v != null) {
      const s = v.trim();
      if (s) return s;
    }
  }
  return undefined;
}

function gatewayIndicatesFailure(sp: URLSearchParams): boolean {
  const raw = [
    sp.get("status") ?? "",
    sp.get("payment_status") ?? "",
    sp.get("state") ?? "",
    sp.get("message") ?? "",
    sp.get("error") ?? "",
  ]
    .join(" ")
    .toLowerCase();
  if (!raw.trim()) return false;
  return /fail|failure|cancel|declin|void|error|expire|reject/.test(raw);
}

function runSuccessRevealAnimations() {
  gsap.fromTo(
    ".success-icon",
    { scale: 0.5, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" },
  );
  gsap.fromTo(
    ".sub-card",
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: "expo.out" },
  );
  gsap.fromTo(
    ".features-card",
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, delay: 0.4, ease: "expo.out" },
  );
  gsap.fromTo(
    ".sparks-wrapper svg",
    { scale: 0, opacity: 0, rotation: -30 },
    {
      scale: 1,
      opacity: 1,
      rotation: 0,
      duration: 0.6,
      stagger: 0.12,
      delay: 0.2,
      ease: "back.out(2)",
    },
  );
}

const PAYMENT_SUCCESS_RUN_PREFIX = "7l_payment_success_run_";

function paymentSuccessRunKey(paymentId: string): string {
  return `${PAYMENT_SUCCESS_RUN_PREFIX}${paymentId}`;
}

function markPaymentSuccessRunning(paymentId: string): boolean {
  if (typeof window === "undefined") return true;
  try {
    const key = paymentSuccessRunKey(paymentId);
    const state = sessionStorage.getItem(key);
    if (state === "done" || state === "running") return false;
    sessionStorage.setItem(key, "running");
    return true;
  } catch {
    return true;
  }
}

function markPaymentSuccessDone(paymentId: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(paymentSuccessRunKey(paymentId), "done");
  } catch {
    /* ignore */
  }
}

function clearPaymentSuccessRun(paymentId: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(paymentSuccessRunKey(paymentId));
  } catch {
    /* ignore */
  }
}

function resolveRoutePaymentId(sp: URLSearchParams): string {
  return resolvePaymentIdFromSources(
    firstRouteQuery(sp, "payment_id", "id", "paymentId"),
    extractPaymentIdFromSnapshot(peekMoyasarPaymentSnapshot()),
  );
}

export default function PaymentSuccessView() {
  const searchParams = useSearchParams();
  const mountedRef = useRef(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [phase, setPhase] = useState<UiPhase>("loading");
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [failureMessage, setFailureMessage] = useState(
    "تعذر تأكيد عملية الدفع.",
  );
  const [subscription, setSubscription] = useState<SubscriptionItem | null>(
    null,
  );
  const [invoicePricing, setInvoicePricing] =
    useState<PaymentInvoicePricing | null>(null);

  const lang = "ar" as const;
  const isFreeTrial = searchParams.get("free_trial") === "1";

  const retryQuery = useMemo(() => {
    const pk = searchParams.get("package_id") ?? "";
    const pl = searchParams.get("plan") ?? "";
    const cp = searchParams.get("coupon_code") ?? "";
    const o: Record<string, string> = {};
    if (pk) o.package_id = pk;
    if (pl) o.plan = pl;
    if (cp) o.coupon_code = cp;
    return o;
  }, [searchParams]);

  const retryQueryString = useMemo(() => {
    const qs = new URLSearchParams(retryQuery).toString();
    return qs ? `?${qs}` : "";
  }, [retryQuery]);

  const packageInfo = subscription?.package ?? null;

  const planName = useMemo(() => {
    const p = packageInfo;
    if (!p) return searchParams.get("plan") || ".......";
    const t =
      p.translation?.title?.[lang] ?? p.translation?.[lang]?.title;
    return t || p.title || searchParams.get("plan") || ".......";
  }, [packageInfo, searchParams]);

  const subscriptionCode = useMemo(() => {
    const id = subscription?.id;
    return id != null ? `SUB-${String(id).padStart(8, "0")}` : ".......";
  }, [subscription]);

  const invoiceDate = subscription?.created_at || ".......";

  const periodLabel =
    subscription?.period_type_translation?.[lang] ||
    subscription?.period_type ||
    ".......";

  const pkgPrice = useMemo(() => {
    if (isFreeTrial) return money(0);
    if (invoicePricing) return money(invoicePricing.price);
    return money(packageInfo?.price);
  }, [invoicePricing, packageInfo, isFreeTrial]);

  const pkgDiscount = useMemo(() => {
    if (isFreeTrial) return money(0);
    if (invoicePricing) return money(invoicePricing.discount_amount);
    return money(0);
  }, [invoicePricing, isFreeTrial]);

  const pkgTax = useMemo(() => {
    if (isFreeTrial) return money(0);
    if (invoicePricing) return money(invoicePricing.tax);
    return money(packageInfo?.tax);
  }, [invoicePricing, packageInfo, isFreeTrial]);

  const pkgTotal = useMemo(() => {
    if (isFreeTrial) return money(0);
    if (invoicePricing) return money(invoicePricing.total);
    const paid = Number(subscription?.paid_amount);
    if (Number.isFinite(paid) && paid > 0) return money(paid);
    return money(packageInfo?.total);
  }, [invoicePricing, packageInfo, subscription?.paid_amount, isFreeTrial]);

  const features = useMemo(() => {
    const items = packageInfo?.package_items;
    if (!Array.isArray(items) || !items.length) return ["......."];
    return items.map(
      (x) =>
        x.translation?.title?.[lang] ??
        x.translation?.[lang]?.title ??
        x.title ??
        ".......",
    );
  }, [packageInfo]);

  useEffect(() => {
    if (phase === "success" || phase === "soft_success") {
      runSuccessRevealAnimations();
    }
  }, [phase]);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    toast.dismiss();

    async function run() {
      const savedInvoicePricing = readPaymentInvoicePricing();
      if (savedInvoicePricing) setInvoicePricing(savedInvoicePricing);

      const isFreeTrial = searchParams.get("free_trial") === "1";

      if (isFreeTrial) {
        clearPaymentInvoicePricing();
        const row = await requestCurrentSubscription(api.get);
        if (row) setSubscription(row);
        setPhase("success");
        return;
      }

      if (gatewayIndicatesFailure(searchParams)) {
        const msg = (
          firstRouteQuery(searchParams, "message", "error") ?? ""
        ).trim();
        setFailureMessage(
          msg.length
            ? msg
            : "عادتك من بوابة الدفع دون تأكيد ناجح؛ يمكنك إعادة المحاولة أو التحقق مع البنك.",
        );
        setPhase("failed");
        clearPendingPaymentContext();
        clearPaymentInvoicePricing();
        return;
      }

      const pid = resolveRoutePaymentId(searchParams);

      if (pid) {
        setPhase("loading");

        const gate = await resolvePaymentGate(api.get, pid);
        if (!gate.allow) {
          clearPaymentSuccessRun(pid);
          clearPendingPaymentContext();
          clearPaymentInvoicePricing();
          setFailureMessage(gate.message);
          setPhase("failed");
          toast.error(gate.message, { id: `payment-failed-${pid}` });
          return;
        }

        if (!markPaymentSuccessRunning(pid)) {
          const row = await requestCurrentSubscription(api.get);
          if (row) {
            setSubscription(row);
            if (!savedInvoicePricing && row.package) {
              setInvoicePricing(buildInvoicePricingFromPackage(row.package));
            }
          }
          clearPaymentInvoicePricing();
          setPhase(row ? "success" : "soft_success");
          return;
        }

        const queryObj: Record<string, unknown> = {};
        searchParams.forEach((v, k) => {
          queryObj[k] = v;
        });

        const finalized = await finalizeStorePaymentGatewayReturn(
          api.get,
          api.post,
          queryObj,
        );

        if (!finalized.skipped && !finalized.outcome.success) {
          clearPaymentSuccessRun(pid);
          clearPendingPaymentContext();
          clearPaymentInvoicePricing();
          setFailureMessage(finalized.outcome.message);
          setPhase("failed");
          toast.error(finalized.outcome.message, { id: `payment-failed-${pid}` });
          return;
        }

        const pending = readPendingPaymentContext();
        const couponFrom =
          pending?.coupon_code ??
          firstRouteQuery(searchParams, "coupon_code") ??
          undefined;
        const pkg =
          pending?.package_id ??
          firstRouteQuery(searchParams, "package_id") ??
          undefined;

        const outcome = await requestRenewSubscription(api.post, pid, {
          coupon_code: couponFrom?.trim(),
          ...(pkg ? { package_id: pkg } : {}),
        });
        clearPendingPaymentContext();

        if (!outcome.success) {
          clearPaymentSuccessRun(pid);
          setFailureMessage(outcome.message);
          setPhase("failed");
          toast.error(outcome.message, { id: `payment-failed-${pid}` });
          return;
        }

        const finalGate = await resolvePaymentGate(api.get, pid);
        if (!finalGate.allow) {
          clearPaymentSuccessRun(pid);
          clearPendingPaymentContext();
          clearPaymentInvoicePricing();
          setFailureMessage(finalGate.message);
          setPhase("failed");
          toast.error(finalGate.message, { id: `payment-failed-${pid}` });
          return;
        }

        markPaymentSuccessDone(pid);
        clearPaymentInvoicePricing();
        toast.success(outcome.message, { id: `payment-success-${pid}` });

        const row = await requestCurrentSubscription(api.get);
        if (row) {
          setSubscription(row);
          if (!savedInvoicePricing && row.package) {
            setInvoicePricing(buildInvoicePricingFromPackage(row.package));
          }
        }
        setPhase("success");
        return;
      }

      const pendingCtx = readPendingPaymentContext();
      const row = await requestCurrentSubscription(api.get);
      if (row) {
        setSubscription(row);
        if (!savedInvoicePricing && row.package) {
          setInvoicePricing(buildInvoicePricingFromPackage(row.package));
        }
        clearPaymentInvoicePricing();
        if (pendingCtx) {
          setFailureMessage(
            "تعذر ربط عملية الدفع بالرابط. أعد المحاولة من صفحة الاشتراك.",
          );
          setPhase("uncertain");
          return;
        }
        setPhase("soft_success");
        return;
      }
      clearPaymentInvoicePricing();
      setFailureMessage("");
      setPhase("uncertain");
    }

    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "loading") {
    return (
      <div className="payment-success-page min-h-screen bg-[#F3F3F5]" dir="rtl">
        <AppSection bg="none" py="lg">
          <AppContainer>
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 py-24">
              <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#243A96] border-t-transparent" />
              <p className="max-w-md text-center text-[15px] font-medium text-[#101828]">
                جاري التحقق مع الخادم لتأكيد الاشتراك…
              </p>
              <p className="max-w-md text-center text-[13px] text-[#4A5565]">
                لا تغلق الصفحة قبل انتهاء التحقق من البنك.
              </p>
            </div>
          </AppContainer>
        </AppSection>
      </div>
    );
  }

  if (phase === "failed") {
    return (
      <div className="payment-success-page min-h-screen bg-[#F3F3F5]" dir="rtl">
        <AppSection bg="none" py="lg">
          <AppContainer>
            <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center gap-6 py-16 text-center">
              <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-red-50">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                    stroke="#DC2626"
                    strokeWidth="2"
                  />
                  <path
                    d="M15 9L9 15M9 9L15 15"
                    stroke="#DC2626"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h1 className="text-[clamp(22px,2vw,28px)] font-semibold text-[#101828]">
                فشلت عملية الدفع
              </h1>
              <p className="text-[clamp(13px,1.2vw,16px)] text-[#4A5565]">
                {failureMessage}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href={`/subscribe${retryQueryString}`}
                  className="inline-flex h-[48px] items-center justify-center rounded-[12px] bg-[#243A96] px-8 text-[14px] font-medium text-white hover:bg-[#1a2d7a]"
                >
                  إعادة محاولة الدفع
                </Link>
                <Link
                  href="/"
                  className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-[#E7EAEE] bg-white px-8 text-[14px] font-medium text-[#131313] hover:bg-[#F9FAFB]"
                >
                  الرئيسية
                </Link>
              </div>
            </div>
          </AppContainer>
        </AppSection>
      </div>
    );
  }

  if (phase === "uncertain") {
    return (
      <div className="payment-success-page min-h-screen bg-[#F3F3F5]" dir="rtl">
        <AppSection bg="none" py="lg">
          <AppContainer>
            <div className="mx-auto flex min-h-[45vh] max-w-xl flex-col items-center gap-5 py-14 text-center">
              <p className="text-[15px] font-medium text-[#101828]">
                لم نجد معلومات تأكيد دفع متصلة بالرابط
              </p>
              <p className="text-[13px] leading-relaxed text-[#4A5565]">
                إذا أنجزت عملية الدفع في صفحة البنك انتظر رسالة النظام، أو عد
                لصفحة الاشتراك لإعادة المحاولة.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href={`/subscribe${retryQueryString}`}
                  className="inline-flex h-[46px] items-center justify-center rounded-[12px] bg-[#243A96] px-7 text-[14px] text-white"
                >
                  صفحة الاشتراك
                </Link>
                <Link
                  href="/"
                  className="inline-flex h-[46px] items-center justify-center rounded-[12px] border px-7 text-[14px]"
                >
                  الرئيسية
                </Link>
              </div>
            </div>
          </AppContainer>
        </AppSection>
      </div>
    );
  }

  return (
    <div className="payment-success-page min-h-screen bg-[#F3F3F5]" dir="rtl">
      <svg
        className="absolute left-[15%] top-[80px]"
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
      >
        <path
          d="M14.6894 3.75161C14.7466 3.44575 14.9089 3.1695 15.1482 2.9707C15.3876 2.77191 15.6889 2.66309 16.0001 2.66309C16.3113 2.66309 16.6126 2.77191 16.852 2.9707C17.0913 3.1695 17.2536 3.44575 17.3108 3.75161L18.7121 11.1623C18.8116 11.6891 19.0677 12.1738 19.4468 12.5529C19.8259 12.932 20.3106 13.1881 20.8374 13.2876L28.2481 14.6889C28.554 14.7461 28.8302 14.9084 29.029 15.1477C29.2278 15.3871 29.3366 15.6885 29.3366 15.9996C29.3366 16.3108 29.2278 16.6121 29.029 16.8515C28.8302 17.0908 28.554 17.2531 28.2481 17.3103L20.8374 18.7116C20.3106 18.8111 19.8259 19.0672 19.4468 19.4463C19.0677 19.8255 18.8116 20.3101 18.7121 20.8369L17.3108 28.2476C17.2536 28.5535 17.0913 28.8297 16.852 29.0285C16.6126 29.2273 16.3113 29.3361 16.0001 29.3361C15.6889 29.3361 15.3876 29.2273 15.1482 29.0285C14.9089 28.8297 14.7466 28.5535 14.6894 28.2476L13.2881 20.8369C13.1886 20.3101 12.9325 19.8255 12.5534 19.4463C12.1743 19.0672 11.6896 18.8111 11.1628 18.7116L3.7521 17.3103C3.44624 17.2531 3.16999 17.0908 2.97119 16.8515C2.7724 16.6121 2.66357 16.3108 2.66357 15.9996C2.66357 15.6885 2.7724 15.3871 2.97119 15.1477C3.16999 14.9084 3.44624 14.7461 3.7521 14.6889L11.1628 13.2876C11.6896 13.1881 12.1743 12.932 12.5534 12.5529C12.9325 12.1738 13.1886 11.6891 13.2881 11.1623L14.6894 3.75161Z"
          stroke="#FDC700"
          strokeWidth="2.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26.6667 2.66699V8.00033"
          stroke="#FDC700"
          strokeWidth="2.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29.3333 5.33301H24"
          stroke="#FDC700"
          strokeWidth="2.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.33341 29.3333C6.80617 29.3333 8.00008 28.1394 8.00008 26.6667C8.00008 25.1939 6.80617 24 5.33341 24C3.86066 24 2.66675 25.1939 2.66675 26.6667C2.66675 28.1394 3.86066 29.3333 5.33341 29.3333Z"
          stroke="#FDC700"
          strokeWidth="2.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className="absolute right-[20%] top-[250px]"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M11.017 2.81444C11.0598 2.58504 11.1815 2.37786 11.3611 2.22876C11.5406 2.07966 11.7666 1.99805 12 1.99805C12.2333 1.99805 12.4593 2.07966 12.6389 2.22876C12.8184 2.37786 12.9401 2.58504 12.983 2.81444L14.034 8.37244C14.1086 8.76759 14.3006 9.13106 14.585 9.41541C14.8693 9.69977 15.2328 9.8918 15.628 9.96644L21.186 11.0174C21.4153 11.0603 21.6225 11.182 21.7716 11.3615C21.9207 11.5411 22.0023 11.7671 22.0023 12.0004C22.0023 12.2338 21.9207 12.4598 21.7716 12.6393C21.6225 12.8189 21.4153 12.9406 21.186 12.9834L15.628 14.0344C15.2328 14.1091 14.8693 14.3011 14.585 14.5855C14.3006 14.8698 14.1086 15.2333 14.034 15.6284L12.983 21.1864C12.9401 21.4158 12.8184 21.623 12.6389 21.7721C12.4593 21.9212 12.2333 22.0028 12 22.0028C11.7666 22.0028 11.5406 21.9212 11.3611 21.7721C11.1815 21.623 11.0598 21.4158 11.017 21.1864L9.96595 15.6284C9.89131 15.2333 9.69928 14.8698 9.41492 14.5855C9.13057 14.3011 8.7671 14.1091 8.37195 14.0344L2.81395 12.9834C2.58456 12.9406 2.37737 12.8189 2.22827 12.6393C2.07917 12.4598 1.99756 12.2338 1.99756 12.0004C1.99756 11.7671 2.07917 11.5411 2.22827 11.3615C2.37737 11.182 2.58456 11.0603 2.81395 11.0174L8.37195 9.96644C8.7671 9.8918 9.13057 9.69977 9.41492 9.41541C9.69928 9.13106 9.89131 8.76759 9.96595 8.37244L11.017 2.81444Z"
          stroke="#05DF72"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 2V6"
          stroke="#05DF72"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 4H18"
          stroke="#05DF72"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 22C5.10457 22 6 21.1046 6 20C6 18.8954 5.10457 18 4 18C2.89543 18 2 18.8954 2 20C2 21.1046 2.89543 22 4 22Z"
          stroke="#05DF72"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <AppSection bg="none" py="sm">
        <AppContainer>
          <div className="flex flex-col items-center gap-[20px]">
            <div className="relative flex flex-col items-center gap-[16px] py-[clamp(24px,3vw,40px)]">
              <div className="sparks-wrapper absolute inset-0 pointer-events-none">
                <svg
                  className="absolute top-[10px] right-[-60px]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 19 19"
                  fill="none"
                >
                  <path
                    d="M8.34966 1.51334C8.38536 1.32217 8.4868 1.14952 8.63641 1.02527C8.78601 0.901021 8.97435 0.833008 9.16882 0.833008C9.36329 0.833008 9.55164 0.901021 9.70124 1.02527C9.85085 1.14952 9.95229 1.32217 9.98799 1.51334L10.8638 6.145C10.926 6.47429 11.0861 6.77718 11.323 7.01415C11.56 7.25111 11.8629 7.41113 12.1922 7.47334L16.8238 8.34917C17.015 8.38488 17.1876 8.48631 17.3119 8.63592C17.4361 8.78552 17.5042 8.97387 17.5042 9.16834C17.5042 9.36281 17.4361 9.55115 17.3119 9.70076C17.1876 9.85036 17.015 9.9518 16.8238 9.9875L12.1922 10.8633C11.8629 10.9255 11.56 11.0856 11.323 11.3225C11.0861 11.5595 10.926 11.8624 10.8638 12.1917L9.98799 16.8233C9.95229 17.0145 9.85085 17.1872 9.70124 17.3114C9.55164 17.4357 9.36329 17.5037 9.16882 17.5037C8.97435 17.5037 8.78601 17.4357 8.63641 17.3114C8.4868 17.1872 8.38536 17.0145 8.34966 16.8233L7.47382 12.1917C7.41162 11.8624 7.25159 11.5595 7.01463 11.3225C6.77767 11.0856 6.47478 10.9255 6.14549 10.8633L1.51382 9.9875C1.32266 9.9518 1.15 9.85036 1.02576 9.70076C0.901509 9.55115 0.833496 9.36281 0.833496 9.16834C0.833496 8.97387 0.901509 8.78552 1.02576 8.63592C1.15 8.48631 1.32266 8.38488 1.51382 8.34917L6.14549 7.47334C6.47478 7.41113 6.77767 7.25111 7.01463 7.01415C7.25159 6.77718 7.41162 6.47429 7.47382 6.145L8.34966 1.51334Z"
                    stroke="#FB64B6"
                    strokeWidth="1.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg
                  className="absolute bottom-[10px] left-[-60px]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                >
                  <path
                    d="M11.6894 2.11945C11.7394 1.85182 11.8814 1.6101 12.0908 1.43616C12.3003 1.26221 12.564 1.16699 12.8362 1.16699C13.1085 1.16699 13.3722 1.26221 13.5816 1.43616C13.791 1.6101 13.9331 1.85182 13.983 2.11945L15.2092 8.60379C15.2963 9.06479 15.5203 9.48884 15.8521 9.82058C16.1838 10.1523 16.6079 10.3764 17.0689 10.4635L23.5532 11.6896C23.8208 11.7396 24.0626 11.8816 24.2365 12.0911C24.4104 12.3005 24.5057 12.5642 24.5057 12.8365C24.5057 13.1087 24.4104 13.3724 24.2365 13.5818C24.0626 13.7913 23.8208 13.9333 23.5532 13.9833L17.0689 15.2095C16.6079 15.2965 16.1838 15.5206 15.8521 15.8523C15.5203 16.1841 15.2963 16.6081 15.2092 17.0691L13.983 23.5535C13.9331 23.8211 13.791 24.0628 13.5816 24.2367C13.3722 24.4107 13.1085 24.5059 12.8362 24.5059C12.564 24.5059 12.3003 24.4107 12.0908 24.2367C11.8814 24.0628 11.7394 23.8211 11.6894 23.5535L10.4632 17.0691C10.3761 16.6081 10.1521 16.1841 9.82034 15.8523C9.48859 15.5206 9.06455 15.2965 8.60354 15.2095L2.11921 13.9833C1.85158 13.9333 1.60986 13.7913 1.43591 13.5818C1.26197 13.3724 1.16675 13.1087 1.16675 12.8365C1.16675 12.5642 1.26197 12.3005 1.43591 12.0911C1.60986 11.8816 1.85158 11.7396 2.11921 11.6896L8.60354 10.4635C9.06455 10.3764 9.48859 10.1523 9.82034 9.82058C10.1521 9.48884 10.3761 9.06479 10.4632 8.60379L11.6894 2.11945Z"
                    stroke="#51A2FF"
                    strokeWidth="2.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="success-icon w-[96px] h-[96px] rounded-full bg-[#243A96] flex items-center justify-center shadow-[0_8px_32px_rgba(36,58,150,0.3)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="60"
                  height="60"
                  viewBox="0 0 60 60"
                  fill="none"
                >
                  <path
                    d="M30 55C43.8071 55 55 43.8071 55 30C55 16.1929 43.8071 5 30 5C16.1929 5 5 16.1929 5 30C5 43.8071 16.1929 55 30 55Z"
                    stroke="white"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22.5 30L27.5 35L37.5 25"
                    stroke="white"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="flex flex-col items-center gap-[8px] text-center">
                <h1 className="text-[clamp(26px,2.5vw,30px)] font-normal text-[#101828]">
                  مبروك! تم تفعيل اشتراكك بنجاح
                </h1>
                <p className="text-[clamp(13px,1.2vw,16px)] text-[#4A5565]">
                  مرحباً بك في عائلة حل ! اشتراكك الآن نشط ويمكنك الاستفادة من
                  جميع مميزات النظام
                </p>
              </div>
            </div>

            <div className="sub-card w-full max-w-[728px] bg-white rounded-[16px] border border-[rgba(19,19,19,0.1)] p-[clamp(20px,2.5vw,32px)] flex flex-col gap-[20px]">
              <div className="flex items-center justify-start gap-[8px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                >
                  <path
                    d="M26.6668 17.3333C26.6668 23.9999 22.0002 27.3333 16.4535 29.2666C16.163 29.365 15.8475 29.3603 15.5602 29.2533C10.0002 27.3333 5.3335 23.9999 5.3335 17.3333V7.99995C5.3335 7.64633 5.47397 7.30719 5.72402 7.05714C5.97407 6.80709 6.31321 6.66662 6.66683 6.66662C9.3335 6.66662 12.6668 5.06662 14.9868 3.03995C15.2693 2.79861 15.6286 2.66602 16.0002 2.66602C16.3717 2.66602 16.731 2.79861 17.0135 3.03995C19.3468 5.07995 22.6668 6.66662 25.3335 6.66662C25.6871 6.66662 26.0263 6.80709 26.2763 7.05714C26.5264 7.30719 26.6668 7.64633 26.6668 7.99995V17.3333Z"
                    stroke="#243A96"
                    strokeWidth="2.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h2 className="text-[clamp(18px,1.3vw,20px)] font-normal text-[#101828]">
                  تفاصيل الاشتراك
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                <div className="flex flex-col gap-[16px]">
                  <div className="flex flex-col items-start gap-[4px] bg-[#F9FAFB] rounded-[10px] p-[16px]">
                    <span className="text-[clamp(12px,1.2vw,14px)] font-normal text-[#4A5565]">
                      رقم الاشتراك
                    </span>
                    <span className="text-[clamp(14px,1.2vw,16px)] font-normal text-[#131313] tracking-wider">
                      {subscriptionCode}
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-[4px] p-[16px] rounded-[10px] bg-[#F9FAFB]">
                    <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#4A5565]">
                      الباقة
                    </span>
                    <span className="text-[clamp(14px,1vw,16px)] font-bold text-[#131313]">
                      {planName}
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-[4px] bg-[#F9FAFB] rounded-[10px] p-[16px]">
                    <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#4A5565]">
                      مدة الباقة
                    </span>
                    <span className="text-[clamp(14px,1vw,16px)] font-bold text-[#131313]">
                      {periodLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-[16px]">
                  <div className="flex items-center justify-start gap-[12px] p-[16px] rounded-[10px] bg-[#EFF6FF] border border-[#BEDBFF]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path d="M8 2V6" stroke="#155DFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M16 2V6" stroke="#155DFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z" stroke="#155DFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 10H21" stroke="#155DFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="flex flex-col items-start gap-[2px]">
                      <span className="text-[clamp(10px,1vw,12px)] text-[#1C398E]">
                        تاريخ الفاتورة
                      </span>
                      <span className="text-[clamp(12px,1vw,14px)] font-bold text-[#1C398E]">
                        {invoiceDate}
                      </span>
                    </div>
                  </div>

                  <div
                    className="p-[20px] rounded-[10px] flex flex-col gap-[8px]"
                    style={{
                      background:
                        "linear-gradient(270deg, #243A96 0.15%, #203072 99.88%)",
                    }}
                  >
                    <div className="flex items-center justify-between pb-[8px]">
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#FFFFFFCC]">
                        المبلغ المدفوع
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#FFFFFFCC]">
                        سعر الباقة
                      </span>
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#FFFFFFCC]">
                        {pkgPrice}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#FFFFFFCC]">
                        الخصم
                      </span>
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#FFFFFFCC]">
                        {pkgDiscount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#FFFFFFCC]">
                        ضريبة القيمة المضافة
                      </span>
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#FFFFFFCC]">
                        {pkgTax}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-[8px] border-t border-white/20">
                      <span className="text-[clamp(12px,1vw,14px)] font-normal text-[#fff]">
                        الإجمالي
                      </span>
                      <span className="text-[clamp(14px,1vw,16px)] font-semibold text-[#fff]">
                        {pkgTotal}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="features-card w-full max-w-[728px] bg-white rounded-[16px] border border-[rgba(19,19,19,0.1)] p-[clamp(20px,2.5vw,32px)] flex flex-col gap-[20px]">
              <div className="flex items-center justify-start">
                <h2 className="text-[clamp(18px,1.8vw,20px)] font-normal text-[#101828]">
                  المميزات المفعلة
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
                {features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-start gap-[10px] px-[16px] py-[12px] rounded-[10px] bg-[#F4F5F8]"
                  >
                    <div className="w-[24px] h-[24px] rounded-full flex items-center justify-center">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                          stroke="#243A96"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9 12L11 14L15 10"
                          stroke="#243A96"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-[clamp(13px,1vw,16px)] text-[#131313] text-right">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-[16px] sm:flex-row sm:flex-wrap">
              <AppButton href="/profile" variant="filled" size="md" arrow>
                الذهاب إلى نظامي
              </AppButton>
            </div>
          </div>
        </AppContainer>
      </AppSection>

      <TestimonialRatingModal
        open={ratingModalOpen}
        onClose={() => setRatingModalOpen(false)}
      />
    </div>
  );
}
