"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale } from "next-intl";
import toast from "react-hot-toast";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppButton from "@/components/global/AppButton";
import AppSkeleton from "@/components/global/AppSkeleton";
import { Link } from "@/i18n/navigation";
import { get as apiGet, post as apiPost } from "@/lib/api";
import { newsletterSchema, type NewsletterInput } from "@/lib/schemas";
import { requestFaqList } from "@/services/faq";
import { subscribeNewsletter } from "@/services/newsletter";
import type { UiLang } from "@/services/applications";

interface FaqRow {
  id: number;
  question: string;
  answer: string;
}

export default function HomeFaqNewsletter() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [faqItems, setFaqItems] = useState<FaqRow[]>([]);
  const [faqPending, setFaqPending] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const raw = await requestFaqList(apiGet);
      if (cancelled) return;
      const items = (raw as Array<{ id?: number; question?: Record<string, string>; answer?: Record<string, string> }>)
        .slice(0, 4)
        .map((item, i) => ({
          id: item.id ?? i,
          question: item.question?.[lang] ?? item.question?.ar ?? "",
          answer: item.answer?.[lang] ?? item.answer?.ar ?? "",
        }));
      setFaqItems(items);
      setFaqPending(false);
    })();
    return () => { cancelled = true; };
  }, [lang]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    mode: "onChange",
  });

  const onSubmit = handleSubmit(async (values) => {
    setIsSubmitting(true);
    try {
      const result = await subscribeNewsletter(apiPost, {
        email: values.email.trim(),
      });
      if (!result.ok) {
        if (result.reason === "empty") {
          toast.error("تعذر إتمام الاشتراك، حاول مرة أخرى.");
        } else if (result.reason === "api") {
          toast.error(result.message || "تعذر الاشتراك في النشرة.");
        }
        return;
      }
      toast.success(result.message);
      setSubscribeSuccess(true);
      reset();
      setTimeout(() => setSubscribeSuccess(false), 4000);
    } finally {
      setIsSubmitting(false);
    }
  });

  const emailError = errors.email?.message;

  return (
    <AppSection bg="white" py="sm">
      <AppContainer>
        <div className="flex flex-col lg:flex-row items-start justify-between gap-[clamp(1.5rem,2vw,2rem)] mb-[clamp(2.5rem,4.16vw,60px)]">
          <AppSectionHeader
            label="الاسئلة الشائعة"
            title="أشهر الاسئلة التي تواجة المستخدمين"
            highlights={["أشهر"]}
            description="الأسئلة الشائعة توفر إجابات سريعة وواضحة لأكثر استفسارات العملاء حول استخدام المنصة، طلب الخدمات، الدفع، والمتابعة"
            maxDescW="802px"
            className="flex-1"
          />
          <div className="blog-btn-all flex-shrink-0 self-center lg:self-start lg:mt-2" data-aos="fade-left">
            <AppButton variant="outlined" href="/faq">
              شوف الكل
            </AppButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(2.5rem,9.37vw,10rem)] items-start">
          <div className="newsletter-col flex flex-col gap-[clamp(14px,1.38vw,20px)]" data-aos="fade-up">
            <div className="flex flex-col gap-[10px] text-right">
              <h3 className="text-[clamp(16px,1.38vw,20px)] font-semibold text-[#131313] leading-[1.2] tracking-[-0.2px]">
                خلك متابع، ولا يفوتك اي معلومة او شيء مننا
              </h3>
              <p className="text-[clamp(13px,1.11vw,16px)] text-[#898989] leading-[1.6]">
                اشترك في النشرة الإخبارية المنتظمة لدينا للحصول على الأخبار والرؤى وإصدارات المنتجات الجديدة والمزيد.
              </p>
            </div>

            <form
              className="flex flex-col gap-[10px] w-full"
              onSubmit={onSubmit}
              noValidate
            >
              <div className="flex gap-[clamp(8px,1.11vw,14px)] w-full">
                <div
                  className={`flex-1 border rounded-[8px] flex items-center gap-[8px] px-[clamp(10px,1.1vw,14px)] h-[42px] bg-white transition-all duration-200 min-w-0 ${
                    emailError
                      ? "border-red-400 bg-red-50"
                      : "border-[rgba(19,19,19,0.2)] focus-within:border-[#243A96]"
                  }`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={`flex-shrink-0 transition-colors ${
                      emailError ? "text-red-400" : "text-[#131313]"
                    }`}
                  >
                    <path
                      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 6l-10 7L2 6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="أدخل عنوان البريد الإلكتروني"
                    className="flex-1 text-[clamp(11px,0.83vw,13px)] text-[#131313] bg-transparent outline-none text-right placeholder:text-[rgba(19,19,19,0.4)] min-w-0"
                    dir="rtl"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || subscribeSuccess}
                  className="bg-[#243A96] text-white text-[clamp(12px,0.97vw,14px)] font-medium px-[clamp(14px,1.66vw,24px)] h-[42px] rounded-[8px] whitespace-nowrap transition-all duration-300 hover:bg-[#1a2d7a] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2 flex-shrink-0"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="white"
                        strokeWidth="3"
                        strokeDasharray="30 70"
                      />
                    </svg>
                  ) : subscribeSuccess ? (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 6L9 17L4 12"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : null}
                  {subscribeSuccess ? "تم!" : "اشترك"}
                </button>
              </div>

              {emailError && (
                <p className="text-[12px] text-red-500 leading-[1.5] text-right flex items-center gap-1">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M12 8v4M12 16h.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  {emailError}
                </p>
              )}

              <p className="text-[clamp(10px,0.83vw,12px)] text-[#131313] leading-[1.6] text-right">
                من خلال الاشتراك فإنك توافق على{" "}
                <Link
                  href="/privacy"
                  className="text-[#243A96] underline hover:no-underline"
                >
                  سياسة الخصوصية
                </Link>{" "}
                الخاصة بنا
              </p>
            </form>
          </div>

          <div className="faq-col flex flex-col gap-[clamp(16px,2.08vw,30px)]" data-aos="fade-up" data-aos-delay="100">
            <div className="flex flex-col gap-[10px]">
              <h3 className="text-[clamp(16px,1.38vw,20px)] font-semibold text-[#131313] leading-[1.2] tracking-[-0.2px]">
                الاسئلة الشائعة حول نظامنا المحاسبي !
              </h3>
              <p className="text-[clamp(13px,1.11vw,16px)] font-medium text-[#131313] leading-[1.6]">
                هل لديك أسئلة حول المجالي المحاسبي ؟ فريقنا جاهز للإجابة! إليك بعض الأسئلة الشائعة
              </p>
            </div>

            {faqPending ? (
              <div className="flex flex-col gap-[12px]">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="py-[10px] border-b border-[#13131315]">
                    <AppSkeleton type="header" width={`${60 + n * 5}%`} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col">
                {faqItems.map((item, i) => (
                  <div key={item.id}>
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-[clamp(10px,1vw,14px)] gap-[12px] cursor-pointer select-none border-b border-[#13131315] hover:bg-[#F3F5F9]/40 -mx-2 px-2 rounded-sm transition-colors"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      aria-expanded={openFaq === i}
                    >
                      <span className="text-[clamp(13px,1.11vw,15px)] font-medium text-[#131313] leading-[1.6] text-right flex-1">
                        {item.question}
                      </span>
                      <div
                        className={`w-[22px] h-[22px] flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                          openFaq === i ? "-rotate-90" : "rotate-90"
                        }`}
                      >
                        <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                          <path
                            d="M7 1L1 7L7 13"
                            stroke="#243A96"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </button>
                    {openFaq === i && (
                      <div
                        className="py-[10px] text-[clamp(12px,0.97vw,14px)] text-[#4A5565] leading-[1.7] text-right border-b border-[#13131315] pr-2"
                        dangerouslySetInnerHTML={{ __html: item.answer }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </AppContainer>
    </AppSection>
  );
}
