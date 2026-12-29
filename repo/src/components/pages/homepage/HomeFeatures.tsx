"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppSkeleton from "@/components/global/AppSkeleton";
import AdvantageFeatureCard from "@/components/pages/AdvantageFeatureCard";
import { get as apiGet } from "@/lib/api";
import { env } from "@/lib/env";
import {
  type AdvantageItem,
  requestAdvantagesList,
  toAdvantageCard,
} from "@/services/advantages";
import type { UiLang } from "@/services/applications";

export default function HomeFeatures() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [advantages, setAdvantages] = useState<AdvantageItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const parsed = await requestAdvantagesList(apiGet, 1);
      if (cancelled) return;
      if (parsed) setAdvantages(parsed.rows);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const homeCards = useMemo(
    () =>
      advantages
        .slice(0, 6)
        .map((a, i) => toAdvantageCard(a, i, lang, env.baseUrl)),
    [advantages, lang],
  );

  return (
    <AppSection className="home-features" bg="gradient-teal" py="lg">
      <AppContainer>
        <AppSectionHeader
          label="المميزات"
          title="مميزات نظام حل المحاسبي"
          highlights={["حل"]}
          description="نقدم مجموعة شاملة من الخدمات المحاسبية المصممة لتلبية احتياجات مختلف القطاعات والأعمال"
          align="center"
          size="md"
          className="mb-[clamp(40px,4.16vw,60px)]"
        />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(16px,1.38vw,20px)]">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-[14px] border border-[#6C97C533] p-[clamp(20px,1.66vw,24px)] space-y-4 bg-white/50"
              >
                <AppSkeleton
                  type="block"
                  size="m"
                  customClass="rounded-[16px] max-w-[64px]"
                />
                <AppSkeleton type="header" width="70%" />
                <AppSkeleton type="p" />
                <AppSkeleton type="p" width="85%" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(16px,1.38vw,20px)]">
            {homeCards.map((item, index) => (
              <div key={item.id} data-aos="fade-up" data-aos-delay={index * 100} className="grid min-w-0">
                <AdvantageFeatureCard
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  iconKind={item.iconKind}
                  list={item.list}
                />
              </div>
            ))}
          </div>
        )}
      </AppContainer>
    </AppSection>
  );
}
