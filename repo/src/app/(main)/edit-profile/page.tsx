"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { editProfileSchema, type EditProfileInput } from "@/lib/schemas";
import { useAuthStore } from "@/stores/auth";
import * as api from "@/lib/api";
import { env } from "@/lib/env";
import { resolveStorageUrl } from "@/lib/shared/media";
import {
  requestTenantProfile,
  requestTenantProfileMultipartPost,
  buildTenantProfilePatchFormData,
} from "@/services/tenant-owner/api";
import {
  normalizeRegisterPhone,
  normalizeTenantUsernameInput,
  sanitizePersonNameInput,
} from "@/services/tenant-owner/register-fields";
import type { TenantOwnerProfile } from "@/services/tenant-owner/types";
import toast from "react-hot-toast";
import gsap from "gsap";
import { Link, useRouter } from "@/i18n/navigation";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AuthGate from "@/components/providers/AuthGate";
import AppSkeleton from "@/components/global/AppSkeleton";

function displayValue(value: unknown): string {
  if (value == null) return ".......";
  const s = String(value).trim();
  return s || ".......";
}

function formatMemberDate(raw: unknown): string {
  if (raw == null || `${raw}`.trim() === "") return ".......";
  const s = `${raw}`.trim();
  const d = new Date(s.includes("T") ? s : s.replace(" ", "T"));
  if (Number.isNaN(d.getTime())) return ".......";
  try {
    return new Intl.DateTimeFormat("ar-SA", { dateStyle: "medium" }).format(d);
  } catch {
    return ".......";
  }
}

