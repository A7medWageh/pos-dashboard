"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/schemas";
import { useRouter } from "@/i18n/navigation";
import { requestTenantSendOtp } from "@/services/tenant-owner/api";
import * as api from "@/lib/api";

export default function ForgotPasswordForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
    defaultValues: { email: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const out = await requestTenantSendOtp(api.post, values.email);
    if (!out.success) {
      toast.error(out.message);
      return;
    }
    toast.success(out.message);
    router.push(`/otp?email=${encodeURIComponent(values.email)}`);
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-[5px]">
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

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-[40px] mt-[12px] mb-[0px] bg-[#243A96] text-white rounded-[12px] text-[clamp(11px,1.2vw,13px)] font-medium flex items-center justify-center gap-[8px] hover:bg-[#1a2d7a] active:scale-[0.99] disabled:opacity-60 transition-all duration-300"
      >
        {isSubmitting ? (
          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        ) : (
          <span>ارسال</span>
        )}
      </button>
    </form>
  );
}
