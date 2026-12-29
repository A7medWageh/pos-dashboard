"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getHighlightedParts } from "@/lib/textHighlight";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppButton from "@/components/global/AppButton";
import { useWebSetting } from "@/hooks/useWebSetting";
import { env } from "@/lib/env";
import { repairApplicationShortDescriptionHtml } from "@/lib/shared/short-description-html";
import { extractAboutPage } from "@/services/web-settings";
import type { UiLang } from "@/services/applications";

const DEFAULT_ABOUT_IMG = "/assets/images/home-about-bg.webp";

/** قسم من نحن بالرئيسية: بدون استايل الـ H2 المدمج من المساعد */
const HOME_ABOUT_HTML_OPTS = { h2Style: false } as const;

export default function HomeAbout() {
  const t = useTranslations("home.about");
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const boxHighlights = locale === "ar" ? ["نظام حل المحاسبي", "الدقة، السرعة، والثقة"] : ["7L"];

  const { settings } = useWebSetting();
  const body = settings as Record<string, unknown> | undefined;
  const aboutPage = useMemo(
    () => extractAboutPage(body, lang, env.baseUrl),
    [body, lang],
  );

  const hasAboutPageImage = useMemo(() => {
    const raw = body?.about_page;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return false;
    const im = (raw as Record<string, unknown>).image;
    return typeof im === "string" && im.trim().length > 0;
  }, [body?.about_page]);

  const stackImageSrc =
    hasAboutPageImage && aboutPage?.heroImage
      ? aboutPage.heroImage
      : DEFAULT_ABOUT_IMG;

  const successTitleHtml = useMemo(() => {
    const raw = aboutPage?.successTitle?.trim();
    if (!raw) return null;
    return repairApplicationShortDescriptionHtml(raw, HOME_ABOUT_HTML_OPTS);
  }, [aboutPage?.successTitle]);

  const successDescriptionHtml = useMemo(() => {
    const raw = aboutPage?.successDescription?.trim();
    if (!raw) return null;
    return repairApplicationShortDescriptionHtml(raw, HOME_ABOUT_HTML_OPTS);
  }, [aboutPage?.successDescription]);

  const valuesTitleHtml = useMemo(() => {
    const raw = aboutPage?.valuesTitle?.trim();
    if (!raw) return null;
    return repairApplicationShortDescriptionHtml(raw, HOME_ABOUT_HTML_OPTS);
  }, [aboutPage?.valuesTitle]);

  const valuesDescriptionHtml = useMemo(() => {
    const raw = aboutPage?.valuesDescription?.trim();
    if (!raw) return null;
    return repairApplicationShortDescriptionHtml(raw, HOME_ABOUT_HTML_OPTS);
  }, [aboutPage?.valuesDescription]);

  const boxTitleParts = getHighlightedParts(t("boxTitle"), boxHighlights);

  return (
    <AppSection
      bg="light"
      py="lg"
      className="home-about"
      style={{
        background:
          "linear-gradient(135deg, rgba(249, 250, 251, 0.1) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(100, 204, 197, 0.1) 100%)",
        marginBottom: 30,
      }}
    >
      <AppContainer>
        <div className="flex flex-col lg:flex-row items-center gap-[clamp(40px,6vw,100px)]">
          <div className="about-images flex-1 relative order-1 w-full max-w-[650px]">
            <div className="relative w-full aspect-[1.1] flex items-center justify-center">
              <div className="absolute top-[5%] left-[5%] w-[85%] h-[85%] rounded-[30px] z-[1] shadow-lg overflow-hidden reveal-img" data-aos="zoom-in" data-aos-delay="100">
                <img src={stackImageSrc} alt="" className="w-full h-full object-cover opacity-20" />
              </div>
              <div className="absolute top-[10%] left-[10%] w-[85%] h-[85%] rounded-[30px] z-[2] shadow-xl overflow-hidden reveal-img" data-aos="zoom-in" data-aos-delay="200">
                <img src={stackImageSrc} alt="" className="w-full h-full object-cover opacity-40" />
              </div>
              <div className="absolute top-[15%] left-[15%] w-[85%] h-[85%] rounded-[30px] z-[3] shadow-2xl overflow-hidden reveal-img" data-aos="zoom-in" data-aos-delay="300">
                <img src={stackImageSrc} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="about-content flex-1 text-right order-2 flex flex-col gap-[clamp(20px,2.08vw,30px)]">
            {aboutPage ? (
              <div className="flex flex-col gap-[clamp(10px,1.1vw,14px)] text-right items-start max-w-[802px]">
                <div data-aos="fade-up" data-aos-delay="100">
                  <span className="inline-block bg-[#F3F5F9] text-[#243A96] text-[clamp(12px,0.97vw,14px)] font-normal px-[16px] py-[7px] rounded-full leading-none">
                    {t("label")}
                  </span>
                </div>
                {successTitleHtml ? (
                  <div
                    className="text-[#131313] leading-[1.35] font-medium text-[clamp(20px,2.22vw,28px)] [&_a]:text-[#243A96] [&_a]:underline"
                    data-aos="fade-up"
                    data-aos-delay="200"
                    dangerouslySetInnerHTML={{ __html: successTitleHtml }}
                  />
                ) : (
                  <h2
                    className="text-[#131313] leading-[1.35] font-medium text-[clamp(20px,2.22vw,28px)]"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    {getHighlightedParts(t("title"), locale === "ar" ? ["نظام حل المحاسبي"] : ["7L"]).map((part, i) => (
                      <span key={i} className={part.isHighlight ? "text-[#243A96]" : ""}>
                        {part.text}
                      </span>
                    ))}
                  </h2>
                )}
                {successDescriptionHtml ? (
                  <div
                    className="text-[clamp(13px,1.11vw,16px)] text-[#131313]/50 leading-[1.7] max-w-[802px] [&_a]:text-[#243A96] [&_a]:underline"
                    data-aos="fade-up"
                    data-aos-delay="300"
                    dangerouslySetInnerHTML={{ __html: successDescriptionHtml }}
                  />
                ) : (
                  <p
                    className="text-[clamp(13px,1.11vw,16px)] text-[#131313]/50 leading-[1.7] max-w-[802px]"
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    {t("description")}
                  </p>
                )}
              </div>
            ) : (
              <AppSectionHeader
                label={t("label")}
                title={t("title")}
                highlights={locale === "ar" ? ["نظام حل المحاسبي"] : ["7L"]}
                description={t("description")}
                className="max-w-[802px]"
              />
            )}

            <div className="relative bg-[#F4F5F9] rounded-[24px] p-8 border-r-[6px] border-[#243A96] reveal-item" data-aos="fade-up" data-aos-delay="100">
              {valuesTitleHtml ? (
                <div
                  className="text-[clamp(16px,1.2vw,19px)] font-semibold text-[#131313] mb-4 leading-relaxed [&_a]:text-[#243A96] [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: valuesTitleHtml }}
                />
              ) : (
                <h3 className="text-[clamp(16px,1.2vw,19px)] font-semibold text-[#131313] mb-4 leading-relaxed">
                  {boxTitleParts.map((part, i) => (
                    <span key={i} className={part.isHighlight ? "text-[#243A96]" : ""}>
                      {part.text}
                    </span>
                  ))}
                </h3>
              )}
              {valuesDescriptionHtml ? (
                <div
                  className="text-[clamp(13px,1vw,16px)] text-[#131313] leading-[1.8] [&_a]:text-[#243A96] [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: valuesDescriptionHtml }}
                />
              ) : (
                <p className="text-[clamp(13px,1vw,16px)] text-[#131313] leading-[1.8]">
                  {t("boxDescription")}
                </p>
              )}
            </div>

            <div className="reveal-item" data-aos="fade-up" data-aos-delay="200">
              <AppButton href="/about" variant="ghost">
                {t("moreBtn")}
              </AppButton>
            </div>
          </div>
        </div>
      </AppContainer>
    </AppSection>
  );
}
