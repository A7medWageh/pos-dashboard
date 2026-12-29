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
  type DeviceItem,
  DEVICE_POS_CATEGORY_LABEL,
  deviceContent,
  deviceDescription,
  deviceShowUrl,
  deviceTitle,
  parseDeviceShow,
  pickDeviceImage,
} from "@/services/devices";
import { useWebSetting } from "@/hooks/useWebSetting";
import { repairApplicationShortDescriptionHtml } from "@/lib/shared/short-description-html";
import { splitApplicationContentParagraphs } from "@/services/applications";
import type { UiLang } from "@/services/applications";
import {
  whatsappHrefFromContactPhone,
  type ContactsBlock,
} from "@/services/contact";

const FALLBACK_IMG = "/assets/images/pos-details.webp";
const DETAIL_HEADER_TITLE =
  "تعرّف على تفاصيل الجهاز واكتشف كيف يساهم في تبسيط عملياتك وتعزيز كفاءة أعمالك";
const DETAIL_HIGHLIGHTS = ["تفاصيل", "كفاءة أعمالك"];
const DETAIL_SUB_DESCRIPTION =
  "استكشف تفاصيل هذا الجهاز المتطور الذي صُمم بعناية ليلبي احتياجات أعمالك بكفاءة عالية، ويمنحك تحكمًا أفضل في جميع عملياتك اليومية يتيح لك الجهاز تبسيط الإجراءات المعقدة، وتقليل الوقت";

export default function DeviceDetailView() {
  const searchParams = useSearchParams();
  const slug = decodeURIComponent(String(searchParams.get("slug") ?? ""));
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [item, setItem] = useState<DeviceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const { settings } = useWebSetting();

  const purchaseWhatsappUrl = useMemo(() => {
    const contacts = settings?.contacts as ContactsBlock | null | undefined;
    return whatsappHrefFromContactPhone(contacts?.phone);
  }, [settings]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setMissing(false);
    (async () => {
      const res = await get(deviceShowUrl(slug), { omitAuthorization: true });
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
        setItem(parseDeviceShow(root.body));
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [slug, lang]);

  const descriptionHtml = useMemo(
    () =>
      item
        ? repairApplicationShortDescriptionHtml(deviceDescription(item, lang))
        : "",
    [item, lang],
  );

  const contentParagraphs = useMemo(
    () => (item ? splitApplicationContentParagraphs(deviceContent(item, lang)) : []),
    [item, lang],
  );

  const heroImage = item
    ? pickDeviceImage(item, env.baseUrl) || FALLBACK_IMG
    : FALLBACK_IMG;

  const title = item ? deviceTitle(item, lang) : "";

  useEffect(() => {
    if (!item) return;
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "الأجهزة",
          item: `${env.siteUrl}/devices`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: `${env.siteUrl}/devices/?slug=${encodeURIComponent(slug)}`,
        },
      ],
    };
    const id = "device-breadcrumb-ld";
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = id;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(jsonLd);
    return () => el?.remove();
  }, [item, slug, title]);

  if (!loading && missing) {
    return (
      <div className="py-24 text-center" dir="rtl">
        <p className="text-[#131313]/60">الجهاز غير موجود</p>
        <a href="/devices" className="mt-4 inline-block text-[#243A96]">
          العودة للأجهزة
        </a>
      </div>
    );
  }

  return (
    <div className="device-detail-page" dir="rtl">
      <AppPageHeader
        label={DEVICE_POS_CATEGORY_LABEL}
        title={DETAIL_HEADER_TITLE}
        highlights={DETAIL_HIGHLIGHTS}
        subDescription={DETAIL_SUB_DESCRIPTION}
        breadcrumb={[
          { label: "الاجهزة", to: "/devices" },
          { label: "عرض تفاصيل الجهاز" },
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
                  className="device-content flex flex-1 flex-col gap-[clamp(16px,2vw,28px)] text-start overflow-hidden max-w-full"
                  data-aos="fade-up"
                >
                  {descriptionHtml && (
                    <div
                      className="short-desc [&_span]:inline"
                      dangerouslySetInnerHTML={{ __html: descriptionHtml }}
                    />
                  )}

                  {contentParagraphs.length > 0 && (
                    <div className="device-body flex flex-col gap-4 text-start text-[clamp(13px,1.11vw,16px)] font-medium leading-[2] text-[#13131399]">
                      {contentParagraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}

                  {purchaseWhatsappUrl ? (
                    <div className="mt-[clamp(16px,2vw,32px)]">
                      <a
                        href={purchaseWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex rounded-[50px] bg-[#243A96] px-6 py-3 shadow-lg transition-colors hover:bg-[#1a2d7a]"
                      >
                        <div className="flex items-center gap-2">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/assets/images/whatsapp-outline.svg"
                            alt="WhatsApp"
                            className="h-6 w-6"
                          />
                          <span className="text-[16px] font-normal leading-tight text-white">
                            معرفة السعر والشراء
                          </span>
                        </div>
                      </a>
                    </div>
                  ) : null}
                </div>

                <div
                  className="device-img w-full flex-shrink-0 lg:w-[clamp(440px,37vw,560px)]"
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
