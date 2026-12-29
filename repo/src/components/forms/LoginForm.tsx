"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { loginSchema, type LoginInput } from "@/lib/schemas";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth";
import {
  requestTenantLogin,
  requestTenantProfile,
} from "@/services/tenant-owner/api";
import * as api from "@/lib/api";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { setLoginLoading, applyLoginSuccess, applyProfile } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "", remember: false },
  });

  const onSubmit = handleSubmit(async (values) => {
    setLoginLoading(true);
    try {
      const outcome = await requestTenantLogin(
        api.post,
        values.email,
        values.password,
      );
      if (!outcome.success) {
        toast.error(outcome.message || "بيانات الدخول غير صحيحة");
        return;
      }
      applyLoginSuccess(outcome.token, outcome.user);
      const profile = await requestTenantProfile(api.get);
      if (profile) applyProfile(profile);
      toast.success(outcome.message?.trim() || "تم تسجيل الدخول بنجاح");
      router.push("/");
    } finally {
      setLoginLoading(false);
    }
  });

  return (
    <>
      <form onSubmit={onSubmit} className="flex flex-col gap-[20px]">
        <div className="flex flex-col gap-[8px]">
          <label className="text-[clamp(11px,1.2vw,13px)] font-normal text-[#6E6B7B]">
            البريد الإلكتروني
          </label>
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-[16px] pointer-events-none text-[#99A1AF]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <input
              {...register("email")}
              type="email"
              placeholder="your@email.com"
              className={`w-full h-full rounded-[10px] border py-[10px] pl-[44px] pr-[12px] text-[clamp(11px,1.2vw,13px)] text-start bg-transparent outline-none transition-colors text-[#131313] ${
                errors.email
                  ? "border-red-400 focus:border-red-500 bg-red-50/50"
                  : "border-[#D1D5DC] focus:border-[#243A96] hover:border-[#D0D9F5]"
              }`}
            />
          </div>
          {errors.email && (
            <span className="text-[11px] text-red-500 font-medium">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-[8px]">
          <label className="text-[clamp(11px,1.2vw,13px)] font-normal text-[#6E6B7B]">
            كلمة المرور
          </label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 left-0 flex items-center pl-[16px] text-[#99A1AF] hover:text-[#243A96] transition-colors focus:outline-none z-10"
            >
              {!showPassword ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="ادخل كلمة المرور"
              dir="rtl"
              className={`w-full h-full rounded-[10px] border px-[12px] py-[10px] pl-[44px] text-[clamp(11px,1.2vw,13px)] bg-transparent outline-none transition-colors text-[#131313] ${
                errors.password
                  ? "border-red-400 focus:border-red-500 bg-red-50/50"
                  : "border-[#D1D5DC] focus:border-[#243A96] hover:border-[#D0D9F5]"
              }`}
            />
          </div>
          {errors.password && (
            <span className="text-[11px] text-red-500 font-medium">
              {errors.password.message}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mt-[4px]">
          <label className="flex items-center gap-[8px] cursor-pointer">
            <input
              {...register("remember")}
              type="checkbox"
              className="w-[18px] h-[18px] rounded-[4px] border-[#E7EAEE] accent-[#243A96] cursor-pointer"
            />
            <span className="text-[clamp(11px,1.2vw,13px)] font-medium text-[#6E6B7B]">
              تذكرني !
            </span>
          </label>
          <Link
            href="/forgot-password"
            className="text-[clamp(11px,1.2vw,13px)] font-normal text-[#24344D] hover:text-[#243A96] hover:underline transition-all"
          >
            نسيت كلمة المرور ؟
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-[40px] mt-[12px] mb-[20px] bg-[#243A96] text-white rounded-[12px] text-[clamp(11px,1.2vw,13px)] font-medium flex items-center justify-center gap-[8px] hover:bg-[#1a2d7a] active:scale-[0.99] disabled:opacity-60 transition-all duration-300"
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
            <span>ارسال</span>
          )}
        </button>
      </form>

      <div className="py-[20px] flex items-center justify-between mt-[-10px] pb-0">
        <div className="flex items-center justify-between w-full gap-[12px] bg-[#F9FAFB] rounded-[10px] p-[16px]">
          <div className="flex flex-col gap-[6px] items-start">
            <span className="text-[clamp(12px,1.2vw,14px)] font-normal text-[#131313]">
              تجربة مجانية
            </span>
            <span className="text-[clamp(10px,1vw,11px)] text-[#4A5565] leading-[1.5]">
              لم تسجل بعد الي الان ؟ جرب نظام حل المحاسبي مجانا لمدة 30 يوم
            </span>
          </div>
          <Link
            href="/subscribe"
            className="h-[40px] px-[25px] rounded-[10px] border border-[#243A9633] bg-white text-[#243A96] text-[clamp(10px,1vw,11px)] font-bold flex items-center justify-center shrink-0 hover:bg-[#F0F4FF] transition-all duration-200"
          >
            جرب مجاناً
          </Link>
        </div>
      </div>
    </>
  );
}
