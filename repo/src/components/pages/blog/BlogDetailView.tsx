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
  type BlogItem,
  blogContent,
  blogDescriptionRaw,
  blogShortDescription,
  blogShowUrl,
  blogTitle,
  parseBlogShow,
  pickBlogImage,
} from "@/services/blog";
import { repairApplicationShortDescriptionHtml } from "@/lib/shared/short-description-html";
import { stripHtml } from "@/lib/shared/text";
import { splitApplicationContentParagraphs, type UiLang } from "@/services/applications";

const FALLBACK_IMG = "/assets/images/blog-1.webp";
const DETAIL_TITLE =
  "يغطي نظامنا المحاسبي جميع مجالات الأعمال، من إدارة الحسابات والمبيعات والمشتريات";
const DETAIL_HIGHLIGHTS = ["مجالات الأعمال"];
const FALLBACK_SUB_DESCRIPTION =
  "نظامنا المحاسبي يدعم جميع القطاعات والأحجام، ويوفر أدوات متقدمة لإدارة الحسابات، الفواتير، الرواتب، المخزون والتقارير المالية بشكل دقيق وفعال.";

export default function BlogDetailView() {
  const searchParams = useSearchParams();
  const slug = decodeURIComponent(String(searchParams.get("slug") ?? ""));
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [item, setItem] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setMissing(false);
    (async () => {
      const res = await get(blogShowUrl(slug), { omitAuthorization: true });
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
        setItem(parseBlogShow(root.body));
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [slug, lang]);

  const title = item ? blogTitle(item, lang) : "";
  const shortDescHtml = useMemo(
    () =>
      item ? repairApplicationShortDescriptionHtml(blogDescriptionRaw(item, lang)) : "",
    [item, lang],
  );
  const extraParagraphs = useMemo(
    () => (item ? splitApplicationContentParagraphs(blogContent(item, lang) ?? "") : []),
    [item, lang],
  );
  const heroImage = item ? pickBlogImage(item, env.baseUrl) || FALLBACK_IMG : FALLBACK_IMG;

  const plainShort = item ? stripHtml(blogShortDescription(item, lang)).trim() : "";
  const plainDesc = item ? stripHtml(blogDescriptionRaw(item, lang)).trim() : "";
  const headerSubDesc = plainShort
    ? plainShort
    : plainDesc
      ? plainDesc.slice(0, 280) + (plainDesc.length > 280 ? "…" : "")
      : FALLBACK_SUB_DESCRIPTION;

  useEffect(() => {
    if (!item) return;
    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      image: heroImage ? [heroImage] : undefined,
      datePublished: item.created_at,
      dateModified: item.created_at,
      description: plainShort || plainDesc || undefined,
      mainEntityOfPage: `${env.siteUrl}/blog/?slug=${encodeURIComponent(slug)}`,
    };
    const breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "المدونة",
          item: `${env.siteUrl}/blog`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: `${env.siteUrl}/blog/?slug=${encodeURIComponent(slug)}`,
        },
      ],
    };
    const inject = (id: string, data: object) => {
      let el = document.getElementById(id) as HTMLScriptElement | null;
      if (!el) {
        el = document.createElement("script");
        el.id = id;
        el.type = "application/ld+json";
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data);
    };
    inject("blog-article-ld", articleJsonLd);
    inject("blog-breadcrumb-ld", breadcrumbJsonLd);
    return () => {
      document.getElementById("blog-article-ld")?.remove();
      document.getElementById("blog-breadcrumb-ld")?.remove();
    };
  }, [item, slug, title, heroImage, plainShort, plainDesc]);

  if (!loading && missing) {
    return (
      <div className="py-24 text-center" dir="rtl">
        <p className="text-[#131313]/60">المقال غير موجود</p>
        <a href="/blog" className="mt-4 inline-block text-[#243A96]">
          العودة للمدونة
        </a>
      </div>
    );
  }

  return (
    <div className="blog-detail-page" dir="rtl">
      <AppPageHeader
        label={title || "..."}
        title={DETAIL_TITLE}
        highlights={DETAIL_HIGHLIGHTS}
        subDescription={"نظامنا المحاسبي يدعم جميع القطاعات والأحجام، ويوفر أدوات متقدمة لإدارة الحسابات، الفواتير، الرواتب، المخزون والتقارير المالية بشكل دقيق وفعال. يتيح لك متابعة العمليات المالية بسهولة"}
        breadcrumb={[
          { label: "المدونة", to: "/blog" },
          { label: "عرض تفاصيل المدونة" },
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
                  className="blog-content flex flex-1 flex-col gap-[clamp(16px,2vw,28px)] text-start overflow-hidden max-w-full"
                  data-aos="fade-up"
                >
                  {shortDescHtml && (
                    <div
                      className="short-desc [&_span]:inline"
                      dangerouslySetInnerHTML={{ __html: shortDescHtml }}
                    />
                  )}
                  {extraParagraphs.length > 0 && (
                    <div className="blog-body flex flex-col gap-4 text-start text-[clamp(13px,1.11vw,16px)] font-medium leading-[2] text-[#13131399]">
                      {extraParagraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className="blog-img w-full flex-shrink-0 lg:w-[clamp(440px,37vw,560px)]"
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
