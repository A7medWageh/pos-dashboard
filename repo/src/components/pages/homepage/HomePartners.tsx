"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import { get as apiGet } from "@/lib/api";
import { env } from "@/lib/env";
import {
  isHttpUrl,
  type PartnerCardView,
  requestAllPartnersList,
  toPartnerCard,
} from "@/services/partners";
import type { UiLang } from "@/services/applications";

const FALLBACK_LOGO = "/assets/images/partener-1.webp";

function PartnerNavArrow({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      width="8"
      height="14"
      viewBox="0 0 8 14"
      fill="none"
      aria-hidden
      className={direction === "next" ? "rotate-180" : undefined}
    >
      <path
        d="M6.5 1L1 7L6.5 13"
        stroke="#243A96"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PartnerLogoCard({
  partner,
  animationIndex = 0,
}: {
  partner: PartnerCardView;
  animationIndex?: number;
}) {
  const cardClass =
    "partner-logo-card flex h-full w-full items-center justify-center rounded-[16px] border border-[#F1F1F1] bg-white p-[clamp(16px,2vw,24px)] shadow-[0_0_2px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(36,58,150,0.08)]";

  const aosProps = {
    "data-aos": "zoom-in",
    "data-aos-delay": animationIndex * 100,
  };

  const content = (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={partner.logoUrl}
      alt={partner.name}
      className="max-h-[clamp(48px,5vw,72px)] max-w-full object-contain"
      loading="lazy"
    />
  );

  if (isHttpUrl(partner.href)) {
    return (
      <a
        href={partner.href.trim()}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
        {...aosProps}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={cardClass} {...aosProps}>
      {content}
    </div>
  );
}

export default function HomePartners() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [partners, setPartners] = useState<PartnerCardView[]>([]);
  const [loading, setLoading] = useState(true);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const rows = await requestAllPartnersList(apiGet);
      if (cancelled) return;
      if (rows.length) {
        const active = rows.filter((r) => r.is_active !== false);
        active.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setPartners(
          active.map((row) =>
            toPartnerCard(row, lang, env.baseUrl, FALLBACK_LOGO),
          ),
        );
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  useEffect(() => {
    if (!swiper || !prevRef.current || !nextRef.current) return;
    const nav = swiper.params.navigation;
    if (nav && typeof nav === "object") {
      nav.prevEl = prevRef.current;
      nav.nextEl = nextRef.current;
      swiper.navigation.destroy();
      swiper.navigation.init();
      swiper.navigation.update();
    }
  }, [swiper, partners.length]);

  return (
    <AppSection
      className="home-partners relative overflow-hidden"
      bg="white"
      py="sm"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(42vw,320px)] opacity-60"
        aria-hidden
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 220C240 180 360 260 600 210C840 160 960 280 1200 230C1320 205 1380 195 1440 200V320H0V220Z"
            fill="rgba(36, 58, 150, 0.04)"
          />
          <path
            d="M0 250C280 210 420 290 720 240C980 200 1140 270 1440 245V320H0V250Z"
            fill="rgba(36, 58, 150, 0.03)"
          />
        </svg>
      </div>

      <AppContainer>
        <div className="mb-[clamp(32px,4vw,52px)] flex flex-col items-center text-center">
          <AppSectionHeader
            label="شركاء النجاح"
            title={"شركاء النجاح… معاً نصنع الحلول، ومع\u200Bاً نحقق النجاح"}
            highlights={["معاً"]}
            description="نؤمن بأن النجاح الحقيقي يُصنع بالشراكة، ونحوّل الطموحات إلى حلول رقمية تقود النمو والاستدامة"
            align="center"
            maxDescW="720px"
          />
        </div>

        {loading ? (
          <div className="mx-auto flex max-w-[1040px] items-center justify-center gap-[clamp(12px,2vw,24px)] px-[52px]">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="aspect-square w-full max-w-[196px] animate-pulse rounded-[16px] border border-[#F1F1F1] bg-[#F7FAFC]"
              />
            ))}
          </div>
        ) : partners.length === 0 ? (
          <p className="text-center text-[14px] text-[#131313]/50">
            لا يوجد شركاء معروضون حالياً.
          </p>
        ) : (
          <div className="partners-slider-wrap relative mx-auto max-w-[min(100%,1040px)] px-[clamp(68px,7.5vw,92px)]">
            <button
              ref={prevRef}
              type="button"
              className="partners-nav-btn partners-nav-prev absolute top-1/2 left-[10px] z-20 flex size-[clamp(36px,4vw,44px)] -translate-y-1/2 items-center justify-center rounded-full bg-white transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="الشريك السابق"
            >
              <PartnerNavArrow direction="prev" />
            </button>

            <button
              ref={nextRef}
              type="button"
              className="partners-nav-btn partners-nav-next absolute top-1/2 right-[10px] z-20 flex size-[clamp(36px,4vw,44px)] -translate-y-1/2 items-center justify-center rounded-full bg-white transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="الشريك التالي"
            >
              <PartnerNavArrow direction="next" />
            </button>

            <Swiper
              className="partners-slider pb-12!"
              modules={[Navigation, Pagination, Autoplay]}
              onSwiper={setSwiper}
              slidesPerView={1.35}
              spaceBetween={16}
              centeredSlides={false}
              loop={partners.length > 4}
              autoplay={
                partners.length > 4
                  ? { delay: 4500, disableOnInteraction: false }
                  : false
              }
              pagination={{
                clickable: true,
                el: ".partners-pagination",
              }}
              breakpoints={{
                480: { slidesPerView: 2, spaceBetween: 18 },
                768: { slidesPerView: 3, spaceBetween: 20 },
                1024: { slidesPerView: 4, spaceBetween: 24 },
              }}
            >
              {partners.map((partner, index) => (
                <SwiperSlide key={partner.id}>
                  <div className="aspect-square w-full">
                    <PartnerLogoCard partner={partner} animationIndex={index} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="partners-pagination mt-2 flex items-center justify-center gap-2" />
          </div>
        )}
      </AppContainer>
    </AppSection>
  );
}
