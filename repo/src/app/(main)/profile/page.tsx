"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Icon } from "@iconify/react";
import { useAuthStore } from "@/stores/auth";
import * as api from "@/lib/api";
import { env } from "@/lib/env";
import { resolveStorageUrl } from "@/lib/shared/media";
import {
  formatTenantStoreUrl,
  requestTenantProfile,
  requestTenantRecord,
} from "@/services/tenant-owner/api";
import type { TenantOwnerProfile, TenantRecord } from "@/services/tenant-owner/types";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import {
  ProfileInfoRow,
  ProfileStoreLinkRow,
} from "@/components/pages/profile/ProfileDetailRows";
import gsap from "gsap";
import AuthGate from "@/components/providers/AuthGate";
import AppSkeleton from "@/components/global/AppSkeleton";

function displayValue(value: unknown): string {
  if (value == null) return ".......";
  const s = String(value).trim();
  return s ? s : ".......";
}

function parseProfileDate(raw: string): Date | null {
  const s = raw.trim();
  if (!s) return null;
  let d = new Date(s);
  if (!Number.isNaN(d.getTime())) return d;
  d = new Date(s.replace(" ", "T"));
  if (!Number.isNaN(d.getTime())) return d;
  d = new Date(`${s.replace(" ", "T")}Z`);
  if (!Number.isNaN(d.getTime())) return d;
  return null;
}

