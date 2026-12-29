"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import gsap from "gsap";
import { registerSchema, type RegisterInput } from "@/lib/schemas";
import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth";
import * as api from "@/lib/api";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import {
  normalizeRegisterPhone,
  sanitizePersonNameInput,
  sanitizeStoreNameInput,
  slugFromCompanyName,
  tenantUsernameFromNames,
  requestTenantValidateRegister,
  requestTenantRegister,
  requestTenantLogin,
} from "@/services/tenant-owner";
import type {
  ValidateRegisterPayload,
  RegisterTenantPayload,
} from "@/services/tenant-owner/types";

const fieldInputClass =
  "w-full h-[40px] rounded-[8px] px-[12px] text-[13px] text-[#131313] bg-[#F3F3F5] border border-transparent outline-none transition-all duration-200 placeholder:text-[#717182] focus:border-[#243A96] focus:bg-white focus:shadow-[0_0_0_3px_rgba(36,58,150,0.1)] hover:border-[#D1D5DC]";
const fieldErrorClass = "!bg-[#FEF2F2] !border-[#F87171]";

const CHECKLIST_ITEMS = [
  "لا تحتاج الى بطاقة ائتمان",
  "14 يوماً مجانا",
  "يمكن إلغاء الاشتراك فى اى وقت",
];

