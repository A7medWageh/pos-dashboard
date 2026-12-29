"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import gsap from "gsap";
import { useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import {
  subscribeGuestSchema,
  subscribeGuestPaySchema,
  subscribeAuthSchema,
  type SubscribeGuestInput,
  type SubscribeGuestPayInput,
  type SubscribeAuthInput,
} from "@/lib/schemas";
import {
  expiryToMonthInputValue,
  formatExpiryDigitsWhileTyping,
  minCardExpiryMonthValue,
  monthInputToExpiryFormValue,
  parseCardExpiry,
  sanitizeCardHolderInput,
  sanitizeCvvInput,
} from "@/lib/card-payment";
import { firstMoyasarFormFieldError, localizeMoyasarFieldMessage } from "@/lib/moyasar-errors";
import { sanitizeLocalPhoneInput } from "@/lib/phone-input";
import { packageTitle, requestPackageShow } from "@/services/packages";
import type { PackageItem } from "@/services/packages";
import { requestApplyCoupon, requestCancelCoupon } from "@/services/coupon";
import type { ApplyCouponBody } from "@/services/coupon";
import {
  normalizeRegisterPhone,
  normalizeTenantUsernameInput,
  sanitizePersonNameInput,
  sanitizeStoreNameInput,
  slugFromCompanyName,
  requestTenantValidateRegister,
  requestTenantRegister,
  requestTenantLogin,
  requestTenantProfile,
} from "@/services/tenant-owner";
import type {
  ValidateRegisterPayload,
  RegisterTenantPayload,
} from "@/services/tenant-owner";
import { requestMoyasarPayment } from "@/services/payment";
import { setPendingPaymentContext } from "@/lib/payment-pending-context";
import { setMoyasarPaymentSnapshot } from "@/lib/moyasar-payment-snapshot";
import {
  buildInvoicePricingFromCoupon,
  buildInvoicePricingFromPackage,
  setPaymentInvoicePricing,
} from "@/lib/payment-invoice-pricing";
import { withSubscriptionReturnQuery } from "@/lib/subscription-callback";
import { formatApiErrorMessage } from "@/lib/shared/errors";
import { env } from "@/lib/env";
import { useAuthStore } from "@/stores/auth";
import * as api from "@/lib/api";

type FormValues = SubscribeGuestInput & SubscribeGuestPayInput & SubscribeAuthInput;

const fieldInput =
  "w-full h-[40px] rounded-[8px] px-[12px] text-[13px] text-[#131313] bg-[#F3F3F5] border border-transparent outline-none transition-[border-color] focus:border-[#243A96] placeholder-[#717182] disabled:opacity-90 disabled:cursor-not-allowed disabled:bg-[#eceef1] disabled:text-[#374151]";
const fieldError = "!bg-[#FEF2F2] !border-[#F87171]";
const cardFieldInput =
  "w-full h-[44px] rounded-[10px] border border-[#E7EAEE] bg-[#FAFAFB] pl-[12px] pr-[40px] text-[13px] text-[#131313] outline-none transition-[border-color,box-shadow] placeholder:text-[#9CA3AF] focus:border-[#243A96] focus:ring-1 focus:ring-[#243A96]/15 disabled:opacity-90";
const cardFieldIconWrap =
  "pointer-events-none absolute right-3 top-1/2 z-[1] -translate-y-1/2 text-[#9CA3AF] [&>svg]:block";

function parseExpiryMmYy(raw: string) {
  return parseCardExpiry(raw);
}

function money(n: number | null | undefined): string {
  return `${Number(n ?? 0).toLocaleString("en-SA", { maximumFractionDigits: 2, minimumFractionDigits: 2 })} ريال`;
}

function formatPhoneInputFromApi(full: unknown): string {
  const s = `${full ?? ""}`.trim();
  if (!s) return "";
  if (s.startsWith("+966")) {
    const rest = s.slice(4).replace(/\D/g, "");
    const ten = rest.startsWith("5") ? `0${rest}` : rest;
    return sanitizeLocalPhoneInput(ten);
  }
  return sanitizeLocalPhoneInput(s);
}

export default function SubscribeView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const applyLoginSuccess = useAuthStore((s) => s.applyLoginSuccess);
  const applyProfile = useAuthStore((s) => s.applyProfile);
  const initAuth = useAuthStore((s) => s.initAuth);
  const authUser = useAuthStore((s) => s.user);

  const selectedPackageId = searchParams.get("package_id") || "";
  const planFromQuery = searchParams.get("plan") || ".......";

  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState("");
  const [couponPricing, setCouponPricing] = useState<ApplyCouponBody | null>(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const mountedRef = useRef(false);
  const expiryMonthPickerRef = useRef<HTMLInputElement>(null);

  const isFreeTrialMode = useMemo(() => {
    if (!selectedPackage) return false;
    const hasTrial =
      selectedPackage.is_free_trial === 1 ||
      selectedPackage.is_free_trial === "1" ||
      selectedPackage.is_free_trial === true;
    return hasTrial && !isAuthenticated;
  }, [selectedPackage, isAuthenticated]);

  const schema = useMemo(() => {
    if (isFreeTrialMode) return subscribeGuestSchema;
    return isAuthenticated ? subscribeAuthSchema : subscribeGuestPaySchema;
  }, [isAuthenticated, isFreeTrialMode]);

  const resolver = useMemo(
    () => zodResolver(schema) as Resolver<FormValues>,
    [schema],
  );

  const {
    register,
    formState: { errors },
    setValue,
    setError,
    clearErrors,
    trigger,
    watch,
    getValues,
  } = useForm<FormValues>({
    resolver,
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
      cardNumber: "",
      cvv: "",
      cardHolder: "",
      expiryDate: "",
    },
  });

  const expiryDateVal = watch("expiryDate");
  const companyNameVal = watch("companyName");
  const firstNameVal = watch("firstName");
  const lastNameVal = watch("lastName");

  const expiryMonthPickerValue = useMemo(
    () => expiryToMonthInputValue(`${expiryDateVal ?? ""}`),
    [expiryDateVal],
  );

  const minCardExpiryMonth = useMemo(() => minCardExpiryMonthValue(), []);
  const maxCardExpiryMonth = "2040-12";

  const selectedPlan = useMemo(() => {
    if (selectedPackage) return packageTitle(selectedPackage, "ar");
    return planFromQuery;
  }, [selectedPackage, planFromQuery]);

  const packagePrice = useMemo(() => {
    if (isFreeTrialMode) return money(0);
    const c = couponPricing;
    if (c) return money(c.price ?? c.price_before_discount);
    return money(selectedPackage?.price);
  }, [couponPricing, selectedPackage, isFreeTrialMode]);

  const packageBeforeTax = useMemo(() => {
    if (isFreeTrialMode) return money(0);
    const c = couponPricing;
    if (c?.price_before_tax != null && !Number.isNaN(Number(c.price_before_tax)))
      return money(c.price_before_tax);
    return money(selectedPackage?.price_before_tax);
  }, [couponPricing, selectedPackage, isFreeTrialMode]);

  const packageTax = useMemo(() => {
    if (isFreeTrialMode) return money(0);
    const c = couponPricing;
    if (c?.tax != null && !Number.isNaN(Number(c.tax))) return money(c.tax);
    return money(selectedPackage?.tax);
  }, [couponPricing, selectedPackage, isFreeTrialMode]);

  const packageDiscount = useMemo(() => {
    if (isFreeTrialMode) return money(0);
    const c = couponPricing;
    if (c?.discount_amount != null && !Number.isNaN(Number(c.discount_amount)))
      return money(c.discount_amount);
    return money(0);
  }, [couponPricing, isFreeTrialMode]);

  const packageTotal = useMemo(() => {
    if (isFreeTrialMode) return money(0);
    const c = couponPricing;
    if (c?.total != null && !Number.isNaN(Number(c.total))) return money(c.total);
    return money(selectedPackage?.total);
  }, [couponPricing, selectedPackage, isFreeTrialMode]);

  const formatCard = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
      setValue("cardNumber", digits.replace(/(.{4})/g, "$1 ").trim(), {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [setValue],
  );

  const cardNumberField = register("cardNumber");
  const phoneField = register("phone");
  const companyNameField = register("companyName");
  const firstNameField = register("firstName");
  const lastNameField = register("lastName");
  const cvvField = register("cvv");
  const cardHolderField = register("cardHolder");

  const openExpiryMonthPicker = useCallback(() => {
    const el = expiryMonthPickerRef.current;
    if (!el) return;
    const withPicker = el as HTMLInputElement & { showPicker?: () => void };
    try {
      if (typeof withPicker.showPicker === "function") {
        withPicker.showPicker();
        return;
      }
    } catch {
      /* بعض المتصفحات ترفض showPicker خارج سياق آمن أو لحقل مخفي */
    }
    el.focus();
  }, []);

  function paymentTotalHalalas(): number {
    const sar = couponPricing?.total ?? selectedPackage?.total ?? 0;
    return Math.round(Number(sar) * 100);
  }

  async function hydrateTenantPrefillWhenLoggedIn() {
    if (typeof window === "undefined" || !useAuthStore.getState().isAuthenticated) return;
    initAuth();
    const cached = useAuthStore.getState().user;
    const fnCached = `${cached?.first_name ?? ""}`.trim();
    const lnCached = `${cached?.last_name ?? ""}`.trim();

    const owner = await requestTenantProfile(api.get);
    if (owner) applyProfile(owner);

    const fnProf = `${owner?.first_name ?? ""}`.trim();
    const lnProf = `${owner?.last_name ?? ""}`.trim();

    const first = fnProf || fnCached;
    const last = lnProf || lnCached;

    setValue("username", `${owner?.username ?? cached?.username ?? ""}`.trim());
    setValue("firstName", first);
    setValue("lastName", last);
    setValue("email", `${owner?.email ?? cached?.email ?? ""}`.trim());
    setValue("phone", formatPhoneInputFromApi(owner?.phone ?? cached?.phone));
    setValue("companyName", sanitizeStoreNameInput(`${owner?.company_name ?? cached?.company_name ?? ""}`));
  }

  const applyPromo = useCallback(async () => {
    const code = promoCode.trim();
    if (!code) {
      toast.error("أدخل كود الخصم");
      return;
    }
    const pkg = selectedPackage;
    const idNum = pkg?.id != null ? Number(pkg.id) : NaN;
    if (!pkg || Number.isNaN(idNum)) {
      toast.error("لم تُحمّل بعد بيانات الباقة أو المعرف غير صالح");
      return;
    }
    setIsApplyingPromo(true);
    try {
      const result = await requestApplyCoupon(api.post, {
        code,
        model_id: idNum,
        model_type: "packages",
      });
      if (!result.ok) {
        setCouponPricing(null);
        setAppliedPromoCode("");
        toast.error(result.message);
        return;
      }
      setCouponPricing(result.body);
      setAppliedPromoCode(code);
      toast.success(result.message);
    } finally {
      setIsApplyingPromo(false);
    }
  }, [promoCode, selectedPackage]);

  const cancelPromo = useCallback(async () => {
    const code = appliedPromoCode.trim();
    if (!code) return;
    const pkg = selectedPackage;
    const idNum = pkg?.id != null ? Number(pkg.id) : NaN;
    if (!pkg || Number.isNaN(idNum)) {
      toast.error("لم تُحمّل بعد بيانات الباقة أو المعرف غير صالح");
      return;
    }
    setIsApplyingPromo(true);
    try {
      const result = await requestCancelCoupon(api.post, {
        code,
        model_id: idNum,
        model_type: "packages",
      });
      if (!result.ok) {
        toast.error(result.message);
      } else {
        toast.success(result.message);
      }
      // Clear coupon discount locally on completion
      setCouponPricing(null);
      setAppliedPromoCode("");
      setPromoCode("");
    } catch {
      // Fallback local clear in case of request errors
      setCouponPricing(null);
      setAppliedPromoCode("");
      setPromoCode("");
      toast.success("تم إلغاء الكوبون");
    } finally {
      setIsApplyingPromo(false);
    }
  }, [appliedPromoCode, selectedPackage]);

  useEffect(() => {
    setCouponPricing(null);
    setAppliedPromoCode("");
  }, [selectedPackageId]);

  useEffect(() => {
    if (!isFreeTrialMode) return;
    clearErrors(["cardNumber", "cvv", "cardHolder", "expiryDate"]);
  }, [isFreeTrialMode, clearErrors]);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    if (!selectedPackageId) {
      toast.error("اختر باقة أولاً قبل الدخول إلى صفحة الاشتراك");
      router.push("/pricing/?page=1&period=year");
      return;
    }

    async function loadPackageById(packageId: string) {
      const row = await requestPackageShow(api.get, packageId);
      setSelectedPackage(row);
      if (!row) {
        toast.error("تعذر تحميل تفاصيل الباقة");
        router.push("/pricing/?page=1&period=year");
      }
    }

    void loadPackageById(selectedPackageId).then(() =>
      hydrateTenantPrefillWhenLoggedIn(),
    );

    gsap.to(".subscribe-form", {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "expo.out",
    });
    gsap.to(".subscribe-summary", {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 0.15,
      ease: "expo.out",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function registerGuest(values: FormValues, packageId: string) {
    const slug = slugFromCompanyName(String(values.companyName ?? ""));
    const userNameApi = normalizeTenantUsernameInput(String(values.username ?? ""));
    if (!userNameApi) {
      toast.error("اسم المستخدم مطلوب");
      return false;
    }
    const phoneForApi = normalizeRegisterPhone(String(values.phone ?? ""));
    const firstNameTrim = String(values.firstName ?? "").trim();
    const lastNameTrim = String(values.lastName ?? "").trim();

    const tenantPayload: ValidateRegisterPayload["tenant"] = {
      address: "",
      company_name: values.companyName ?? "",
      description: "",
      email: String(values.email ?? ""),
      password: String(values.password ?? ""),
      password_confirmation: String(values.confirmPassword ?? ""),
      phone: phoneForApi,
      slug,
      username: userNameApi,
      first_name: firstNameTrim,
      last_name: lastNameTrim,
    };
    const validatePayload: ValidateRegisterPayload = {
      subscription: { package_id: packageId },
      tenant: tenantPayload,
    };
    const registerPayload: RegisterTenantPayload = {
      package_id: packageId,
      subscription: { package_id: packageId },
      tenant: { ...tenantPayload },
      tenant_owner: {
        username: userNameApi,
        email: String(values.email ?? ""),
        phone: phoneForApi,
        first_name: firstNameTrim,
        last_name: lastNameTrim,
      },
    };

    const validatedFirst = await requestTenantValidateRegister(
      api.post,
      validatePayload,
    );
    if (!validatedFirst.success) {
      toast.error(validatedFirst.message);
      return false;
    }

    const regOutcome = await requestTenantRegister(api.post, registerPayload);
    if (!regOutcome.success) {
      toast.error(regOutcome.message);
      return false;
    }

    if ("noSession" in regOutcome) {
      const autoLogin = await requestTenantLogin(
        api.post,
        String(values.email ?? ""),
        String(values.password ?? ""),
      );
      if (autoLogin.success && autoLogin.token) {
        applyLoginSuccess(autoLogin.token, autoLogin.user ?? null);
        void hydrateTenantPrefillWhenLoggedIn();
        toast.success(autoLogin.message || "تم تسجيل الدخول بنجاح");
      } else {
        toast.error(
          "تم إنشاء الحساب. سجّل الدخول أولًا لاستكمال العملية.",
        );
        router.push(
          `/login?redirect=${encodeURIComponent(`/subscribe?package_id=${encodeURIComponent(packageId)}&plan=${encodeURIComponent(String(selectedPlan))}`)}`,
        );
        return false;
      }
    } else {
      applyLoginSuccess(regOutcome.token, regOutcome.user ?? null);
      void hydrateTenantPrefillWhenLoggedIn();
    }
    return true;
  }

  function onInvalidSubmit(formErrors: FieldErrors<FormValues>) {
    const first = Object.values(formErrors).find(
      (entry) => entry && typeof entry.message === "string" && entry.message.trim(),
    );
    if (first?.message) {
      toast.error(String(first.message));
      return;
    }
    toast.error("يرجى مراجعة الحقول المطلوبة");
  }

  async function submitForm(values: FormValues) {
    if (!selectedPackageId) {
      toast.error("لا يمكن إكمال الاشتراك بدون اختيار باقة");
      router.push("/pricing/?page=1&period=year");
      return;
    }

    setIsSubmitting(true);
    try {
      const packageId = selectedPackageId;

      if (isFreeTrialMode) {
        const ok = await registerGuest(values, packageId);
        if (!ok) return;
        toast.success("تم إنشاء حسابك بنجاح — تجربتك المجانية بدأت الآن!");
        const query = new URLSearchParams();
        query.set("package_id", packageId);
        query.set("plan", String(selectedPlan));
        query.set("free_trial", "1");
        router.push(`/payment-success?${query.toString()}`);
        return;
      }

      if (!useAuthStore.getState().isAuthenticated) {
        const ok = await registerGuest(values, packageId);
        if (!ok) return;
      }

      if (!useAuthStore.getState().isAuthenticated) {
        toast.error("يجب تسجيل الدخول أولًا لاستكمال الدفع");
        router.push(
          `/login?redirect=${encodeURIComponent(`/subscribe?package_id=${encodeURIComponent(packageId)}&plan=${encodeURIComponent(String(selectedPlan))}`)}`,
        );
        return;
      }

      const cardDigitsOnly = `${values.cardNumber ?? ""}`.replace(/\D/g, "");
      const exp = parseExpiryMmYy(values.expiryDate ?? "");
      if (!exp) {
        setError("expiryDate", {
          type: "manual",
          message: "تاريخ الانتهاء غير صالح (استخدم MM/YY)",
        });
        return;
      }

      const cvc = `${values.cvv ?? ""}`.trim();
      const holder = `${values.cardHolder ?? ""}`.trim();

      const amount = paymentTotalHalalas();
      if (!Number.isFinite(amount) || amount <= 0) {
        toast.error("مبلغ الدفع غير صالح");
        return;
      }
      if (amount < 100) {
        const sar = (amount / 100).toLocaleString("en-SA", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
        toast.error(
          `لا يمكن الدفع بالبطاقة: الإجمالي ${sar} ريال أقل من الحد الأدنى (1 ريال) لبوابة الدفع.`,
        );
        return;
      }

      const pubKey = env.moyasarPublishableKey;
      const baseCb = env.subscriptionCallbackUrl;

      const appliedCouponCode = couponPricing ? appliedPromoCode : "";
      if (couponPricing) {
        setPaymentInvoicePricing(
          buildInvoicePricingFromCoupon(couponPricing, selectedPackage ?? null),
        );
      } else if (selectedPackage) {
        setPaymentInvoicePricing(buildInvoicePricingFromPackage(selectedPackage));
      }
      setPendingPaymentContext({
        package_id: packageId,
        plan: String(selectedPlan),
        ...(appliedCouponCode ? { coupon_code: appliedCouponCode } : {}),
      });

      const callbackUrl = withSubscriptionReturnQuery(baseCb, {
        package_id: packageId,
        plan: String(selectedPlan),
        ...(appliedCouponCode ? { coupon_code: appliedCouponCode } : {}),
      });

      const payResult = await requestMoyasarPayment({
        amount,
        currency: "SAR",
        description: `${selectedPlan} — باقة ${packageId}`,
        callback_url: callbackUrl,
        publishable_api_key: pubKey,
        source: {
          type: "creditcard",
          name: holder,
          number: cardDigitsOnly,
          month: exp.month,
          year: String(exp.fullYear),
          cvc,
        },
      });

      if (!payResult.ok) {
        const fieldErr = firstMoyasarFormFieldError(payResult.data);
        if (fieldErr) {
          setError(fieldErr.field, {
            type: "server",
            message: localizeMoyasarFieldMessage(fieldErr.field, fieldErr.message),
          });
        }
        toast.error(payResult.message);
        return;
      }

      const payRes = payResult.data;
      setMoyasarPaymentSnapshot({
        ...payRes,
        package_id: String(packageId),
        coupon_code: appliedCouponCode.length ? appliedCouponCode : null,
      });

      const src =
        typeof payRes.source === "object" && payRes.source
          ? (payRes.source as Record<string, unknown>)
          : null;
      const txn =
        typeof src?.transaction_url === "string"
          ? src.transaction_url
          : typeof payRes.transaction_url === "string"
            ? (payRes.transaction_url as string)
            : "";

      if (txn.startsWith("http")) {
        window.location.href = txn;
        return;
      }

      const pid =
        typeof payRes.id !== "undefined"
          ? String(payRes.id as string | number)
          : "";
      if (!pid) {
        toast.error("تعذر إنشاء طلب الدفع — لم يُرجَع معرّف من بوابة الدفع");
        return;
      }

      toast.success("تم إنشاء طلب الدفع");
      const query = new URLSearchParams();
      query.set("package_id", packageId);
      query.set("plan", String(selectedPlan));
      if (appliedCouponCode) query.set("coupon_code", appliedCouponCode);
      if (pid) query.set("payment_id", pid);
      router.push(`/payment-success?${query.toString()}`);
    } catch (e: unknown) {
      toast.error(formatApiErrorMessage(e));
    } finally {
      setIsSubmitting(false);
    }
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    clearErrors();

    const parsed = schema.safeParse(getValues());
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string") {
          setError(field as keyof FormValues, {
            type: "manual",
            message: issue.message,
          });
        }
      }
      onInvalidSubmit(
        parsed.error.issues.reduce<FieldErrors<FormValues>>((acc, issue) => {
          const field = issue.path[0];
          if (typeof field === "string") {
            acc[field as keyof FormValues] = { message: issue.message, type: "manual" };
          }
          return acc;
        }, {}),
      );
      return;
    }

    await submitForm(parsed.data as FormValues);
  };

  return (
    <div className="subscribe-page" dir="rtl">
      <AppPageHeader
        label="تفاصيل الاشتراك"
        title="انضم إلى أكثر من 25,000+ شركة تثق في نظام حل المحاسبي"
        highlights={["25,000+"]}
        subDescription="تجربة سلسة، آمنة ومضمونة، ويمكن الإلغاء في أي وقت"
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          <div className="flex flex-col lg:flex-row gap-[clamp(20px,3vw,40px)] items-start">
            <div className="subscribe-form opacity-0 translate-y-8 w-full lg:flex-1 flex flex-col gap-[clamp(24px,2.5vw,36px)]">
              <form onSubmit={onSubmit} noValidate>
                {!isAuthenticated && (
                  <div className="bg-white border border-[#E7EAEE] rounded-[16px] p-[clamp(20px,2.5vw,32px)] flex flex-col gap-[20px] mb-[20px]">
                    <div className="flex flex-col gap-[8px] pb-[16px]">
                      <h2 className="text-[clamp(18px,1.8vw,22px)] font-bold text-[#101828]">
                        معلومات الحساب
                      </h2>
                      <p className="text-[clamp(13px,1.3vw,15px)] text-[#4A5565] font-normal">
                        سجّل معلومات حسابك الآن لتتمتع بتجربة أكثر تنظيمًا وأمانًا
                      </p>
                    </div>

                    <div className="flex flex-col gap-[6px]">
                      <label className="text-[12px] font-medium text-[#0A0A0A]">
                        اسم المستخدم <span className="text-red-500">*</span>
                      </label>
                      <input
                        {...register("username")}
                        type="text"
                        placeholder="اسم المستخدم"
                        autoComplete="username"
                        className={`${fieldInput} text-start ${errors.username ? fieldError : ""}`}
                      />
                      {errors.username && (
                        <span className="text-[11px] text-[#EF4444]">
                          {errors.username.message}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          الاسم الأول <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={firstNameField.name}
                          ref={firstNameField.ref}
                          type="text"
                          placeholder="الاسم الأول"
                          dir="rtl"
                          value={firstNameVal ?? ""}
                          className={`${fieldInput} ${errors.firstName ? fieldError : ""}`}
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
                          <span className="text-[11px] text-[#EF4444]">
                            {errors.firstName.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          اسم العائلة <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={lastNameField.name}
                          ref={lastNameField.ref}
                          type="text"
                          placeholder="اسم العائلة"
                          dir="rtl"
                          value={lastNameVal ?? ""}
                          className={`${fieldInput} ${errors.lastName ? fieldError : ""}`}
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
                          <span className="text-[11px] text-[#EF4444]">
                            {errors.lastName.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          البريد الإلكتروني <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="email@example.com"
                          dir="rtl"
                          className={`${fieldInput} ${errors.email ? fieldError : ""}`}
                        />
                        {errors.email && (
                          <span className="text-[11px] text-[#EF4444]">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          رقم الجوال <span className="text-red-500">*</span>
                        </label>
                        <input
                          name={phoneField.name}
                          ref={phoneField.ref}
                          type="tel"
                          placeholder="5XXXXXXXX"
                          dir="ltr"
                          inputMode="numeric"
                          autoComplete="tel"
                          maxLength={10}
                          className={`${fieldInput} text-right ${errors.phone ? fieldError : ""}`}
                          onChange={(e) => {
                            setValue("phone", sanitizeLocalPhoneInput(e.target.value), {
                              shouldValidate: true,
                              shouldDirty: true,
                            });
                          }}
                          onBlur={() => {
                            void trigger("phone");
                          }}
                        />
                        {errors.phone && (
                          <span className="text-[11px] text-[#EF4444]">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pt-[4px]">
                      <h3 className="text-[16px] font-bold text-[#101828]">
                        معلومات المنشأة
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[6px] md:col-span-2">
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
                          className={`${fieldInput} ${errors.companyName ? fieldError : ""}`}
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
                          <span className="text-[11px] text-[#EF4444]">
                            {errors.companyName.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          كلمة المرور <span className="text-red-500">*</span>
                        </label>
                        <div className="relative w-full">
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute inset-y-0 left-0 z-10 flex items-center pl-[12px] text-[#99A1AF] transition-colors hover:text-[#243A96] focus:outline-none"
                            aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                          >
                            {!showPassword ? (
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                              </svg>
                            ) : (
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </button>
                          <input
                            {...register("password")}
                            type={showPassword ? "text" : "password"}
                            placeholder="أدخل كلمة المرور"
                            dir="rtl"
                            autoComplete="new-password"
                            className={`${fieldInput} pl-[40px] ${errors.password ? fieldError : ""}`}
                          />
                        </div>
                        {errors.password && (
                          <span className="text-[11px] text-[#EF4444]">
                            {errors.password.message}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <label className="text-[12px] font-medium text-[#0A0A0A]">
                          تأكيد كلمة المرور <span className="text-red-500">*</span>
                        </label>
                        <div className="relative w-full">
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword((v) => !v)}
                            className="absolute inset-y-0 left-0 z-10 flex items-center pl-[12px] text-[#99A1AF] transition-colors hover:text-[#243A96] focus:outline-none"
                            aria-label={showConfirmPassword ? "إخفاء تأكيد كلمة المرور" : "إظهار تأكيد كلمة المرور"}
                          >
                            {!showConfirmPassword ? (
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                              </svg>
                            ) : (
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </button>
                          <input
                            {...register("confirmPassword")}
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="أدخل كلمة المرور"
                            dir="rtl"
                            autoComplete="new-password"
                            className={`${fieldInput} pl-[40px] ${errors.confirmPassword ? fieldError : ""}`}
                          />
                        </div>
                        {errors.confirmPassword && (
                          <span className="text-[11px] text-[#EF4444]">
                            {errors.confirmPassword.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {!isFreeTrialMode && (
                  <div className="bg-white border border-[#E7EAEE] rounded-[16px] p-[clamp(20px,2.5vw,32px)] flex flex-col gap-[16px] mb-[20px]">
                    <div className="flex flex-col gap-[20px] pt-[8px]">
                      <h4 className="text-right text-[16px] font-bold text-[#101828]">
                        بطاقة الائتمان
                      </h4>
                      <div className="flex flex-col gap-[16px]">
                        <input type="hidden" {...register("expiryDate")} />
                        <div className="flex flex-col gap-[6px]">
                          <label className="text-[12px] font-medium text-[#0A0A0A] text-right">
                            رقم البطاقة <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              name={cardNumberField.name}
                              ref={cardNumberField.ref}
                              type="text"
                              placeholder="1234 4567 7891 1234"
                              dir="ltr"
                              autoComplete="cc-number"
                              inputMode="numeric"
                              maxLength={19}
                              className={`${cardFieldInput} tracking-widest text-right ${errors.cardNumber ? fieldError : ""}`}
                              onChange={formatCard}
                              onBlur={() => {
                                void trigger("cardNumber");
                              }}
                            />
                            <span className={cardFieldIconWrap} aria-hidden>
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                                <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5" />
                                <path d="M6 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                              </svg>
                            </span>
                          </div>
                          {errors.cardNumber && (
                            <span className="text-[11px] text-[#EF4444]">
                              {errors.cardNumber.message}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col gap-[6px]">
                          <label className="text-[12px] font-medium text-[#0A0A0A] text-right">
                            اسم حامل البطاقة <span className="text-red-500">*</span>
                          </label>
                          <input
                            name={cardHolderField.name}
                            ref={cardHolderField.ref}
                            type="text"
                            placeholder="أدخل الاسم كما هو على البطاقة"
                            dir="rtl"
                            autoComplete="cc-name"
                            className={`${cardFieldInput} !pr-[10px] text-right ${errors.cardHolder ? fieldError : ""}`}
                            onChange={(e) => {
                              setValue(
                                "cardHolder",
                                sanitizeCardHolderInput(e.target.value),
                                { shouldValidate: true, shouldDirty: true },
                              );
                            }}
                            onBlur={() => {
                              void trigger("cardHolder");
                            }}
                          />
                          {errors.cardHolder && (
                            <span className="text-[11px] text-[#EF4444]">
                              {errors.cardHolder.message}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-row gap-[12px] items-start">
                          <div className="flex min-w-0 flex-[1.55] flex-col gap-[6px]">
                            <label
                              htmlFor="subscribe-card-expiry"
                              className="text-[12px] font-medium text-[#0A0A0A] text-right"
                            >
                              تاريخ الانتهاء <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <input
                                ref={expiryMonthPickerRef}
                                type="month"
                                min={minCardExpiryMonth}
                                max={maxCardExpiryMonth}
                                value={expiryMonthPickerValue}
                                onChange={(e) => {
                                  const next = monthInputToExpiryFormValue(e.target.value);
                                  setValue("expiryDate", next, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                  });
                                }}
                                tabIndex={-1}
                                aria-hidden={true}
                                className="pointer-events-none fixed left-0 top-0 h-px w-px opacity-0"
                              />
                              <input
                                id="subscribe-card-expiry"
                                type="text"
                                inputMode="numeric"
                                autoComplete="cc-exp"
                                placeholder="MM/YY"
                                maxLength={5}
                                value={`${expiryDateVal ?? ""}`}
                                onChange={(e) => {
                                  const next = formatExpiryDigitsWhileTyping(e.target.value);
                                  setValue("expiryDate", next, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                  });
                                }}
                                dir="ltr"
                                className={`${cardFieldInput} text-right ${errors.expiryDate ? fieldError : ""}`}
                              />
                              <button
                                type="button"
                                onClick={openExpiryMonthPicker}
                                className="absolute right-2 top-1/2 z-[2] -translate-y-1/2 rounded-md p-[2px] text-[#9CA3AF] outline-none transition-colors hover:text-[#64748B] focus-visible:ring-2 focus-visible:ring-[#243A96]/30"
                                aria-label="اختر شهر وسنة الانتهاء"
                              >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                                  <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                                  <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.5" />
                                </svg>
                              </button>
                            </div>
                            {errors.expiryDate && (
                              <span className="text-[11px] text-[#EF4444]">
                                {errors.expiryDate.message}
                              </span>
                            )}
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                            <label className="text-[12px] font-medium text-[#0A0A0A] text-right">
                              CVV <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <input
                                name={cvvField.name}
                                ref={cvvField.ref}
                                type="text"
                                placeholder="123"
                                dir="ltr"
                                maxLength={4}
                                autoComplete="cc-csc"
                                inputMode="numeric"
                                className={`${cardFieldInput} text-right ${errors.cvv ? fieldError : ""}`}
                                onChange={(e) => {
                                  setValue("cvv", sanitizeCvvInput(e.target.value), {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                  });
                                }}
                                onBlur={() => {
                                  void trigger("cvv");
                                }}
                              />
                              <span className={cardFieldIconWrap} aria-hidden>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                  <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                                  <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                              </span>
                            </div>
                            {errors.cvv && (
                              <span className="text-[11px] text-[#EF4444]">
                                {errors.cvv.message}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {isFreeTrialMode && (
                  <div className="bg-[#243a960d] border border-[#243a963d] rounded-[16px] p-[clamp(20px,2.5vw,32px)] flex flex-col gap-[12px] mb-[20px]">
                    <div className="flex items-center gap-[12px]">
                      <div className="w-[40px] h-[40px] rounded-full bg-[#243a96] flex items-center justify-center shrink-0">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-[16px] font-bold text-[#243a96]">
                          تجربة مجانية
                        </h4>
                        <p className="text-[13px] text-[#243a96] mt-[2px]">
                          سجّل حسابك الآن وابدأ التجربة المجانية مباشرة بدون أي رسوم
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full h-[52px] text-white rounded-[12px] font-medium text-[clamp(14px,1.25vw,16px)] flex items-center justify-center gap-[8px] transition-all duration-300 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed ${
                    isFreeTrialMode
                      ? "bg-[#243a96] hover:bg-[#1a2d7a]"
                      : "bg-[#243A96] hover:bg-[#1a2d7a]"
                  }`}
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
                        strokeWidth="3"
                        strokeDasharray="30 70"
                      />
                    </svg>
                  ) : (
                    <span>
                      {isFreeTrialMode
                        ? "ابدأ التجربة المجانية"
                        : "استكمال عملية الدفع"}
                    </span>
                  )}
                </button>
              </form>
            </div>

            <div className="subscribe-summary opacity-0 translate-y-8 w-full lg:w-[320px] xl:w-[462px] shrink-0">
              <div className="bg-white border border-[#E7EAEE] rounded-[16px] p-[clamp(20px,2vw,28px)] flex flex-col gap-[20px] sticky top-[24px]">
                <h3 className="text-[clamp(15px,1.3vw,18px)] font-bold text-[#131313]">
                  ملخص عملية الدفع
                </h3>

                <div className="flex items-center gap-[12px] p-[16px] rounded-[10px] bg-[rgba(244,245,249,0.5)]">
                  <div className="w-[40px] h-[40px] rounded-[10px] bg-[#243A96] flex items-center justify-center shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M11.5619 3.26568C11.6051 3.18729 11.6685 3.12191 11.7456 3.07638C11.8226 3.03085 11.9104 3.00684 11.9999 3.00684C12.0894 3.00684 12.1773 3.03085 12.2543 3.07638C12.3314 3.12191 12.3948 3.18729 12.4379 3.26568L15.3899 8.86968C15.4603 8.99944 15.5586 9.11201 15.6776 9.1993C15.7967 9.28659 15.9336 9.34643 16.0785 9.37454C16.2235 9.40265 16.3728 9.39831 16.5159 9.36186C16.6589 9.3254 16.7921 9.25772 16.9059 9.16368L21.1829 5.49968C21.265 5.4329 21.3662 5.3939 21.4719 5.38828C21.5776 5.38266 21.6823 5.41073 21.771 5.46843C21.8598 5.52613 21.9279 5.61049 21.9656 5.70937C22.0033 5.80825 22.0087 5.91655 21.9809 6.01868L19.1469 16.2647C19.0891 16.4743 18.9645 16.6594 18.7919 16.7919C18.6194 16.9243 18.4084 16.9969 18.1909 16.9987H5.80994C5.59227 16.9972 5.38105 16.9247 5.20833 16.7922C5.03561 16.6597 4.91083 16.4745 4.85294 16.2647L2.01994 6.01968C1.99219 5.91755 1.99756 5.80925 2.03528 5.71037C2.073 5.61149 2.14112 5.52713 2.22984 5.46943C2.31855 5.41173 2.42329 5.38366 2.52898 5.38928C2.63466 5.3949 2.73583 5.4339 2.81794 5.50068L7.09394 9.16468C7.20773 9.25872 7.34094 9.3264 7.484 9.36286C7.62705 9.39931 7.77641 9.40365 7.92134 9.37554C8.06626 9.34743 8.20317 9.28759 8.32223 9.2003C8.44129 9.11301 8.53954 9.00044 8.60994 8.87068L11.5619 3.26568Z"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 21H19"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col flex-1 items-start">
                    <span className="text-[10px] text-[#4A5565]">اسم الباقة</span>
                    <span className="text-[12px] font-bold text-[#101828]">
                      {selectedPlan}
                    </span>
                  </div>
                </div>

                {!isFreeTrialMode && (
                  couponPricing ? (
                    <div className="flex items-center justify-between h-[48px] rounded-[8px] border border-[#10B981] bg-[#F0FDF4] px-[12px] transition-all duration-300">
                      <div className="flex items-center gap-[6px]">
                        <svg className="w-5 h-5 text-[#10B981] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4" />
                        </svg>
                        <span className="text-[12px] font-medium text-[#15803D]">
                          كود الخصم ({appliedPromoCode}) فعال
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={isApplyingPromo}
                        onClick={cancelPromo}
                        className="text-[12px] text-[#EF4444] font-medium hover:underline disabled:opacity-50 transition-colors duration-200"
                      >
                        {isApplyingPromo ? "جاري الإلغاء…" : "حذف الكوبون"}
                      </button>
                    </div>
                  ) : (
                    <div className="relative h-[48px] rounded-[8px] border border-[rgba(19,19,19,0.2)] transition-all duration-300 focus-within:border-[#243A96]">
                      <input
                        type="text"
                        placeholder="اضف كود خصم"
                        dir="rtl"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full h-full rounded-[8px] px-[12px] pl-[72px] text-[12px] text-[#4A5565] placeholder-[#4A5565] outline-none bg-transparent"
                      />
                      <button
                        type="button"
                        disabled={isApplyingPromo}
                        onClick={applyPromo}
                        className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[14px] text-[#243A96] font-medium hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isApplyingPromo ? "جاري…" : "تفعيل"}
                      </button>
                    </div>
                  )
                )}

                <div className="flex flex-col gap-[0px]">
                  <div className="flex items-center justify-between py-[8px] border-b border-[#E5E7EB]">
                    <span className="text-[14px] text-[#4A5565]">سعر الباقة</span>
                    <span className="text-[16px] text-[#101828]">{packagePrice}</span>
                  </div>
                  <div className="flex items-center justify-between py-[8px] border-b border-[#E5E7EB]">
                    <span className="text-[14px] text-[#4A5565]">
                      الاجمالي قبل الضريبة
                    </span>
                    <span className="text-[16px] text-[#101828]">
                      {packageBeforeTax}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-[8px] border-b border-[#E5E7EB]">
                    <span className="text-[14px] text-[#4A5565]">الخصم</span>
                    <span className="text-[16px] text-[#101828]">
                      {packageDiscount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-[8px] border-b border-[#E5E7EB]">
                    <span className="text-[14px] text-[#4A5565]">
                      ضريبة القيمة المضافة 
                    </span>
                    <span className="text-[16px] text-[#101828]">{packageTax}</span>
                  </div>
                  <div className="flex items-center justify-between pt-[8px]">
                    <span className="text-[14px] font-medium text-[#101828]">
                      الإجمالي
                    </span>
                    <span className="text-[20px] font-semibold text-[#243A96]">
                      {packageTotal}
                    </span>
                  </div>
                </div>

                {isFreeTrialMode ? (
                  <div className="bg-[#243a960d] rounded-[10px] p-[16px] flex flex-col gap-[8px] items-start">
                    <div className="flex items-center gap-[12px] justify-start">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#243a96" strokeWidth="2" strokeLinejoin="round" />
                        <path d="M9 12l2 2 4-4" stroke="#243a96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[12px] font-medium text-[#243a96]">
                        تجربة مجانية بالكامل
                      </span>
                    </div>
                    <p className="text-[12px] text-[#243a96] text-right w-full leading-[1.5]">
                      لا يتطلب إدخال بيانات بطاقة ائتمان. ابدأ الآن واستمتع بالتجربة المجانية
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="bg-[#243a960d] shadow-[0_0_2px_0_rgba(0,0,0,0.1)] rounded-[10px] p-[16px] flex flex-col gap-[8px] items-start">
                      <div className="flex items-center gap-[12px] justify-start">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                            stroke="#243A96"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M9 12l2 2 4-4"
                            stroke="#243A96"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-[12px] font-medium text-[#131313]">
                          دفع آمن
                        </span>
                      </div>
                      <p className="text-[12px] text-[#4A5565] text-right w-full leading-[1.5]">
                        جميع معلومات الدفع محمية ومشفرة بأحدث معايير الأمان
                      </p>
                    </div>

                    <div className="bg-[rgba(244,245,249,0.5)] rounded-[10px] p-[16px] flex flex-col gap-[8px] items-start">
                      <div className="flex items-center gap-[8px] justify-start">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M16.6666 5L7.49992 14.1667L3.33325 10"
                            stroke="#243A96"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-[12px] font-medium text-[#101828]">
                          التجديد التلقائي
                        </span>
                      </div>
                      <p className="text-[12px] text-[#4A5565] text-right w-full leading-[1.4]">
                        سيتم تجديد اشتراكك تلقائياً ما لم تقم بإلغائه
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </AppContainer>
      </AppSection>
    </div>
  );
}
