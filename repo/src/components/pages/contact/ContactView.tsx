"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSkeleton from "@/components/global/AppSkeleton";
import { useWebSetting } from "@/hooks/useWebSetting";
import {
  buildContactRows,
  contactAddressText,
  contactMapEmbedUrl,
  type ContactsBlock,
} from "@/services/contact";
import { submitSupportTicket } from "@/services/support";
import { post as apiPost } from "@/lib/api";
import {
  isValidKsaMobileForApi,
  normalizeKsaMobileForApi,
} from "@/lib/ksa-phone";
import { getHighlightedParts } from "@/lib/textHighlight";
import type { UiLang } from "@/services/applications";

const contactSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن لا يقل عن حرفين"),
  companyName: z.string().optional(),
  email: z.string().email("بريد إلكتروني غير صالح"),
  phone: z
    .string()
    .min(1, "رقم الهاتف مطلوب")
    .refine((v) => isValidKsaMobileForApi(v), {
      message: "رقم الهاتف يجب أن يكون رقم سعودي صالح",
    }),
  subject: z.string().min(2, "الموضوع مطلوب"),
  message: z.string().min(5, "الرسالة قصيرة جداً"),
});

type ContactValues = z.infer<typeof contactSchema>;

const INFO_TITLE = "تواصل معنا للمزيد من المعلومات";
const INFO_TITLE_PARTS = getHighlightedParts(INFO_TITLE, [
  "للمزيد من المعلومات",
]);