/** Profile dates: always Gregorian (ميلادي), same numeric format for every field. */
function formatProfileDateGregorian(raw: unknown): string {
  if (raw == null || `${raw}`.trim() === "") return ".......";
  const d = parseProfileDate(`${raw}`);
  if (!d) return ".......";
  try {
    return new Intl.DateTimeFormat("ar-SA", {
      calendar: "gregory",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(d);
  } catch {
    return ".......";
  }
}
function formatPhoneForProfile(raw: unknown): string {
  const s = `${raw ?? ""}`.trim();
  if (!s) return ".......";
  const digits = s.replace(/\D/g, "");
  if (digits.startsWith("966") && digits.length >= 12) {
    const rest = digits.slice(3);
    const p1 = rest.slice(0, 2);
    const p2 = rest.slice(2, 5);
    const p3 = rest.slice(5, 9);
    return `+966 ${p1} ${p2} ${p3}`.trim();
  }
  return s;
}

export default function ProfilePage() {
  const locale = useLocale();
  const isRtl = locale === "ar" || locale.startsWith("ar-");
  const sectionHeaderAlign = isRtl ? "justify-start" : "justify-start";
  const footerAlign = isRtl ? "justify-end" : "justify-start";
  const memberSinceAlign = isRtl ? "text-right" : "text-left";
  const memberSinceHeaderAlign = isRtl ? "justify-start" : "justify-start";

  const authUser = useAuthStore((s) => s.user);
  const [profile, setProfile] = useState<TenantOwnerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [tenant, setTenant] = useState<TenantRecord | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    Promise.all([requestTenantProfile(api.get), requestTenantRecord(api.get)])
      .then(([p, t]) => {
        if (cancelled) return;
        if (p) {
          setProfile(p);
          useAuthStore.getState().applyProfile(p);
        }
        if (t) setTenant(t);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loading || !contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" },
    );
  }, [loading]);

  const displayFullName = useMemo(() => {
    const fn = `${profile?.first_name ?? authUser?.first_name ?? ""}`.trim();
    const ln = `${profile?.last_name ?? authUser?.last_name ?? ""}`.trim();
    const combo = `${fn} ${ln}`.trim();
    const username = `${profile?.username ?? authUser?.username ?? ""}`.trim();
    return displayValue(combo || authUser?.name || username);
  }, [profile, authUser]);


  const displayCompanyName = displayValue(
    profile?.company_name || authUser?.company_name,
  );

  const displayUsernameOnly = displayValue(
    profile?.username || authUser?.username,
  );

  const displayPhone = formatPhoneForProfile(
    profile?.phone || authUser?.phone,
  );

  const displayEmail = displayValue(profile?.email || authUser?.email);

  const subscriptionStatus = Number(
    profile?.subscription_status ?? authUser?.subscription_status,
  );
  const isSubscribed = Number.isFinite(subscriptionStatus) && subscriptionStatus === 1;

  const displaySubscription = (() => {
    const rawTitle =
      profile?.subscription_package_title ?? authUser?.subscription_package_title;
    const t = `${rawTitle ?? ""}`.trim();
    return t || ".......";
  })();

  const displayExpiry = formatProfileDateGregorian(
    profile?.subscription_package_created_at ??
      authUser?.subscription_package_created_at,
  );

  const displayMemberSince = formatProfileDateGregorian(
    profile?.created_at ?? authUser?.created_at,
  );

  const storeUrl = formatTenantStoreUrl(tenant?.pos_link);

  const resolvedAvatarUrl = (() => {
    const raw = profile?.avatar ?? (authUser?.avatar as string | undefined);
    const s = `${raw ?? ""}`.trim();
    if (!s) return "";
    return resolveStorageUrl(env.baseUrl, s);
  })();

  const initial = (() => {
    const fn = `${profile?.first_name ?? ""}`.trim();
    if (fn.length) return fn.charAt(0);
    const combo = displayFullName;
    if (!combo || combo === ".......") return "?";
    return combo.charAt(0);
  })();

  const isSubscriptionUnpaid = Number.isFinite(subscriptionStatus) && subscriptionStatus === 0;

  const cardShell =
    "rounded-[20px] border border-[#E8EBF0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06),0_8px_24px_rgba(15,23,42,0.04)]";

  return (
    <AuthGate>
    <div className="profile-page" dir={isRtl ? "rtl" : "ltr"}>
      <AppPageHeader
        label="عرض الملف الشخصي"
        title="استعرض ملفك الشخصي وتحكّم في بياناتك بكل سهولة"
        highlights={["بياناتك"]}
        subDescription="يمنحك عرض الملف الشخصي نظرة شاملة على معلومات حسابك وإعداداتك، مما يساعدك على تحديث بياناتك وإدارتها بسرعة لضمان تجربة استخدام أكثر سلاسة وأمانًا داخل نظام حل المحاسبي"
        breadcrumb={[
          { label: "الرئيسية", to: "/" },
          { label: "عرض الملف الشخصي" },
        ]}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {isSubscriptionUnpaid && (
            <div
              className="mb-[24px] flex flex-row-reverse items-start gap-[12px] rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] px-[16px] py-[14px] text-[14px] leading-relaxed text-[#7F1D1D]"
              role="alert"
            >
              <Icon icon="mdi:alert-circle-outline" className="mt-[2px] size-[22px] shrink-0 text-[#DC2626]" aria-hidden />
              <p className="min-w-0 flex-1">
                لم يتم الدفع، يرجى الدخول
                <Link
                  href="/pricing/?page=1&period=year"
                  className="mx-[4px] font-medium text-[#243A96] underline underline-offset-2 hover:text-[#1a2d7a]"
                >
                  لصفحة الدفع
                </Link>
                وتسديد الباقة المختارة.
              </p>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <AppSkeleton type="rect" height="320px" radius="20px" />
              <AppSkeleton type="rect" height="420px" radius="20px" />
            </div>
          ) : (
          <div ref={contentRef} className="profile-content opacity-0 translate-y-2">
            <div
              className={`grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(280px,380px)_minmax(0,1fr)] ${
                isSubscriptionUnpaid ? "pointer-events-none select-none opacity-[0.58]" : ""
              }`}
              {...(isSubscriptionUnpaid ? { inert: true as unknown as boolean } : {})}
            >
              <aside className={`flex flex-col gap-[24px] ${cardShell} p-[28px]`}>
                <div className="flex flex-col items-center gap-[16px]">
                  <div className="relative shrink-0">
                    <div
                      className="flex h-[112px] w-[112px] items-center justify-center overflow-hidden rounded-full shadow-inner"
                      style={{
                        background: "linear-gradient(145deg, #1e3a8a 0%, #0f172a 100%)",
                      }}
                    >
                      {resolvedAvatarUrl ? (
                        <img
                          src={resolvedAvatarUrl}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-[40px] font-medium text-white">{initial}</span>
                      )}
                    </div>
                    <span
                      className="absolute -right-[4px] -top-[4px] flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#243A96] ring-[3px] ring-white"
                      aria-hidden
                    >
                      <Icon icon="mdi:check-bold" className="size-[16px] text-white" />
                    </span>
                  </div>
                  <div className="flex w-full flex-col items-center gap-[8px] text-center">
                    <h2 className="text-[17px] font-semibold leading-tight text-[#334155]">
                      {displayFullName}
                    </h2>
                    <p className="text-[13px] font-normal leading-relaxed text-[#94A3B8]">
                      {displayUsernameOnly}
                    </p>
                    <div
                      className={`mt-[4px] inline-flex items-center gap-[7px] rounded-full px-[14px] py-[5px] ${
                        isSubscribed
                          ? "bg-[#dfe8fb] text-[#1e57fb]"
                          : "bg-[#f1f5f9] text-[#1e57fb]"
                      }`}
                    >
                      <Icon
                        icon="mdi:check-decagram"
                        className={`size-[17px] shrink-0 ${isSubscribed ? "text-[#1e57fb]" : "opacity-90"}`}
                        aria-hidden
                      />
                      <span className={`text-[12px] font-medium ${isSubscribed ? "text-[#1e57fb]" : ""}`}>
                        {isSubscribed ? "مشترك" : "غير مشترك"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[12px]">
                  <div className="flex flex-col items-center justify-center gap-[10px] rounded-[14px] bg-[#EFF6FF] px-[12px] py-[16px] text-center">
                    <Icon icon="mdi:crown-outline" className="size-[26px] text-[#2563EB]" aria-hidden />
                    <p className="line-clamp-2 w-full text-[14px] font-medium leading-snug text-[#334155]">
                      {displaySubscription}
                    </p>
                    <span className="text-[11px] font-normal text-[#94A3B8]">اسم الباقة الحالية</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-[10px] rounded-[14px] bg-[#ECFDF5] px-[12px] py-[16px] text-center">
                    <Icon icon="mdi:calendar-month-outline" className="size-[26px] text-[#059669]" aria-hidden />
                    <p className=" text-[14px] font-medium leading-snug text-[#334155]">{displayExpiry}</p>
                    <span className="text-[11px] font-normal text-[#94A3B8]">تاريخ الإنتهاء</span>
                  </div>
                </div>

                <div className="border-t border-[#E8EBF0] pt-[20px]">
                  <div className={`mb-[8px] flex items-center gap-[8px] text-[#94A3B8] ${memberSinceHeaderAlign}`}>
                    <span className="text-[13px] font-normal">عضو منذ</span>
                    <Icon icon="mdi:calendar-month-outline" className="size-[19px] shrink-0" aria-hidden />
                  </div>
                  <p className={`text-[15px] font-normal leading-relaxed text-[#475569] ${memberSinceAlign}`}>
                    {displayMemberSince}
                  </p>
                </div>
              </aside>

              <div className={`flex min-w-0 flex-col ${cardShell}`}>
                <div className="flex flex-col px-[28px] pb-[24px] pt-[28px]">
                  <div className={`mb-[10px] flex items-center gap-[10px] ${sectionHeaderAlign}`}>
                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center">
                      <Icon icon="mdi:account-outline" className="size-[28px] text-[#243b96da]" aria-hidden />
                    </span>
                    <h3 className="text-[16px] font-semibold text-[#334155]">معلومات المستخدم</h3>
                  </div>

                  <ProfileInfoRow
                    label="الاسم كامل"
                    value={displayFullName}
                    icon="mdi:account-outline"
                    isRtl={isRtl}
                  />
                  <ProfileInfoRow
                    label="رقم الجوال"
                    value={displayPhone}
                    valueDir="ltr"
                    icon="mdi:phone-outline"
                    isRtl={isRtl}
                  />
                  <ProfileInfoRow
                    label="البريد الإلكتروني"
                    value={displayEmail}
                    valueDir="ltr"
                    icon="mdi:email-outline"
                    isRtl={isRtl}
                  />

                  <div className={`mt-[18px] flex items-center gap-[10px] ${sectionHeaderAlign}`}>
                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11.6667 14H16.3334" stroke="#243A96" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.6667 9.33301H16.3334" stroke="#243A96" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M16.3334 24.5003V21.0003C16.3334 20.3815 16.0876 19.788 15.65 19.3504C15.2124 18.9128 14.6189 18.667 14.0001 18.667C13.3812 18.667 12.7878 18.9128 12.3502 19.3504C11.9126 19.788 11.6667 20.3815 11.6667 21.0003V24.5003" stroke="#243A96" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6.99992 11.667H4.66659C4.04775 11.667 3.45425 11.9128 3.01667 12.3504C2.57908 12.788 2.33325 13.3815 2.33325 14.0003V22.167C2.33325 22.7858 2.57908 23.3793 3.01667 23.8169C3.45425 24.2545 4.04775 24.5003 4.66659 24.5003H23.3333C23.9521 24.5003 24.5456 24.2545 24.9832 23.8169C25.4208 23.3793 25.6666 22.7858 25.6666 22.167V10.5003C25.6666 9.88149 25.4208 9.28799 24.9832 8.85041C24.5456 8.41282 23.9521 8.16699 23.3333 8.16699H20.9999" stroke="#243A96" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 24.5V5.83333C7 5.21449 7.24583 4.621 7.68342 4.18342C8.121 3.74583 8.71449 3.5 9.33333 3.5H18.6667C19.2855 3.5 19.879 3.74583 20.3166 4.18342C20.7542 4.621 21 5.21449 21 5.83333V24.5" stroke="#243A96" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    </span>
                    <h3 className="text-[16px] font-semibold text-[#334155]">معلومات التسجيل</h3>
                  </div>

                  <ProfileInfoRow
                    label="اسم صفحة المتجر"
                    value={displayCompanyName}
                    icon="mdi:storefront-outline"
                    isRtl={isRtl}
                  />
                  <ProfileInfoRow
                    label="اسم المستخدم"
                    value={displayUsernameOnly}
                    valueDir="ltr"
                    icon="mdi:account-circle-outline"
                    isRtl={isRtl}
                  />

                  <ProfileStoreLinkRow
                    label="رابط المتجر"
                    storeUrl={storeUrl}
                    isRtl={isRtl}
                  />
                </div>

                <div className={`flex border-t border-[#E8EBF0] px-[28px] py-[20px] ${footerAlign}`}>
                  <Link
                    href="/edit-profile"
                    className="inline-flex h-[48px] flex-row items-center justify-center gap-[8px] rounded-[11px] bg-[#243A96] px-[20px] text-[14px] font-medium text-white shadow-sm transition-colors hover:bg-[#1a2d7a]"
                  >
                    <Icon icon="mdi:square-edit-outline" className="size-[20px] text-white opacity-95" aria-hidden />
                    <span>تعديل الملف الشخصي</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          )}
        </AppContainer>
      </AppSection>
    </div>
    </AuthGate>
  );
}
