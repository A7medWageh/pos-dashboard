"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppButton from "@/components/global/AppButton";
import AppSkeleton from "@/components/global/AppSkeleton";
import ApplicationSectionCard from "@/components/pages/ApplicationSectionCard";
import { get as apiGet } from "@/lib/api";
import { env } from "@/lib/env";
import {
  type AppItem,
  isAppActive,
  requestApplicationsList,
  toAppCard,
  type UiLang,
} from "@/services/applications";

export default function HomeApplications() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [applications, setApplications] = useState<AppItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const parsed = await requestApplicationsList(apiGet, 1);
      if (cancelled) return;
      if (parsed) setApplications(parsed.rows);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const homeCards = useMemo(
    () =>
      applications
        .filter(isAppActive)
        .slice(0, 4)
        .map((a) => toAppCard(a, lang, env.baseUrl)),
    [applications, lang],
  );

  return (
    <AppSection className="home-applications" bg="white" py="lg">
      <AppContainer>
        <AppSectionHeader
          label="التطبيقات"
          title="تكاملات وتطبيقات تربط أنظمتك بسلاسة مع نظام حل المحاسبي"
          highlights={["تكاملات"]}
          description="ربط مع منصات البيع والخدمات الحكومية والأدوات التي يعتمد عليها نشاطك اليومي، لتبادل البيانات تلقائياً وتقليل الأخطاء التشغيلية."
          align="center"
          size="md"
          className="mb-[clamp(40px,4.16vw,60px)]"
        />

        {loading ? (
          <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="flex h-full min-h-0 flex-col rounded-[20px] border border-[#CFD2D8] overflow-hidden"
              >
                <div className="m-[24px] h-[240px] rounded-[16px] bg-[#F7FAFC]">
                  <AppSkeleton type="header" customClass="h-full rounded-[16px]" />
                </div>
                <div className="px-[24px] pb-[24px] space-y-3">
                  <AppSkeleton type="header" width="60%" />
                  <AppSkeleton type="p" />
                  <AppSkeleton type="p" width="80%" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[24px]">
            {homeCards.map((card, index) => (
              <div key={card.id} className="h-full min-h-0" data-aos="fade-up" data-aos-delay={index * 100}>
                <ApplicationSectionCard
                  title={card.title}
                  descriptionPlain={card.descriptionPlain}
                  image={card.image}
                  to={`/apps/?id=${encodeURIComponent(card.slug)}`}
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-[40px] flex justify-center home-apps-cta" data-aos="fade-up" data-aos-delay="400">
          <AppButton variant="filled" href="/apps">
            عرض كل التطبيقات
          </AppButton>
        </div>
      </AppContainer>
    </AppSection>
  );
}
