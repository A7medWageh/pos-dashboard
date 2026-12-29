"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import StarRatingInput from "@/components/ui/StarRatingInput";
import { getStoredAccessToken } from "@/lib/auth-token";
import { post as apiPost } from "@/lib/api";
import { requestCreateTestimonial } from "@/services/testimonials";
import { useAuthStore } from "@/stores/auth";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

function buildSubmitterFields() {
  const user = useAuthStore.getState().user;
  if (user) {
    const name =
      [user.first_name, user.last_name].filter(Boolean).join(" ").trim() ||
      (user.company_name as string) ||
      (user.username as string) ||
      (user.name as string) ||
      (user.email as string) ||
      "عميل";
    const position = (user.company_name as string) || "عميل";
    return {
      nameAr: name,
      nameEn: name,
      positionAr: position,
      positionEn: position,
    };
  }
  return {
    nameAr: "عميل",
    nameEn: "Customer",
    positionAr: "عميل",
    positionEn: "Customer",
  };
}

export default function TestimonialRatingModal({
  open,
  onClose,
  onSuccess,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [commentError, setCommentError] = useState("");
  const [ratingError, setRatingError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const resetForm = useCallback(() => {
    setRating(0);
    setComment("");
    setCommentError("");
    setRatingError("");
  }, []);

  const handleClose = useCallback(() => {
    if (submitting) return;
    resetForm();
    onClose();
  }, [onClose, resetForm, submitting]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, handleClose]);

  const handleSubmit = async () => {
    let valid = true;
    if (rating < 1) {
      setRatingError("اختر تقييمك بالنجوم");
      valid = false;
    } else {
      setRatingError("");
    }
    const trimmed = comment.trim();
    if (trimmed.length < 3) {
      setCommentError("أدخل تعليقاً لا يقل عن 3 أحرف");
      valid = false;
    } else {
      setCommentError("");
    }
    if (!valid) return;

    const authToken =
      useAuthStore.getState().token ?? getStoredAccessToken();
    if (!authToken) {
      toast.error("يرجى تسجيل الدخول لإرسال تقييمك");
      return;
    }

    setSubmitting(true);
    try {
      const identity = buildSubmitterFields();
      const result = await requestCreateTestimonial(apiPost, {
        ...identity,
        commentAr: trimmed,
        commentEn: trimmed,
        rating,
        order: 1,
        isActive: 1,
      });
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      resetForm();
      onClose();
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-[clamp(16px,4vw,24px)]"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="testimonial-rating-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#131313]/40 backdrop-blur-[6px]"
        aria-label="إغلاق"
        onClick={handleClose}
      />

      <div className="relative z-10 flex w-full max-w-[446px] flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_24px_80px_rgba(19,19,19,0.18)]">
        <div className="border-b border-[rgba(19,19,19,0.05)] p-[16px]">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="testimonial-rating-title"
              className="min-w-0 flex-1 text-start text-[16px] font-semibold leading-[22px] text-[#131313]"
            >
              تقييم الخدمة
            </h2>
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="flex size-[20px] shrink-0 items-center justify-center rounded-full border border-[#8F9296] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] backdrop-blur-[10px] transition-opacity hover:opacity-80 disabled:opacity-50"
              aria-label="إغلاق"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                <path
                  d="M1 1L9 9M9 1L1 9"
                  stroke="#8F9296"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-[24px] p-[24px]">
          <div className="relative flex min-h-[146px] flex-col items-center justify-center rounded-[12px] border border-[#E8EAEE] px-4 py-8">
            <p className="mb-[20px] text-center text-[16px] font-medium leading-normal text-[#131313]">
              التقييم الإجمالي الخاص بك
            </p>
            <StarRatingInput
              value={rating}
              onChange={(v) => {
                setRating(v);
                if (v > 0) setRatingError("");
              }}
              disabled={submitting}
            />
            {ratingError ? (
              <p className="absolute bottom-3 text-center text-[11px] text-[#EF4444]">
                {ratingError}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-[8px]">
            <label
              htmlFor="testimonial-comment"
              className="text-start text-[12px] font-medium leading-[14px] text-[#0A0A0A]"
            >
              أضف تعليقك <span className="text-red-500">*</span>
            </label>
            <textarea
              id="testimonial-comment"
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (e.target.value.trim().length >= 3) setCommentError("");
              }}
              disabled={submitting}
              placeholder="ادخل تعليقك"
              rows={4}
              dir="rtl"
              className={`min-h-[90px] w-full resize-none rounded-[8px] border border-[rgba(209,213,220,0.5)] bg-white p-[12px] text-start text-[12px] leading-normal text-[#131313] outline-none transition-[border-color] placeholder:text-[#717182] focus:border-[#243A96] disabled:opacity-60 ${
                commentError ? "border-red-400" : ""
              }`}
            />
            {commentError ? (
              <p className="text-end text-[11px] text-[#EF4444]">{commentError}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-[16px] sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => void handleSubmit()}
              disabled={submitting}
              className="flex h-[50px] py-[10px] flex-1 items-center justify-center rounded-[12px] bg-[#243A96] text-[16px] font-semibold leading-[27px] text-white transition-colors hover:bg-[#1a2d7a] disabled:opacity-60"
            >
              {submitting ? "جاري الإرسال…" : "إضافة"}
            </button>
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="flex h-[50px] py-[10px] flex-1 items-center justify-center rounded-[12px] border border-[rgba(224,224,224,0.5)] bg-white text-[16px] font-medium leading-[27px] text-[#131313] transition-colors hover:bg-[#F9FAFB] disabled:opacity-60"
            >
              إلغاء
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