function formatSubscriptionExpiryShort(raw: unknown): string {
  if (raw == null || `${raw}`.trim() === "") return ".......";
  const s = `${raw}`.trim();
  const d = new Date(s.includes("T") ? s : s.replace(" ", "T"));
  if (Number.isNaN(d.getTime())) return ".......";
  try {
    return new Intl.DateTimeFormat("ar-SA", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(d);
  } catch {
    return ".......";
  }
}

function formatPhoneForDisplay(raw: string | undefined | null): string {
  const s = `${raw ?? ""}`.trim();
  if (!s) return "";
  let digits = s.replace(/\D/g, "");
  if (digits.startsWith("00966")) digits = digits.slice(5);
  else if (digits.startsWith("966")) digits = digits.slice(3);
  if (digits.startsWith("5")) digits = `0${digits}`;
  if (!digits.startsWith("0")) digits = `0${digits}`;
  return digits;
}

const inputBase =
  "w-full h-[40px] rounded-[10px] border px-[12px] text-[13px] bg-transparent outline-none transition-colors text-[#131313] text-right";
const inputError = "border-red-400 bg-red-50/50";
const inputNormal =
  "border-[#D1D5DC] focus:border-[#243A96] hover:border-[#D0D9F5]";

export default function EditProfilePage() {
  const router = useRouter();
  const authUser = useAuthStore((s) => s.user);
  const [profile, setProfile] = useState<TenantOwnerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [pendingAvatarFile, setPendingAvatarFile] = useState<File | null>(null);
  const [pendingAvatarPreview, setPendingAvatarPreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EditProfileInput>({
    resolver: zodResolver(editProfileSchema),
    mode: "onChange",
    defaultValues: {
      username: "",
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      companyName: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    let cancelled = false;

    requestTenantProfile(api.get)
      .then((p) => {
        if (cancelled) return;
        if (!p) return;

        setProfile(p);
        useAuthStore.getState().applyProfile(p);

        const fn = `${p.first_name ?? ""}`.trim();
        const ln = `${p.last_name ?? ""}`.trim();

        reset({
          username: `${p.username ?? ""}`.trim(),
          firstName: fn,
          lastName: ln,
          phone: formatPhoneForDisplay(p.phone),
          email: p.email ?? "",
          companyName: p.company_name ?? "",
          password: "",
          confirmPassword: "",
        });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reset]);

  useLayoutEffect(() => {
    if (loading || !contentRef.current) return;
    const el = contentRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      );
    });
    const fallback = window.setTimeout(() => {
      gsap.set(el, { clearProps: "opacity,y", opacity: 1, y: 0 });
    }, 1200);
    return () => {
      window.clearTimeout(fallback);
      ctx.revert();
    };
  }, [loading]);

  useEffect(() => {
    return () => {
      if (pendingAvatarPreview) URL.revokeObjectURL(pendingAvatarPreview);
    };
  }, [pendingAvatarPreview]);

  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("يرجى اختيار ملف صورة");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("حجم الصورة يجب ألا يتجاوز 5 ميجابايت");
      return;
    }
    if (pendingAvatarPreview) URL.revokeObjectURL(pendingAvatarPreview);
    setPendingAvatarFile(file);
    setPendingAvatarPreview(URL.createObjectURL(file));
  };

  const clearPendingAvatar = () => {
    if (pendingAvatarPreview) URL.revokeObjectURL(pendingAvatarPreview);
    setPendingAvatarFile(null);
    setPendingAvatarPreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = handleSubmit(async (values) => {
    try {
      const username = normalizeTenantUsernameInput(values.username);
      if (!username) {
        toast.error("اسم المستخدم مطلوب");
        return;
      }
      const phone = normalizeRegisterPhone(values.phone);
      const fd = buildTenantProfilePatchFormData(
        {
          username,
          email: values.email,
          phone,
          first_name: values.firstName,
          last_name: values.lastName,
          company_name: values.companyName,
          ...(values.password
            ? {
                password: values.password,
                password_confirmation: values.confirmPassword || values.password,
              }
            : {}),
        },
        pendingAvatarFile,
      );

      const result = await requestTenantProfileMultipartPost(api.post, fd);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      clearPendingAvatar();

      const refreshed = await requestTenantProfile(api.get);
      if (refreshed) {
        setProfile(refreshed);
        useAuthStore.getState().applyProfile(refreshed);
      }

      router.push("/profile");
    } catch {
      toast.error("حدث خطأ غير متوقع");
    }
  });

  const usernameIsLocked = useMemo(() => {
    const saved = `${profile?.username ?? ""}`.trim();
    return saved.length > 0;
  }, [profile?.username]);

  const firstNameField = register("firstName");
  const lastNameField = register("lastName");
  const firstNameVal = watch("firstName");
  const lastNameVal = watch("lastName");

  const displayUsername = (() => {
    const fn = `${profile?.first_name ?? ""}`.trim();
    const ln = `${profile?.last_name ?? ""}`.trim();
    const combo = `${fn} ${ln}`.trim();
    const fb =
      `${profile?.username ?? authUser?.username ?? authUser?.name ?? ""}`.trim();
    return displayValue(combo || fb);
  })();

  const displayCompanyName = displayValue(
    profile?.company_name || authUser?.company_name,
  );

  const displayStatus = (() => {
    if (!profile?.status) return ".......";
    return profile.status === "active" ? "فعال" : "غير فعال";
  })();

  const displaySubscription = (() => {
    const rawTitle =
      profile?.subscription_package_title ??
      authUser?.subscription_package_title;
    const t = `${rawTitle ?? ""}`.trim();
    if (t) return t;
    const sub = Number(
      profile?.subscription_status ?? authUser?.subscription_status,
    );
    if (!Number.isFinite(sub)) return ".......";
    if (sub === 1) return "باقة الانطلاق";
    return ".......";
  })();

  const displayExpiry = formatSubscriptionExpiryShort(
    profile?.subscription_package_created_at ??
      authUser?.subscription_package_created_at,
  );

  const displayMemberSince = formatMemberDate(
    profile?.created_at ?? authUser?.created_at,
  );


  const resolvedAvatarUrl = (() => {
    const raw =
      profile?.avatar ?? (authUser?.avatar as string | undefined);
    const s = `${raw ?? ""}`.trim();
    if (!s) return "";
    return resolveStorageUrl(env.baseUrl, s);
  })();

  const avatarSrc = pendingAvatarPreview || resolvedAvatarUrl;

  const initial = (() => {
    const fn = `${profile?.first_name ?? ""}`.trim();
    if (fn.length) return fn.charAt(0);
    if (!displayUsername || displayUsername === ".......") return "?";
    return displayUsername.charAt(0);
  })();

  const statusBadgeClass =
    profile?.status === "active" ? "bg-[#DBEAFE]" : "bg-[#FEE2E2]";
  const statusTextClass =
    profile?.status === "active" ? "text-[#1447E6]" : "text-[#B42318]";

  const isSubscriptionUnpaid = (() => {
    const n = Number(
      profile?.subscription_status ?? authUser?.subscription_status,
    );
    return Number.isFinite(n) && n === 0;
  })();

  return (
    <AuthGate>
    <div className="edit-profile-page" dir="rtl">
      <AppPageHeader
        label="تعديل الملف الشخصي"
        title="استعرض ملفك الشخصي وتحكّم في بياناتك بكل سهولة"
        highlights={["بياناتك"]}
        subDescription="يمنحك عرض الملف الشخصي نظرة شاملة على معلومات حسابك وإعداداتك، مما يساعدك على تحديث بياناتك وإدارتها بسرعة لضمان تجربة استخدام أكثر سلاسة وأمانًا داخل نظام حل المحاسبي"
        breadcrumb={[
          { label: "الرئيسية", to: "/" },
          { label: "عرض الملف الشخصي", to: "/profile" },
          { label: "تعديل الملف الشخصي" },
        ]}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {isSubscriptionUnpaid && (
            <div
              className="mb-[24px] flex flex-row-reverse items-start gap-[12px] rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] px-[16px] py-[14px] text-[14px] leading-relaxed text-[#7F1D1D]"
              role="alert"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="mt-[2px] h-[22px] w-[22px] shrink-0 text-[#DC2626]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                  clipRule="evenodd"
                />
              </svg>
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
            <AppSkeleton type="rect" height="520px" radius="20px" />
          ) : (
          <form onSubmit={onSubmit} noValidate>
            <div
              ref={contentRef}
              className="edit-content translate-y-2"
            >
              <div
                className={`flex flex-col lg:flex-row-reverse gap-[24px] items-start ${
                  isSubscriptionUnpaid
                    ? "pointer-events-none select-none opacity-[0.58]"
                    : ""
                }`}
                {...(isSubscriptionUnpaid
                  ? { inert: true as unknown as boolean }
                  : {})}
              >
                <div className="flex flex-col gap-[24px] flex-1 min-w-0 w-full">
                  <div className="bg-white border border-[rgba(19,19,19,0.1)] rounded-[16px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.1)] p-[24px] flex flex-col gap-[24px]">
                    <div className="flex flex-col gap-[8px]">
                      <h2 className="text-[18px] font-semibold text-[#101828]">
                        معلومات الحساب
                      </h2>
                      <p className="text-[13px] text-[#4A5565]">
                        عدل معلومات حسابك الآن لتتمتع بتجربة أكثر تنظيفًا
                        وأمانًا
                      </p>
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className="text-[12px] text-[#4A5565]">
                        اسم المستخدم <span className="text-red-500">*</span>
                      </label>
                      <input
                        {...register("username")}
                        type="text"
                        placeholder="اسم المستخدم"
                        dir="ltr"
                        autoComplete="username"
                        readOnly={usernameIsLocked}
                        aria-readonly={usernameIsLocked}
                        className={`${inputBase} text-left ${errors.username ? inputError : inputNormal} ${
                          usernameIsLocked
                            ? "read-only:bg-[#fff] read-only:cursor-default"
                            : ""
                        }`}
                      />
                      {errors.username && (
                        <span className="text-[11px] text-red-500">
                          {errors.username.message}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] text-[#4A5565]">
                          الاسم الأول <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={firstNameField.name}
                          ref={firstNameField.ref}
                          type="text"
                          placeholder="ادخل الاسم"
                          value={firstNameVal ?? ""}
                          className={`${inputBase} ${errors.firstName ? inputError : inputNormal}`}
                          onChange={(e) => {
                            setValue(
                              "firstName",
                              sanitizePersonNameInput(e.target.value),
                              { shouldValidate: true, shouldDirty: true },
                            );
                          }}
                          onBlur={firstNameField.onBlur}
                        />
                        {errors.firstName && (
                          <span className="text-[11px] text-red-500">
                            {errors.firstName.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] text-[#4A5565]">
                          اسم العائلة <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={lastNameField.name}
                          ref={lastNameField.ref}
                          type="text"
                          placeholder="ادخل الاسم"
                          value={lastNameVal ?? ""}
                          className={`${inputBase} ${errors.lastName ? inputError : inputNormal}`}
                          onChange={(e) => {
                            setValue(
                              "lastName",
                              sanitizePersonNameInput(e.target.value),
                              { shouldValidate: true, shouldDirty: true },
                            );
                          }}
                          onBlur={lastNameField.onBlur}
                        />
                        {errors.lastName && (
                          <span className="text-[11px] text-red-500">
                            {errors.lastName.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] text-[#4A5565]">
                          رقم الجوال <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("phone")}
                          type="tel"
                          placeholder="05XXXXXXXX"
                          dir="ltr"
                          className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                        />
                        {errors.phone && (
                          <span className="text-[11px] text-red-500">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] text-[#4A5565]">
                          البريد الإلكتروني{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="email@example.com"
                          dir="ltr"
                          className={`${inputBase} text-left ${errors.email ? inputError : inputNormal}`}
                        />
                        {errors.email && (
                          <span className="text-[11px] text-red-500">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-[8px] pt-[8px]">
                      <h2 className="text-[18px] font-semibold text-[#101828]">
                        معلومات المنشأة
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[6px] md:col-span-2">
                        <label className="text-[12px] text-[#4A5565]">
                          اسم المتجر <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("companyName")}
                          type="text"
                          placeholder="اسم المتجر"
                          readOnly
                          aria-readonly="true"
                          className={`${inputBase} ${errors.companyName ? inputError : inputNormal} read-only:cursor-default`}
                        />
                        {errors.companyName && (
                          <span className="text-[11px] text-red-500">
                            {errors.companyName.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-[12px]">
                    <Link
                      href="/profile"
                      className="h-[44px] px-[20px] border border-[#D1D5DC] text-[#4A5565] rounded-[10px] text-[12px] font-normal flex items-center gap-[8px] hover:border-[#243A96] hover:text-[#243A96] transition-all duration-200"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <line
                          x1="18"
                          y1="6"
                          x2="6"
                          y2="18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <line
                          x1="6"
                          y1="6"
                          x2="18"
                          y2="18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      الغاء
                    </Link>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-[44px] px-[20px] bg-[#243A96] text-white rounded-[10px] text-[12px] font-normal flex items-center gap-[8px] hover:bg-[#1a2d7a] active:scale-[0.99] disabled:opacity-60 transition-all duration-200"
                    >
                      {isSubmitting ? (
                        <svg
                          className="animate-spin w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeOpacity="0.25"
                            strokeWidth="3"
                          />
                          <path
                            d="M12 2a10 10 0 0 1 10 10"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <polyline
                              points="17 21 17 13 7 13 7 21"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <polyline
                              points="7 3 7 8 15 8"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          حفظ التغيرات
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-[rgba(19,19,19,0.1)] rounded-[16px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.1)] pt-[24px] px-[24px] w-full lg:w-[370px] shrink-0 flex flex-col gap-[24px]">
                  <div className="flex flex-col gap-[16px]">
                    <div className="flex flex-col items-center gap-[12px]">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={handleAvatarClick}
                          className="w-[100px] h-[100px] rounded-full flex items-center justify-center overflow-hidden cursor-pointer group"
                          style={{
                            background:
                              "linear-gradient(135deg, #243A96 0%, #0E1842 100%)",
                          }}
                        >
                          {avatarSrc ? (
                            <img
                              src={avatarSrc}
                              alt=""
                              className="h-full w-full object-cover group-hover:opacity-80 transition-opacity"
                            />
                          ) : (
                            <span className="text-[32px] text-white font-normal">
                              {initial}
                            </span>
                          )}
                          <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-white"
                            >
                              <path
                                d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle
                                cx="12"
                                cy="13"
                                r="4"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                            </svg>
                          </div>
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleAvatarChange}
                        />
                        {pendingAvatarFile && (
                          <button
                            type="button"
                            onClick={clearPendingAvatar}
                            className="absolute -top-[2px] -left-[2px] w-[22px] h-[22px] bg-red-500 rounded-full flex items-center justify-center border-2 border-white hover:bg-red-600 transition-colors"
                          >
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <line
                                x1="18"
                                y1="6"
                                x2="6"
                                y2="18"
                                stroke="white"
                                strokeWidth="3"
                                strokeLinecap="round"
                              />
                              <line
                                x1="6"
                                y1="6"
                                x2="18"
                                y2="18"
                                stroke="white"
                                strokeWidth="3"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                        )}
                        {!pendingAvatarFile && (
                          <div className="absolute top-[2px] right-[-2px] w-[28px] h-[28px] bg-[#243A96] rounded-full flex items-center justify-center border-2 border-white">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                            >
                              <path
                                d="M10.0001 18.3337C14.6025 18.3337 18.3334 14.6027 18.3334 10.0003C18.3334 5.39795 14.6025 1.66699 10.0001 1.66699C5.39771 1.66699 1.66675 5.39795 1.66675 10.0003C1.66675 14.6027 5.39771 18.3337 10.0001 18.3337Z"
                                stroke="white"
                                strokeWidth="1.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M7.5 9.99967L9.16667 11.6663L12.5 8.33301"
                                stroke="white"
                                strokeWidth="1.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col items-center gap-[8px]">
                        <span className="text-[16px] text-[#101828] font-normal">
                          {displayUsername}
                        </span>
                        <span className="text-[12px] text-[#4A5565]">
                          {displayCompanyName}
                        </span>
                        <div
                          className={`${statusBadgeClass} px-[12px] py-[4px] rounded-full flex items-center gap-[6px]`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
                              stroke="#1447E6"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <polyline
                              points="22 4 12 14.01 9 11.01"
                              stroke="#1447E6"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span
                            className={`text-[10px] ${statusTextClass} font-normal`}
                          >
                            {displayStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-[12px]">
                      <span className="text-[12px] text-[#101828] font-normal">
                        تفاصيل الاشتراك
                      </span>
                      <div className="grid grid-cols-2 gap-[12px]">
                        <div className="bg-[#EFF6FF] rounded-[10px] pt-[12px] px-[12px] pb-[8px] flex flex-col gap-[4px] items-center">
                          <span className="text-[16px] text-[#155DFC] font-normal">
                            {displaySubscription}
                          </span>
                          <span className="text-[10px] text-[#4A5565]">
                            الباقة الحالية
                          </span>
                        </div>
                        <div className="bg-[#F0FDF4] rounded-[10px] pt-[12px] px-[12px] pb-[8px] flex flex-col gap-[4px] items-center">
                          <span className="text-[16px] text-[#00A63E] font-normal">
                            {displayExpiry}
                          </span>
                          <span className="text-[10px] text-[#4A5565]">
                            تاريخ الانتهاء
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-[#E5E7EB] py-[24px] flex flex-col gap-[4px] items-start">
                    <div className="flex items-center gap-[8px]">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="3"
                          y="4"
                          width="18"
                          height="18"
                          rx="2"
                          ry="2"
                          stroke="#4A5565"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="16"
                          y1="2"
                          x2="16"
                          y2="6"
                          stroke="#4A5565"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <line
                          x1="8"
                          y1="2"
                          x2="8"
                          y2="6"
                          stroke="#4A5565"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <line
                          x1="3"
                          y1="10"
                          x2="21"
                          y2="10"
                          stroke="#4A5565"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[12px] text-[#4A5565]">
                        عضو منذ
                      </span>
                    </div>
                    <span className="text-[14px] text-[#101828]">
                      {displayMemberSince}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </form>
          )}
        </AppContainer>
      </AppSection>
    </div>
    </AuthGate>
  );
}
