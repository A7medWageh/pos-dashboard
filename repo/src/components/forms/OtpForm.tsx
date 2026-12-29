"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { useRouter } from "@/i18n/navigation";
import { requestTenantVerify, requestTenantResendOtp } from "@/services/tenant-owner/api";
import * as api from "@/lib/api";

const OTP_LENGTH = 6;

export default function OtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email")?.trim() ?? "";

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [isResending, setIsResending] = useState(false);
  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  const isOtpComplete = otp.every((d) => d.length === 1);

  const formatTime = `${Math.floor(resendTimer / 60)}:${(resendTimer % 60).toString().padStart(2, "0")}`;

  const startTimer = useCallback(() => {
    setResendTimer(60);
  }, []);

  useEffect(() => {
    if (!email) {
      router.replace("/forgot-password");
    }
  }, [email, router]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setInterval(() => setResendTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [resendTimer]);

  useEffect(() => {
    startTimer();
    const t = setTimeout(() => otpInputs.current[0]?.focus(), 500);
    return () => clearTimeout(t);
  }, [startTimer]);

  const submitOtpCode = useCallback(async () => {
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const code = otp.join("");
      const result = await requestTenantVerify(api.post, email, code);
      if (!result.success) {
        toast.error(result.message);
        setOtp(Array(OTP_LENGTH).fill(""));
        setTimeout(() => otpInputs.current[0]?.focus(), 0);
        return;
      }
      toast.success(result.message);
      router.push(`/reset-password?email=${encodeURIComponent(email)}&token=${encodeURIComponent(result.token)}`);
    } finally {
      setIsSubmitting(false);
    }
  }, [email, isSubmitting, otp, router]);

  useEffect(() => {
    if (!otp.every((d) => d !== "") || isSubmitting) return;
    const t = setTimeout(() => {
      submitOtpCode();
    }, 150);
    return () => clearTimeout(t);
  }, [otp, isSubmitting, submitOtpCode]);

  const handleInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < OTP_LENGTH - 1) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index < OTP_LENGTH - 1) {
      e.preventDefault();
      otpInputs.current[index + 1]?.focus();
    }
    if (e.key === "ArrowRight" && index > 0) {
      e.preventDefault();
      otpInputs.current[index - 1]?.focus();
    }
    if (
      !/^[0-9]$/.test(e.key) &&
      !["Backspace", "ArrowLeft", "ArrowRight", "Tab", "Delete"].includes(e.key) &&
      !e.metaKey &&
      !e.ctrlKey
    ) {
      e.preventDefault();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData?.getData("text/plain") ?? "";
    const digits = pasted.replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (digits) {
      const next = [...otp];
      for (let i = 0; i < digits.length; i++) next[i] = digits[i];
      setOtp(next);
      const focusIndex = Math.min(digits.length, OTP_LENGTH - 1);
      otpInputs.current[focusIndex]?.focus();
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0 || isResending || !email) return;
    setIsResending(true);
    try {
      const out = await requestTenantResendOtp(api.post, email);
      if (!out.success) {
        toast.error(out.message);
        return;
      }
      toast.success(out.message);
      setOtp(Array(OTP_LENGTH).fill(""));
      otpInputs.current[0]?.focus();
      startTimer();
    } finally {
      setIsResending(false);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submitOtpCode();
      }}
      className="flex flex-col gap-[5px]"
    >
      <div className="flex flex-col gap-[16px]">
        <div
          className="flex justify-between items-center gap-[12px] w-full"
          dir="ltr"
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                otpInputs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInput(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onFocus={(e) => e.target.select()}
              onPaste={handlePaste}
              className={`w-[50px] h-[50px] rounded-[8px] border text-center text-[clamp(14px,1.2vw,14px)] font-bold text-[#131313] outline-none transition-all duration-200 focus:border-[#243A96] focus:bg-white focus:shadow-[0_0_0_3px_rgba(36,58,150,0.1)] hover:border-[#D0D9F5] ${
                digit
                  ? "border-[#243A96] bg-white"
                  : "border-[#D1D5DC] bg-transparent"
              }`}
            />
          ))}
        </div>

        <span className="text-[#131313] text-[12px] font-normal text-start">
          اكتب رمز الأمان الخاص بك المكون من 6 أرقام
        </span>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || !isOtpComplete}
        className="w-full h-[40px] mt-[12px] mb-[0px] bg-[#243A96] text-white rounded-[12px] text-[clamp(11px,1.2vw,13px)] font-medium flex items-center justify-center gap-[8px] hover:bg-[#1a2d7a] active:scale-[0.99] disabled:opacity-60 transition-all duration-300"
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

      <div className="flex items-center justify-center gap-[6px] text-[clamp(11px,1.2vw,13px)] mt-[20px]">
        <span className="text-[#131313] font-normal">لم اتلقي الرمز ؟</span>

        {resendTimer === 0 ? (
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending}
            className="text-[#243A96] text-[12px] font-medium hover:underline focus:outline-none disabled:opacity-60 flex items-center gap-[4px]"
          >
            {isResending ? (
              <svg
                className="animate-spin w-3 h-3"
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
            ) : null}
            اعادة ارسال الرمز
          </button>
        ) : (
          <span
            className="text-[#717182] text-[12px] min-w-[35px] text-center font-medium"
            dir="ltr"
          >
            {formatTime}
          </span>
        )}
      </div>
    </form>
  );
}