export default function ContactView() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const { settings, loading: settingsLoading, fetchSettings } = useWebSetting();
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    void fetchSettings();
  }, [fetchSettings]);

  const contacts = (settings?.contacts ?? null) as ContactsBlock | null;
  const addressText = contactAddressText(contacts, lang);
  const mapEmbedUrl = useMemo(() => contactMapEmbedUrl(contacts), [contacts]);
  const contactRows = useMemo(
    () => buildContactRows(contacts, lang),
    [contacts, lang],
  );
  const infoLoading = settingsLoading && !contacts;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      companyName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    const parts = [
      values.subject ? `الموضوع: ${values.subject}` : "",
      values.companyName ? `اسم الشركة: ${values.companyName}` : "",
      values.message,
    ].filter(Boolean);
    const composedMessage = parts.join("\n\n");

    const result = await submitSupportTicket(apiPost, {
      name: values.name,
      email: values.email,
      phone: normalizeKsaMobileForApi(values.phone),
      message: composedMessage,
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
  });

  return (
    <div className="contact-page" dir="rtl">
      <AppPageHeader
        label="تواصل معنا"
        title="تواصل معنا لطرح استفساراتك أو طلب الانضمام الى نظامنا المحاسبي الان"
        highlights={["استفساراتك", "نظامنا المحاسبي"]}
        subDescription="تواصل معنا اليوم لطرح استفساراتك أو الانضمام إلى نظامنا المحاسبي، وابدأ رحلة مالية أكثر دقة وسهولة تدعم نمو أعمالك بثقة"
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          <div className="contact-wrap flex flex-col lg:flex-row gap-[clamp(2rem,4vw,60px)] items-start">
            <div className="contact-info w-full lg:w-[45%] flex flex-col gap-[clamp(20px,2vw,28px)]" data-aos="fade-up">
              <div className="flex flex-col gap-[12px]">
                <h2 className="text-[clamp(18px,1.8vw,22px)] font-bold text-[#131313] leading-[1.4]">
                  {INFO_TITLE_PARTS.map((part, i) => (
                    <span
                      key={i}
                      className={part.isHighlight ? "text-[#243A96]" : ""}
                    >
                      {part.text}
                    </span>
                  ))}
                </h2>
                <p className="text-[clamp(13px,1.11vw,15px)] font-medium text-[#4A5565] leading-[1.7]">
                  تواصل معنا الآن للحصول على المزيد من المعلومات، ودعنا نساعدك في
                  اكتشاف حلول محاسبية ذكية ترتقي بإدارة أعمالك إلى مستوى أعلى
                </p>
              </div>
                  

              {infoLoading ? (
                <div className="flex flex-col gap-3 py-2">
                  <AppSkeleton type="p" />
                  <AppSkeleton type="p" />
                  <AppSkeleton type="p" width="85%" />
                </div>
              ) : (
                <div className="flex flex-col">
                  {contactRows.map((row, idx) => (
                    <div
                      key={idx}
                      className="contact-item flex items-center justify-start gap-[16px] py-[14px] -mx-2 px-2 rounded-md transition-colors duration-200"
                    >
                      <div className="w-[32px] h-[32px] rounded-full bg-transparent border border-[#243A96] flex items-center justify-center shrink-0">
                        <ContactIcon kind={row.kind} />
                      </div>
                      <span
                        className="text-[clamp(13px,1.11vw,15px)] font-medium text-[#131313] break-all"
                        dir={row.kind === "pin" ? "rtl" : "ltr"}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {!infoLoading && !contactRows.length && addressText && (
                <div className="flex flex-col">
                  <div className="contact-item flex items-center justify-start gap-[16px] py-[14px] -mx-2 px-2 rounded-md">
                    <div className="w-[32px] h-[32px] rounded-full bg-transparent border border-[#243A96] flex items-center justify-center shrink-0">
                      <ContactIcon kind="pin" />
                    </div>
                    <span className="text-[clamp(13px,1.11vw,15px)] font-medium text-[#131313] text-start">
                      {addressText}
                    </span>
                  </div>
                </div>
              )}

              <div
                className="w-full rounded-[12px] overflow-hidden border border-[#E5E7EB] shadow-sm"
                style={{ height: 270 }}
              >
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="270"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="خريطة الموقع"
                />
              </div>
            </div>

            <div className="contact-form w-full lg:w-[55%] bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] p-[clamp(20px,2.5vw,33px)] flex flex-col gap-[24px]" data-aos="fade-up" data-aos-delay="100">
              <div className="flex flex-col gap-[8px]">
                <h2 className="text-[clamp(20px,2vw,24px)] font-bold text-[#101828]">
                  أرسل لنا رسالة
                </h2>
                <p className="text-[clamp(12px,1.2vw,16px)] text-[#4A5565] leading-[1.5]">
                  املأ النموذج وسنتواصل معك في أقرب وقت ممكن
                </p>
              </div>

              <form
                onSubmit={onSubmit}
                className="flex flex-col gap-[16px]"
                noValidate
              >
                <div className="grid grid-cols-2 gap-[16px]">
                  <FormField label="الاسم الكامل *" error={errors.name?.message}>
                    <input
                      {...register("name")}
                      type="text"
                      placeholder="أدخل اسمك الكامل"
                      dir="rtl"
                      className={inputClass(!!errors.name)}
                    />
                  </FormField>
                  <FormField label="اسم الشركة">
                    <input
                      {...register("companyName")}
                      type="text"
                      placeholder="اسم شركتك (اختياري)"
                      dir="rtl"
                      className={inputClass(false)}
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-2 gap-[16px]">
                  <FormField
                    label="البريد الإلكتروني *"
                    error={errors.email?.message}
                  >
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="email@example.com"
                      dir="ltr"
                      className={inputClass(!!errors.email)}
                    />
                  </FormField>
                  <FormField
                    label="رقم الجوال *"
                    error={errors.phone?.message}
                  >
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="5XXXXXXXX"
                      dir="ltr"
                      className={`${inputClass(!!errors.phone)} text-right`}
                    />
                  </FormField>
                </div>

                <FormField label="الموضوع *" error={errors.subject?.message}>
                  <input
                    {...register("subject")}
                    type="text"
                    placeholder="موضوع الرسالة"
                    dir="rtl"
                    className={inputClass(!!errors.subject)}
                  />
                </FormField>

                <FormField label="الرسالة *" error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    rows={6}
                    placeholder="اكتب رسالتك هنا..."
                    dir="rtl"
                    className={`w-full rounded-[8px] px-[12px] py-[8px] text-[12px] text-[#131313] placeholder-[#717182] outline-none resize-none transition-all duration-200 ${
                      errors.message
                        ? "bg-red-50 border border-red-400"
                        : "bg-[#F3F3F5] border border-transparent focus:border-[#243A96]"
                    }`}
                  />
                </FormField>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[48px] bg-[#243A96] text-white rounded-[8px] font-medium text-[clamp(14px,2vw,18px)] flex items-center justify-center gap-[8px] transition-all duration-300 hover:bg-[#1a2d7a] active:scale-[0.98] disabled:opacity-60"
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
                    <>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>إرسال الرسالة</span>
                    </>
                  )}
                </button>

                {submitSuccess && (
                  <div className="p-3 rounded-[8px] bg-green-50 text-green-700 text-[13px] font-medium text-center border border-green-200">
                    تم إرسال رسالتك بنجاح! فريقنا سيتواصل معك قريباً.
                  </div>
                )}
              </form>
            </div>
          </div>
        </AppContainer>
      </AppSection>
    </div>
  );
}

function inputClass(hasError: boolean): string {
  return `w-full h-[36px] rounded-[8px] px-[12px] py-[4px] text-[12px] text-[#131313] placeholder-[#717182] outline-none transition-all duration-200 ${
    hasError
      ? "bg-red-50 border border-red-400"
      : "bg-[#F3F3F5] border border-transparent focus:border-[#243A96]"
  }`;
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[8px]">
      <label className="text-[12px] font-medium text-[#0A0A0A]">{label}</label>
      {children}
      {error && <span className="text-[11px] text-red-500">{error}</span>}
    </div>
  );
}

function ContactIcon({
  kind,
}: {
  kind: "pin" | "phone" | "mail" | "clock";
}) {
  if (kind === "mail") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="11"
        viewBox="0 0 12 9"
        fill="none"
      >
        <path
          d="M1.125 0C0.503906 0 0 0.503906 0 1.125C0 1.47891 0.166406 1.81172 0.45 2.025L5.55 5.85C5.81719 6.04922 6.18281 6.04922 6.45 5.85L11.55 2.025C11.8336 1.81172 12 1.47891 12 1.125C12 0.503906 11.4961 0 10.875 0H1.125ZM0 2.625V7.5C0 8.32734 0.672656 9 1.5 9H10.5C11.3273 9 12 8.32734 12 7.5V2.625L6.9 6.45C6.36562 6.85078 5.63438 6.85078 5.1 6.45L0 2.625Z"
          fill="#243A96"
        />
      </svg>
    );
  }
  if (kind === "pin") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="12"
        height="16"
        viewBox="0 0 10 14"
        fill="none"
      >
        <path
          d="M5.61719 13.6854C6.95312 11.9254 10 7.65967 10 5.26362C10 2.35766 7.76042 0 5 0C2.23958 0 0 2.35766 0 5.26362C0 7.65967 3.04688 11.9254 4.38281 13.6854C4.70312 14.1049 5.29688 14.1049 5.61719 13.6854ZM5 3.50908C5.44203 3.50908 5.86595 3.69393 6.17851 4.02297C6.49107 4.35201 6.66667 4.79829 6.66667 5.26362C6.66667 5.72895 6.49107 6.17523 6.17851 6.50427C5.86595 6.83331 5.44203 7.01816 5 7.01816C4.55797 7.01816 4.13405 6.83331 3.82149 6.50427C3.50893 6.17523 3.33333 5.72895 3.33333 5.26362C3.33333 4.79829 3.50893 4.35201 3.82149 4.02297C4.13405 3.69393 4.55797 3.50908 5 3.50908Z"
          fill="#243A96"
        />
      </svg>
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 12 12"
      fill="none"
    >
      <path
        d="M3.75309 0.586265C3.56792 0.143264 3.08508 -0.0911277 2.62568 0.0331L2.49677 0.0682588C0.982623 0.480789 -0.311197 1.94808 0.0661671 3.73415C0.935746 7.83601 4.16327 11.0636 8.26505 11.9332C10.0534 12.3129 11.5184 11.0167 11.9309 9.50254L11.966 9.37362C12.0926 8.91187 11.8559 8.42902 11.4152 8.2462L9.13463 7.29691C8.74789 7.13518 8.30021 7.24769 8.03301 7.57349L7.12827 8.67982C5.48053 7.86179 4.15389 6.49294 3.39213 4.81235L4.42812 3.96854C4.75392 3.70368 4.86408 3.25599 4.7047 2.8669L3.75309 0.586265Z"
        fill="#243A96"
      />
    </svg>
  );
}
