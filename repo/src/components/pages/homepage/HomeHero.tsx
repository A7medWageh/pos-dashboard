"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppButton from "@/components/global/AppButton";
import { useAuthStore } from "@/stores/auth";
import { getHighlightedParts } from "@/lib/textHighlight";
import { env } from "@/lib/env";
import { repairApplicationShortDescriptionHtml } from "@/services/applications";
import {
  firstLargeBannerSrc,
  pickWebSettingLangField,
} from "@/services/web-settings";
import type { WebSettingsHomeHeader } from "@/services/web-settings";
import type { UiLang } from "@/services/applications";

const DEFAULT_HERO_IMG = "/assets/images/hero-bg.webp";

// Partner logos live in HomePartners only (avoids duplicate partners API on homepage).
// Re-enable here only with a shared cache / lazy fetch — do not call requestAllPartnersList again.

interface HomeHeroProps {
  initialHeader?: WebSettingsHomeHeader | null;
}

/**
 * Above-the-fold hero: no AOS — content must paint immediately for LCP / Speed Index.
 * Decorative shapes and copy stay static; below-fold sections keep AOS elsewhere.
 */
export default function HomeHero({ initialHeader = null }: HomeHeroProps) {
  const t = useTranslations("home.hero");
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const { isAuthenticated, user } = useAuthStore();

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const header = initialHeader;

  const displayLabel = useMemo(() => {
    return (
      pickWebSettingLangField(header?.translation?.label, lang) ||
      `${header?.label ?? ""}`.trim() ||
      t("label")
    );
  }, [header, lang, t]);

  const displayDescription = useMemo(() => {
    return (
      pickWebSettingLangField(header?.translation?.description, lang) ||
      `${header?.description ?? ""}`.trim() ||
      t("description")
    );
  }, [header, lang, t]);

  const heroTitleHtml = useMemo(() => {
    const raw =
      pickWebSettingLangField(header?.translation?.title, lang) ||
      `${header?.title ?? ""}`.trim();
    return repairApplicationShortDescriptionHtml(raw).trim();
  }, [header, lang]);

  const fallbackTitleParts = useMemo(
    () =>
      getHighlightedParts(t("title"), [
        "حل المحاسبي",
        "التدفقات النقدية",
      ]),
    [t],
  );

  const heroBannerSrc = useMemo(
    () => firstLargeBannerSrc(header, env.baseUrl, DEFAULT_HERO_IMG),
    [header],
  );

  const hasActiveSubscription = useMemo(() => {
    if (!isAuthenticated) return false;
    const title = `${user?.subscription_package_title ?? ""}`.trim();
    if (title.length > 0) return true;
    const sub = Number(user?.subscription_status);
    if (!Number.isFinite(sub)) return false;
    return sub !== 0;
  }, [isAuthenticated, user]);

  const showHeroCtas = !hasActiveSubscription;
  const heroPrimaryHref = isAuthenticated ? "/profile" : "/register";
  const heroSecondaryHref = "/subscribe";
  const heroPrimaryLabel = isAuthenticated ? t("profileBtn") : t("primaryBtn");
  const heroSecondaryLabel = t("secondaryBtn");

  return (
    <AppSection bg="none" py="md">
      <div className="absolute inset-0 bg-[#6C97C50D] pointer-events-none" />

      <div className="absolute top-0 right-0 h-full w-1/3 pointer-events-none hidden md:block">
        <div className="header-shape absolute top-0 right-0 w-[200px] h-[200px]">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <path
              d="M200 97.1722C200 153.962 153.962 200 97.1722 200H0V0H102.828C156.495 0 200 43.5055 200 97.1722Z"
              fill="white"
              fillOpacity="0.8"
            />
          </svg>
        </div>
        <div className="header-shape absolute top-0 right-[200px] w-[200px] h-[200px]">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <rect width="200" height="200" rx="100" fill="white" fillOpacity="0.8" />
          </svg>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-full w-1/3 pointer-events-none hidden md:block">
        <div className="header-shape absolute bottom-0 left-0 w-[150px] h-[150px]">
          <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
            <rect width="150" height="150" rx="100" fill="white" fillOpacity="0.8" />
          </svg>
        </div>
        <div className="header-shape absolute bottom-0 left-[150px] w-[150px] h-[150px]">
          <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
            <path
              d="M150 72.8792C150 115.472 115.472 150 72.8792 150H0V0H77.1208C117.371 0 150 32.6291 150 72.8792Z"
              fill="white"
              fillOpacity="0.8"
            />
          </svg>
        </div>
      </div>

      <AppContainer>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-[clamp(40px,5.55vw,80px)]">
          <div className="hero-content flex-1 order-1 text-start lg:max-w-[920px] flex flex-col gap-[clamp(16px,1.66vw,24px)]">
            <div className="hero-label-wrap">
              <span className="inline-flex items-center bg-[#F4F5F9] text-[#243A96] px-[clamp(12px,1.38vw,20px)] py-[clamp(6px,0.55vw,10px)] rounded-[30px] text-[clamp(12px,1vw,16px)] font-semibold">
                {displayLabel}
              </span>
            </div>

            {heroTitleHtml ? (
              <div
                className="hero-title text-[clamp(24px,2.5vw,38px)] font-bold text-[#131313] leading-[1.3] [&_h2]:text-[clamp(24px,2.22vw,30px)] [&_span]:inline"
                role="heading"
                aria-level={1}
                dangerouslySetInnerHTML={{ __html: heroTitleHtml }}
              />
            ) : (
              <h1 className="hero-title text-[clamp(24px,2.5vw,38px)] font-bold text-[#131313] leading-[1.3]">
                {fallbackTitleParts.map((part, i) => (
                  <span
                    key={i}
                    className={part.isHighlight ? "text-[#243A96]" : undefined}
                  >
                    {part.text}
                  </span>
                ))}
              </h1>
            )}

            <p className="hero-desc text-[clamp(14px,1.11vw,18px)] text-[#131313] font-medium leading-relaxed max-w-[650px]">
              {displayDescription}
            </p>

            {hydrated && showHeroCtas && (
              <div className="hero-btns flex flex-wrap items-center gap-4">
                <AppButton variant="filled" size="md" href={heroPrimaryHref}>
                  {heroPrimaryLabel}
                </AppButton>
                <AppButton variant="ghost" size="md" href={heroSecondaryHref}>
                  {heroSecondaryLabel}
                </AppButton>
              </div>
            )}
          </div>

          <div className="hero-image-wrapper flex-1 order-1 lg:order-2 w-full max-w-[700px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroBannerSrc}
              alt={displayLabel}
              className="w-full h-auto"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </AppContainer>
    </AppSection>
  );
}
