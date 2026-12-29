"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSkeleton from "@/components/global/AppSkeleton";
import { useWebSetting } from "@/hooks/useWebSetting";
import { isValidKsaMobileForApi, normalizeKsaMobileForApi } from "@/lib/ksa-phone";
import { post as apiPost } from "@/lib/api";
import {
  buildContactRows,
  type ContactsBlock,
} from "@/services/contact";
import { submitSupportTicket } from "@/services/support";
import type { UiLang } from "@/services/applications";

const homeContactSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن لا يقل عن حرفين"),
  email: z.string().email("بريد إلكتروني غير صالح"),
  phone: z
    .string()
    .min(1, "رقم الهاتف مطلوب")
    .refine((v) => isValidKsaMobileForApi(v), {
      message: "رقم الهاتف يجب أن يكون رقم سعودي صالح",
    }),
  message: z.string().min(5, "الرسالة قصيرة جداً"),
});

type HomeContactValues = z.infer<typeof homeContactSchema>;

export default function HomeContact() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const { settings, loading: settingsLoading, fetchSettings } = useWebSetting();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    void fetchSettings();
  }, [fetchSettings]);

  const contacts = (settings?.contacts ?? null) as ContactsBlock | null;
  const contactRows = useMemo(
    () => buildContactRows(contacts, lang),
    [contacts, lang],
  );
  const infoLoading = settingsLoading && !contacts;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HomeContactValues>({
    resolver: zodResolver(homeContactSchema),
    mode: "onChange",
  });

  const onSubmit = handleSubmit(async (values) => {
    setIsSubmitting(true);
    try {
      const result = await submitSupportTicket(apiPost, {
        name: values.name,
        email: values.email,
        phone: normalizeKsaMobileForApi(values.phone),
        message: values.message,
      });
      if (!result.ok) {
        if (result.reason === "empty") {
          toast.error("تعذر إتمام الطلب، حاول مرة أخرى.");
        } else if (result.reason === "api") {
          toast.error(result.message || "تعذر إرسال الرسالة.");
        }
        return;
      }
      toast.success(result.message);
      setSubmitSuccess(true);
      reset();
      setTimeout(() => setSubmitSuccess(false), 4000);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <AppSection bg="white" py="sm">
      <AppContainer>
        <div className="home-contact grid grid-cols-1 items-stretch gap-[clamp(24px,3vw,42px)] lg:grid-cols-[minmax(0,1fr)_minmax(200px,1.2fr)] 2xl:grid-cols-[minmax(0,2.35fr)_minmax(760px,1fr)]">
          <div className="home-contact-form-col order-1 flex h-full min-h-0 w-full flex-col lg:order-1" data-aos="fade-up">
            <div className="flex h-full min-h-0 w-full flex-col rounded-[14px] border border-[rgba(124,88,164,0.2)] bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(36,58,150,0.08)] lg:p-[25px]">
              <h2 className="mb-3 text-right text-[16px] font-medium leading-8 text-[#243A96]">
                طلب تواصل معانا
              </h2>

              <form
                className="flex min-h-0 flex-1 flex-col gap-4"
                onSubmit={onSubmit}
                noValidate
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label className="text-right text-[12px] leading-6 text-[#364153]">
                      الاسم
                    </label>
                    <input
                      {...register("name")}
                      type="text"
                      placeholder="اسمك الكامل"
                      dir="rtl"
                      className={`h-[36px] w-full rounded-[8px] border border-transparent bg-[#f9f9fa] px-3 py-1 text-right text-[12px] text-[#131313] outline-none transition-all placeholder:text-[#717182] focus:border-[#243A96] ${
                        errors.name ? "border-red-400 bg-red-50" : ""
                      }`}
                    />
                    {errors.name && (
                      <span className="text-right text-[11px] text-red-500">
                        {errors.name.message}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-right text-[12px] leading-6 text-[#364153]">
                      الهاتف
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="+966 5X XXX XXXX"
                      dir="ltr"
                      className={`h-[36px] w-full rounded-[8px] border border-transparent bg-[rgba(243,243,245,0.5)] px-3 py-1 text-left text-[12px] text-[#131313] outline-none transition-all placeholder:text-[#717182] focus:border-[#243A96] ${
                        errors.phone ? "border-red-400 bg-red-50" : ""
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-right text-[11px] text-red-500">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-right text-[12px] leading-6 text-[#364153]">
                    البريد الإلكتروني
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="بريدك الإلكتروني@example.com"
                    dir="ltr"
                    className={`h-[36px] w-full rounded-[8px] border border-transparent bg-[rgba(243,243,245,0.5)] px-3 py-1 text-left text-[12px] text-[#131313] outline-none transition-all placeholder:text-[#717182] focus:border-[#243A96] ${
                      errors.email ? "border-red-400 bg-red-50" : ""
                    }`}
                  />
                  {errors.email && (
                    <span className="text-right text-[11px] text-red-500">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div className="flex min-h-0 flex-1 flex-col gap-2">
                  <label className="text-right text-[12px] leading-6 text-[#364153]">
                    الرسالة
                  </label>
                  <textarea
                    {...register("message")}
                    rows={6}
                    placeholder="أخبرنا عن احتياجاتك المتعلقة بلخدمات البرمجية..."
                    dir="rtl"
                    className={`min-h-[140px] w-full flex-1 resize-y rounded-[8px] border border-transparent bg-[rgba(243,243,245,0.5)] px-3 py-2 text-right text-[12px] leading-relaxed text-[#131313] outline-none transition-all placeholder:text-[#717182] focus:border-[#243A96] ${
                      errors.message ? "border-red-400 bg-red-50" : ""
                    }`}
                  />
                  {errors.message && (
                    <span className="text-right text-[11px] text-red-500">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || submitSuccess}
                  className="mt-auto flex h-12 w-full shrink-0 items-center justify-center rounded-[8px] bg-[#243A96] text-[15px] font-medium text-white transition-all hover:bg-[#1b2c73] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : submitSuccess ? (
                    <span>تم الإرسال</span>
                  ) : (
                    <span>إرسال الطلب</span>
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="home-contact-info-col order-2 flex h-full min-h-0 w-full flex-col lg:order-2" data-aos="fade-up" data-aos-delay="100">
            <div
              className="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[16px] p-8 text-right text-white"
              style={{
                background:
                  "linear-gradient(-89deg, #243a96 0.42%, #182660 99.43%)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.35) 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="pointer-events-none absolute -left-24 -top-16 h-64 w-64 rotate-[-40deg] rounded-[32px] border border-white/10 opacity-30" />
              <div className="pointer-events-none absolute bottom-6 left-4 right-4 grid grid-cols-4 gap-2 opacity-25 sm:grid-cols-6">
                {Array.from({ length: 12 }).map((_, n) => (
                  <div
                    key={n}
                    className="aspect-square rounded-xl border border-white/15"
                  />
                ))}
              </div>

              <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-5">
                <div className="flex flex-col gap-3">
                  <p className="text-[20px] font-normal leading-8 text-white">
                    معلومات الاتصال
                  </p>
                  <p className="text-[14px] font-normal leading-6 text-[rgba(255,255,255,0.8)]">
                    نحن هنا دائمًا لخدمتك والإجابة عن جميع استفساراتك حول نظام حل المحاسبي. تواصل معنا بسهولة عبر قنوات الاتصال المتاحة لتحصل على الدعم السريع والمعلومات التي تحتاجها، ولتبدأ رحلة أكثر تنظيمًا وكفاءة في إدارة أعمالك.
                  </p>
                </div>

                {infoLoading ? (
                  <div className="flex min-h-0 flex-1 flex-col justify-center gap-4">
                    {[1, 2, 3, 4].map((n) => (
                      <AppSkeleton key={n} type="p" customClass="!mb-0" />
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-0 flex-1 flex-col justify-center gap-5">
                    {contactRows.map((row, ri) => (
                      <div
                        key={ri}
                        className="group flex items-start gap-4 transition-colors"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[rgba(255,255,255,0.2)] transition-transform duration-200 group-hover:scale-105">
                          {row.kind === "pin" && (
                            <svg
                              width="48"
                              height="48"
                              viewBox="0 0 48 48"
                              fill="none"
                            >
                              <path
                                d="M0 10C0 4.47715 4.47715 0 10 0H38C43.5229 0 48 4.47715 48 10V38C48 43.5229 43.5228 48 38 48H10C4.47715 48 0 43.5228 0 38V10Z"
                                fill="white"
                                fillOpacity="0.2"
                              />
                              <path
                                d="M30.6666 22.3337C30.6666 26.4945 26.0508 30.8278 24.5008 32.1662C24.3564 32.2747 24.1806 32.3335 24 32.3335C23.8193 32.3335 23.6435 32.2747 23.4991 32.1662C21.9491 30.8278 17.3333 26.4945 17.3333 22.3337C17.3333 20.5655 18.0357 18.8699 19.2859 17.6196C20.5362 16.3694 22.2319 15.667 24 15.667C25.7681 15.667 27.4638 16.3694 28.714 17.6196C29.9643 18.8699 30.6666 20.5655 30.6666 22.3337Z"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M24 24.833C25.3807 24.833 26.5 23.7137 26.5 22.333C26.5 20.9523 25.3807 19.833 24 19.833C22.6193 19.833 21.5 20.9523 21.5 22.333C21.5 23.7137 22.6193 24.833 24 24.833Z"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                          {row.kind === "phone" && (
                            <svg
                              className="h-6 w-6 text-white"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V21a1 1 0 01-1 1C10.07 22 3 14.93 3 6a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                          {row.kind === "mail" && (
                            <svg
                              className="h-6 w-6 text-white"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                              <path
                                d="M22 6l-10 7L2 6"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                            </svg>
                          )}
                        </div>
                        <div className="min-w-0 flex-1 text-right">
                          <p className="text-[16px] leading-6 text-white">
                            {row.title}
                          </p>
                          <p
                            className="mt-1 text-[16px] leading-6 text-[rgba(255,255,255,0.8)]"
                            dir={row.kind === "pin" ? "rtl" : "ltr"}
                          >
                            {row.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </AppContainer>
    </AppSection>
  );
}
