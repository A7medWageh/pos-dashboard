"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { resetPasswordSchema, type ResetPasswordInput } from "@/lib/schemas";
import { Link, useRouter } from "@/i18n/navigation";
import { requestTenantResetPassword } from "@/services/tenant-owner/api";
import * as api from "@/lib/api";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email")?.trim() ?? "";
  const token = searchParams.get("token")?.trim() ?? "";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    defaultValues: { password: "", confirmPassword: "" },
  });

  useEffect(() => {
    if (!email || !token) {
      toast.error("رابط غير صالح");
      router.replace("/forgot-password");
    }
  }, [email, token, router]);

  const onSubmit = handleSubmit(async (values) => {
    if (!email || !token) return;
    const out = await requestTenantResetPassword(
      api.post,
      email,
      token,
      values.password,
      values.confirmPassword,
    );
    if (!out.success) {
      toast.error(out.message);
      return;
    }
    toast.success(out.message);
    router.push("/login");
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-[20px]">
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

      <div className="flex flex-col gap-[8px]">
        <label className="text-[clamp(11px,1.2vw,13px)] font-normal text-[#6E6B7B]">
          كلمة المرور
        </label>
        <div className="relative w-full">
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute inset-y-0 left-0 flex items-center pl-[16px] text-[#99A1AF] hover:text-[#243A96] transition-colors focus:outline-none z-10"
          >
            {!showConfirmPassword ? (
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
            {...register("confirmPassword")}
            type={showConfirmPassword ? "text" : "password"}
            placeholder="تاكيد كلمة المرور"
            dir="rtl"
            className={`w-full h-full rounded-[10px] border px-[12px] py-[10px] pl-[44px] text-[clamp(11px,1.2vw,13px)] bg-transparent outline-none transition-colors text-[#131313] ${
              errors.confirmPassword
                ? "border-red-400 focus:border-red-500 bg-red-50/50"
                : "border-[#D1D5DC] focus:border-[#243A96] hover:border-[#D0D9F5]"
            }`}
          />
        </div>
        {errors.confirmPassword && (
          <span className="text-[11px] text-red-500 font-medium">
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-[40px] mt-[12px] bg-[#243A96] text-white rounded-[12px] text-[clamp(11px,1.2vw,13px)] font-medium flex items-center justify-center gap-[8px] hover:bg-[#1a2d7a] active:scale-[0.99] disabled:opacity-60 transition-all duration-300"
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
          <span>تاكيد</span>
        )}
      </button>

      <div className="flex justify-center">
        <Link
          href="/login"
          className="flex flex-row-reverse items-center gap-[8px] text-[clamp(11px,1vw,13px)] font-medium text-[#131313] hover:text-[#243A96] transition-colors"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          العودة للتسجيل
        </Link>
      </div>
    </form>
  );
}
