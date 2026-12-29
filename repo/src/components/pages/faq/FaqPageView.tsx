"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { FaqGridSkeleton } from "@/components/skeletons/PageSkeletons";
import { get } from "@/lib/api";
import { FAQ_LIST_PATH, parseFaqListBody } from "@/services/faq";
import type { UiLang } from "@/services/applications";
import { stripHtml } from "@/lib/shared/text";

interface FaqItem {
  id: number;
  question: { ar?: string; en?: string };
  answer: { ar?: string; en?: string };
}

export default function FaqPageView() {
  const t = useTranslations("faq");
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await get(FAQ_LIST_PATH, { omitAuthorization: true });
      if (cancelled) return;
      setFaqs((parseFaqListBody(res.data) as FaqItem[]) ?? []);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const faqJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question[lang] ?? faq.question.ar ?? "",
        acceptedAnswer: {
          "@type": "Answer",
          text: stripHtml(faq.answer[lang] ?? faq.answer.ar ?? ""),
        },
      })),
    }),
    [faqs, lang],
  );

  useEffect(() => {
    if (!faqs.length) return;
    const id = "faq-json-ld";
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = id;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(faqJsonLd);
    return () => {
      el?.remove();
    };
  }, [faqJsonLd, faqs.length]);

  return (
    <div className="faq-page overflow-x-hidden pb-20" dir="rtl">
      <AppPageHeader
        label={t("label")}
        title={t("title")}
        highlights={["أهم الاستفسارات", "فهم خدماتنا"]}
        subDescription={t("subDescription")}
      />

      <section className="faq-content pt-[50px]">
        <div className="mx-auto max-w-[1920px] px-[clamp(1.25rem,5vw,100px)]">
          <AppSectionHeader
            title={t("sectionTitle")}
            highlights="إجابات سريعة"
            description={t("sectionSubDescription")}
          />

          {loading ? (
            <FaqGridSkeleton />
          ) : faqs.length > 0 ? (
            <div className="faq-grid mt-[32px] grid grid-cols-1 items-start gap-x-[20px] lg:grid-cols-2">
              {faqs.map((faq, index) => (
                <div key={faq.id} data-aos="fade-up" data-aos-delay={index * 50}>
                  <FaqAccordion
                    question={faq.question[lang] ?? faq.question.ar ?? ""}
                    answer={faq.answer[lang] ?? faq.answer.ar ?? ""}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-[#131313]/40">{t("noData")}</div>
          )}
        </div>
      </section>
    </div>
  );
}
