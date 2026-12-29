"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import { DetailContentSkeleton } from "@/components/skeletons/PageSkeletons";
import { get } from "@/lib/api";
import { env } from "@/lib/env";
import {
  type AppItem,
  appContent,
  appDescription,
  applicationsShowUrl,
  appTitle,
  parseApplicationShow,
  pickAppImage,
  splitApplicationContentParagraphs,
  type UiLang,
} from "@/services/applications";
import { repairApplicationShortDescriptionHtml } from "@/lib/shared/short-description-html";

const FALLBACK_IMG = "/assets/images/noon-details.webp";
const DETAIL_TITLE =
  "تعرّف على تفاصيل التطبيق واكتشف كيف يساهم في تبسيط عملياتك وتعزيز كفاءة أعمالك";
const DETAIL_HIGHLIGHTS = ["تفاصيل", "كفاءة "];
const DETAIL_SUB_DESCRIPTION =
  "نظرة على إمكانيات التطبيق وطريقة التكامل مع نظام حل المحاسبي، وكيف يدعم سير عملك اليومي.";

export default function AppDetailView() {
  const searchParams = useSearchParams();
  const id = decodeURIComponent(String(searchParams.get("id") ?? ""));
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [item, setItem] = useState<AppItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setMissing(false);
    (async () => {
      const res = await get(applicationsShowUrl(id), { omitAuthorization: true });
      if (cancelled) return;
      if (res.error || res.data == null) {
        setMissing(true);
        setItem(null);
        setLoading(false);
        return;
      }
      const root = res.data as { status?: boolean; body?: unknown };
      if (!root.status || root.body == null) {
        setMissing(true);
        setItem(null);
      } else {
        setItem(parseApplicationShow(root.body));
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [id, lang]);

  const title = item ? appTitle(item, lang) : "";
  const shortDescHtml = useMemo(
    () =>
      item ? repairApplicationShortDescriptionHtml(appDescription(item, lang)) : "",
    [item, lang],
  );
  const contentParagraphs = useMemo(
    () => (item ? splitApplicationContentParagraphs(appContent(item, lang)) : []),
    [item, lang],
  );
  const heroImage = item ? pickAppImage(item, env.baseUrl) || FALLBACK_IMG : FALLBACK_IMG;

  useEffect(() => {
    if (!item) return;
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "التطبيقات",
          item: `${env.siteUrl}/apps`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: `${env.siteUrl}/apps/?id=${encodeURIComponent(id)}`,
        },
      ],
    };
    const elId = "app-breadcrumb-ld";
    let el = document.getElementById(elId) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = elId;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(jsonLd);
    return () => el?.remove();
  }, [item, id, title]);

  if (!loading && missing) {
    return (
      <div className="py-24 text-center" dir="rtl">
        <p className="text-[#131313]/60">التطبيق غير موجود</p>
        <a href="/apps" className="mt-4 inline-block text-[#243A96]">
          العودة للتطبيقات
        </a>
      </div>
    );
  }

  return (
    <div className="app-detail-page" dir="rtl">
      <AppPageHeader
        label={title || "..."}
        title={DETAIL_TITLE}
        highlights={DETAIL_HIGHLIGHTS}
        subDescription={DETAIL_SUB_DESCRIPTION}
        breadcrumb={[
          { label: "التطبيقات", to: "/apps" },
          { label: "عرض تفاصيل التطبيق" },
        ]}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {loading ? (
            <DetailContentSkeleton />
          ) : item ? (
            <div className="flex flex-col gap-[clamp(40px,5vw,80px)]">
              <div className="flex flex-col items-start gap-[clamp(2rem,5vw,80px)] lg:flex-row">
                <div
                  className="app-content flex flex-1 flex-col gap-[clamp(16px,2vw,28px)] text-start overflow-hidden max-w-full"
                  data-aos="fade-up"
                >
                  {shortDescHtml && (
                    <div
                      className="short-desc [&_span]:inline"
                      dangerouslySetInnerHTML={{ __html: shortDescHtml }}
                    />
                  )}
                  {contentParagraphs.length > 0 && (
                    <div className="app-body flex flex-col gap-4 text-start text-[clamp(13px,1.11vw,16px)] font-medium leading-[2] text-[#13131399]">
                      {contentParagraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className="app-img w-full flex-shrink-0 lg:w-[clamp(440px,37vw,560px)]"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="relative aspect-[520/433] w-full">
                    <div className="absolute right-0 top-0 h-[88%] w-[90%] rounded-[20px] bg-[#243A96]/10" />
                    <div className="absolute bottom-0 left-0 h-[88%] w-[90%] rounded-[20px] bg-[#f6f6f6]" />
                    <div className="absolute right-[4.2%] top-[5%] flex h-[90%] w-[91.5%] items-center justify-center overflow-hidden rounded-[20px] bg-transparent">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={heroImage}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </AppContainer>
      </AppSection>
    </div>
  );
}
