"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppButton from "@/components/global/AppButton";
import AppSkeleton from "@/components/global/AppSkeleton";
import PricingPackageCard from "@/components/pages/PricingPackageCard";
import { get as apiGet } from "@/lib/api";
import {
  type PackageItem,
  filterPackagesByPeriod,
  requestPackagesList,
  toPricingCard,
} from "@/services/packages";
import type { UiLang } from "@/services/applications";

export default function HomePricing() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [isMonthlyPackagesActive, setIsMonthlyPackagesActive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const parsed = await requestPackagesList(apiGet, 1);
      if (cancelled) return;
      if (parsed) {
        setPackages(parsed.rows);
        setIsMonthlyPackagesActive(parsed.isMonthlyPackagesActive);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const homeCards = useMemo(() => {
    const active = packages.filter((p) => p.is_active !== false);
    const rows = isMonthlyPackagesActive
      ? active
      : filterPackagesByPeriod(active, "year");
    return rows.slice(0, 3).map((p) => toPricingCard(p, lang));
  }, [packages, lang, isMonthlyPackagesActive]);

  return (
    <AppSection className="home-pricing" bg="white" py="md">
      <AppContainer>
        <div className="flex flex-col lg:flex-row items-start justify-between gap-[clamp(1.5rem,3vw,2.5rem)] mb-[clamp(2.5rem,4.16vw,60px)]">
          <AppSectionHeader
            label="الباقات"
            title="الباقات التي يقدمها لك نظام حل المحاسبي"
            highlights={["حل"]}
            description="نظام POS متعدد الاستخدامات الخاص بنا هو الحل الأمثل لإدارة أعمالك بكفاءة ومرونة. سواء كنت تدير مطعماً، متجراً للبيع بالتجزئة."
            className="max-w-[800px]"
          />
          <div className="pricing-btn-all flex-shrink-0 self-center lg:self-start lg:mt-2" data-aos="fade-left">
            <AppButton variant="filled" href="/pricing/?page=1&period=year">
              عرض كل الباقات
            </AppButton>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-[16px] border border-[#E7EAEE] p-6 space-y-4"
              >
                <AppSkeleton type="header" width="60%" />
                <AppSkeleton type="p" />
                <AppSkeleton type="p" width="80%" />
                <AppSkeleton type="block" size="m" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {homeCards.map((card, index) => (
              <div key={card.id} data-aos="fade-up" data-aos-delay={index * 100} className="grid min-w-0">
                <PricingPackageCard card={card} />
              </div>
            ))}
          </div>
        )}
      </AppContainer>
    </AppSection>
  );
}