export default function RegisterView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const authStore = useAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const promoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  const selectedPackageId = searchParams.get("package_id") || "";

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    watch,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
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
    if (mountedRef.current) return;
    mountedRef.current = true;

    if (!selectedPackageId) {
      toast.error("اختر باقة أولاً من صفحة الباقات");
      router.push("/pricing/?page=1&period=year");
      return;
    }

    if (promoRef.current) {
      gsap.fromTo(
        promoRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.2, ease: "expo.out" },
      );
    }
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 1.2, ease: "expo.out" },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const companyNameField = register("companyName");
  const firstNameField = register("firstName");
  const lastNameField = register("lastName");
  const companyNameVal = watch("companyName");
  const firstNameVal = watch("firstName");
  const lastNameVal = watch("lastName");

  const onSubmit = handleSubmit(async (values) => {
    setIsSubmitting(true);
    try {
      const slug = slugFromCompanyName(values.companyName);
      const tenantUsername = tenantUsernameFromNames(values.firstName, values.lastName);
      const phoneForApi = normalizeRegisterPhone(values.phone);
      const packageId = selectedPackageId;
      if (!packageId) {
        toast.error("اختر باقة أولاً من صفحة الباقات");
        router.push("/pricing/?page=1&period=year");
        return;
      }
      const firstNameTrim = values.firstName.trim();
      const lastNameTrim = values.lastName.trim();

      const tenant: ValidateRegisterPayload["tenant"] = {
        address: "",
        company_name: values.companyName,
        description: "",
        email: values.email,
        password: values.password,
        password_confirmation: values.confirmPassword,
        phone: phoneForApi,
        slug,
        username: tenantUsername,
        first_name: firstNameTrim,
        last_name: lastNameTrim,
      };

      const validatePayload: ValidateRegisterPayload = {
        subscription: { package_id: packageId },
        tenant,
      };

      const validated = await requestTenantValidateRegister(api.post, validatePayload);
      if (!validated.success) {
        toast.error(validated.message);
        return;
      }

      const registerPayload: RegisterTenantPayload = {
        package_id: packageId,
        subscription: { package_id: packageId },
        tenant: { ...tenant },
        tenant_owner: {
          username: tenantUsername,
          email: values.email,
          phone: phoneForApi,
          first_name: firstNameTrim,
          last_name: lastNameTrim,
        },
      };

      const registered = await requestTenantRegister(api.post, registerPayload);

      if (!registered.success) {
        toast.error(registered.message);
        return;
      }

      if (!("noSession" in registered)) {
        authStore.applyLoginSuccess(registered.token, registered.user ?? null);
      } else {
        const autoLogin = await requestTenantLogin(api.post, values.email, values.password);
        if (autoLogin.success && autoLogin.token) {
          authStore.applyLoginSuccess(autoLogin.token, autoLogin.user ?? null);
        } else if (!autoLogin.success) {
          toast.error(`${autoLogin.message} — تم إنشاء الحساب؛ سجّل الدخول يدويًا.`);
          router.push("/login");
          return;
        }
      }

      toast.success(
        typeof registered.message === "string"
          ? registered.message
          : "تم إنشاء الحساب بنجاح",
      );
      router.push(authStore.isAuthenticated ? "/" : "/login");
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="register-page" dir="rtl">
      <AppPageHeader
        label="الدخول في الفتره المجانية"
        title="ابدأ مجانًا الآن وانطلق نحو إدارة أعمالك بكفاءة وسهولة دون أي تعقيدات"
        highlights={["مجانًا الآن"]}
        subDescription="استفد من تجربة متكاملة تتيح لك التعرف على جميع مزايا النظام واكتشاف كيفة تبسيط عملياتك اليومية، تحسين دقة أعمالك، وتوفير الوقت والجهد. ابدأ رحلتك اليوم بخطوات واثقة نحو أداء أكثر احترافية ونمو مستدام"
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          <div className="flex flex-col lg:flex-row gap-[clamp(20px,3vw,40px)] items-start">
            <div
              ref={promoRef}
              className="register-promo opacity-0 w-full lg:w-[320px] xl:w-[462px] shrink-0"
            >
              <div
                className="w-full min-h-[302px] p-[clamp(24px,3vw,32px)] xl:p-[clamp(32px,3vw,50px)] px-[clamp(20px,2vw,28px)] flex flex-col items-center justify-center text-white overflow-hidden sticky top-[24px] z-10"
                style={{
                  borderRadius: 20,
                  background: "linear-gradient(180deg, #243A96 0%, #1A2552 100%)",
                  boxShadow: "0 0 34px 0 rgba(0, 0, 0, 0.07)",
                }}
              >
                <div className="relative z-10 w-full flex flex-col items-center gap-[24px]">
                  <div className="flex flex-col items-center gap-[8px]">
                    <h3 className="text-[clamp(16px,1.2vw,20px)] font-bold text-center leading-[1.4] m-0">
                      ابدأ تجربتك المجانية لمدة 30 يوم
                    </h3>
                    <p className="text-[12px] font-medium opacity-90 text-center m-0">
                      انضم إلى آلاف المنشآت التي تثق بحل
                    </p>
                  </div>

                  <div className="flex items-center justify-center flex-wrap gap-x-[24px] gap-y-[12px] w-full">
                    {CHECKLIST_ITEMS.map((text, i) => (
                      <div key={i} className="flex items-center gap-[8px]">
                        <span className="w-[12px] h-[12px] bg-white rounded-full flex items-center justify-center shrink-0">
                          <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
                            <path
                              d="M1 4L4 7L9 1"
                              stroke="#243A96"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="text-[10px] font-medium opacity-90">{text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-start justify-end gap-[16px] w-full mt-[10px]">
                    <div className="h-[45px] shrink-0">
                      <img
                        src="/assets/images/register-left-icon.webp"
                        alt="Zakat"
                        className="h-full object-contain"
                      />
                    </div>
                    <p className="text-[10px] font-medium leading-[2.4] opacity-90 text-right m-0 max-w-[270px]">
                      جميع الباقات تدعم الفاتورة الإلكترونية ومتوافقة مع هيئة
                      الزكاة والضريبة والجمارك
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={formRef}
              className="register-form opacity-0 w-full lg:flex-1 flex flex-col gap-[30px]"
            >
              <div className="bg-white border border-[#E7EAEE] rounded-[16px] p-[clamp(20px,2.5vw,32px)] w-full shadow-[0_4px_20px_0_rgba(0,0,0,0.02)] flex flex-col gap-[30px]">
                <form
                  onSubmit={onSubmit}
                  className="flex flex-col gap-[28px]"
                  noValidate
                >
                  <div className="flex flex-col gap-[20px]">
                    <div className="flex flex-col gap-[8px]">
                      <h2 className="text-[clamp(18px,1.8vw,22px)] font-bold text-[#101828]">
                        معلومات الحساب
                      </h2>
                      <p className="text-[clamp(13px,1.3vw,15px)] text-[#4A5565] font-normal">
                        سجّل معلومات حسابك الآن لتتمتع بتجربة أكثر تنظيمًا وأمانًا
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[8px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          الاسم الأول <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={firstNameField.name}
                          ref={firstNameField.ref}
                          type="text"
                          placeholder="أدخل الاسم"
                          dir="rtl"
                          value={firstNameVal ?? ""}
                          className={`${fieldInputClass} ${errors.firstName ? fieldErrorClass : ""}`}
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
                          <span className="text-[11px] font-medium text-[#EF4444]">
                            {errors.firstName.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[8px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          اسم العائلة <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={lastNameField.name}
                          ref={lastNameField.ref}
                          type="text"
                          placeholder="أدخل الاسم"
                          dir="rtl"
                          value={lastNameVal ?? ""}
                          className={`${fieldInputClass} ${errors.lastName ? fieldErrorClass : ""}`}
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
                          <span className="text-[11px] font-medium text-[#EF4444]">
                            {errors.lastName.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[8px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          البريد الإلكتروني <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="email@example.com"
                          dir="rtl"
                          className={`${fieldInputClass} ${errors.email ? fieldErrorClass : ""}`}
                        />
                        {errors.email && (
                          <span className="text-[11px] font-medium text-[#EF4444]">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[8px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          رقم الجوال <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("phone")}
                          type="tel"
                          placeholder="5XXXXXXXX"
                          dir="ltr"
                          className={`${fieldInputClass} text-right ${errors.phone ? fieldErrorClass : ""}`}
                        />
                        {errors.phone && (
                          <span className="text-[11px] font-medium text-[#EF4444]">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[20px]">
                    <div className="flex flex-col gap-[8px]">
                      <h2 className="text-[clamp(16px,1.6vw,18px)] font-bold text-[#101828]">
                        معلومات المنشأة
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[8px] md:col-span-2">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          اسم المتجر <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={companyNameField.name}
                          ref={companyNameField.ref}
                          type="text"
                          placeholder="اسم المتجر"
                          dir="rtl"
                          autoComplete="organization"
                          value={companyNameVal ?? ""}
                          className={`${fieldInputClass} ${errors.companyName ? fieldErrorClass : ""}`}
                          onChange={(e) => {
                            setValue(
                              "companyName",
                              sanitizeStoreNameInput(e.target.value),
                              { shouldValidate: true, shouldDirty: true },
                            );
                          }}
                          onBlur={() => {
                            void trigger("companyName");
                          }}
                        />
                        {errors.companyName && (
                          <span className="text-[11px] font-medium text-[#EF4444]">
                            {errors.companyName.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[8px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          كلمة المرور <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("password")}
                          type="password"
                          placeholder="أدخل كلمة المرور"
                          dir="rtl"
                          className={`${fieldInputClass} ${errors.password ? fieldErrorClass : ""}`}
                        />
                        {errors.password && (
                          <span className="text-[11px] font-medium text-[#EF4444]">
                            {errors.password.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[8px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          تأكيد كلمة المرور <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("confirmPassword")}
                          type="password"
                          placeholder="أدخل كلمة المرور"
                          dir="rtl"
                          className={`${fieldInputClass} ${errors.confirmPassword ? fieldErrorClass : ""}`}
                        />
                        {errors.confirmPassword && (
                          <span className="text-[11px] font-medium text-[#EF4444]">
                            {errors.confirmPassword.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-[48px] mt-[10px] bg-[#243A96] text-white rounded-[8px] font-medium text-[clamp(14px,1.25vw,14px)] flex items-center justify-center gap-[8px] transition-all duration-300 hover:bg-[#1a2d7a] active:scale-[0.99] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <svg
                        className="animate-spin w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="white"
                          strokeOpacity="0.25"
                          strokeWidth="3"
                        />
                        <path
                          d="M12 2a10 10 0 0 1 10 10"
                          stroke="white"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <span>ابدا معنا الان مجانا</span>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </AppContainer>
      </AppSection>
    </div>
  );
}
