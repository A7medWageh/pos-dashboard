"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import AppSection from "@/components/global/AppSection";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppButton from "@/components/global/AppButton";
import TestimonialRatingModal from "@/components/pages/homepage/TestimonialRatingModal";
import { useAuthStore } from "@/stores/auth";
import { get as apiGet } from "@/lib/api";
import { env } from "@/lib/env";
import {
  requestTestimonialsList,
  toTestimonialCard,
  type TestimonialCardView,
} from "@/services/testimonials";
import type { UiLang } from "@/services/applications";

const FALLBACK_AVATAR = "/assets/images/avatar.svg";

export default function HomeTestimonials() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [reviews, setReviews] = useState<TestimonialCardView[]>([]);
  const [loading, setLoading] = useState(true);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);

  const loadReviews = useCallback(async () => {
    const parsed = await requestTestimonialsList(apiGet, 1);
    if (parsed?.rows?.length) {
      const active = parsed.rows.filter((r) => r.is_active !== false);
      setReviews(
        active.map((row) =>
          toTestimonialCard(row, lang, env.baseUrl, FALLBACK_AVATAR),
        ),
      );
    } else {
      setReviews([]);
    }
  }, [lang]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await loadReviews();
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [loadReviews]);

  const handleRatingSuccess = useCallback(async () => {
    setLoading(true);
    await loadReviews();
    setLoading(false);
  }, [loadReviews]);

  const hasEnoughReviews = reviews.length > 4;

  return (
    <AppSection bg="white" py="sm" className="home-testimonials">
      <div className="max-w-[1920px] mx-auto relative z-10 overflow-hidden">
        <div className="px-[clamp(1.25rem,5.2vw,100px)] mb-[clamp(40px,4.16vw,60px)]">
          <div className="flex flex-col items-center gap-[clamp(20px,2.5vw,28px)]">
            <AppSectionHeader
              label="آراء عملائنا"
              title="آراء عملائنا تعكس ثقتهم بنا وجودة خدماتنا"
              highlights={["ثقتهم"]}
              description="نفتخر بتجارب حقيقية لعملاء اختارونا، وكانت رضاهم أكبر دليل على التزامنا بالتفاصيل والاحترافية"
              align="center"
              maxDescW="552px"
            />
            {/* {isAuthenticated ? (
              <div data-aos="fade-up" data-aos-delay="350">
                <AppButton
                  type="button"
                  variant="filled"
                  size="md"
                  arrow
                  onClick={() => setRatingModalOpen(true)}
                >
                  قيّم خدمتنا
                </AppButton>
              </div>
            ) : null} */}
          </div>
        </div>

        {loading ? (
          <div className="px-[clamp(1.25rem,5.2vw,100px)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[220px] rounded-[16px] border border-[#E7EAEE] bg-[#F7FAFC] animate-pulse"
              />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="px-[clamp(1.25rem,5.2vw,100px)] text-center text-[#131313]/50 text-[14px] py-8">
            لا توجد آراء متاحة حالياً.
          </div>
        ) : (
          <div className="testimonials-slider w-full">
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView="auto"
              spaceBetween={24}
              loop={hasEnoughReviews}
              centeredSlides={hasEnoughReviews}
              autoplay={
                hasEnoughReviews
                  ? { delay: 4000, disableOnInteraction: false }
                  : false
              }
              pagination={{ clickable: true, el: ".custom-pagination" }}
              breakpoints={{
                768: { slidesPerView: 2.5, spaceBetween: 24 },
                1200: { slidesPerView: 4, spaceBetween: 24 },
              }}
              className="!pb-16"
            >
              {reviews.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="relative w-full h-[220px] group">
                    <div className="absolute inset-0 z-0">
                      <div className="w-full h-full bg-white border border-[#E7EAEE] rounded-[16px] shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 group-hover:shadow-[0_24px_50px_rgba(36,58,150,0.06)]" />
                    </div>
                    <div className="relative z-10 p-[24px] h-full flex flex-col gap-[12px] items-center text-center">
                      <div className="flex items-center gap-[12px] justify-start w-full">
                        <div className="w-[48px] h-[48px] rounded-full overflow-hidden border border-[#F1F1F1] bg-[#F7FAFC] shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.avatarUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex flex-col items-start gap-[3px] min-w-0 flex-1">
                          <span className="text-[clamp(13px,1.11vw,16px)] font-medium text-[#131313] leading-none truncate w-full text-start">
                            {item.name}
                          </span>
                          <span className="text-[clamp(11px,0.83vw,12px)] font-normal text-[#13131380] leading-none">
                            {item.position}
                          </span>
                        </div>
                      </div>

                      <div
                        className="flex items-center justify-start gap-0.5 w-full"
                        aria-label={`rating ${item.rating} of 5`}
                      >
                        {[1, 2, 3, 4, 5].map((s) => (
                          <span
                            key={s}
                            className={`text-[15px] leading-none ${
                              s <= item.rating
                                ? "text-amber-400"
                                : "text-[#E7EAEE]"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>

                      <p className="text-[clamp(12px,0.97vw,14px)] text-[#131313] leading-[1.6] line-clamp-4 text-start flex-1">
                        {item.comment}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>

      <TestimonialRatingModal
        open={ratingModalOpen}
        onClose={() => setRatingModalOpen(false)}
        onSuccess={() => void handleRatingSuccess()}
      />
    </AppSection>
  );
}
