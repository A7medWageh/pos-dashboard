"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import PricingPackagesSection from "@/components/pages/PricingPackagesSection";
import { PricingGridSkeleton } from "@/components/skeletons/PageSkeletons";
import { useQueryPage, useQueryStringParam } from "@/hooks/useQueryPage";
import { get } from "@/lib/api";
import {
  packagesListUrl,
  parsePackagesList,
  type PackagePeriod,
  type PackagesPaginate,
  type PackageItem,
} from "@/services/packages";
import type { UiLang } from "@/services/applications";

const PAGE_LABEL = "الباقات";
const PAGE_TITLE = "نظام الباقات التي يقدمها لك نظام حل المحاسبي";
const PAGE_DESCRIPTION =
  "يقدم مجموعة مرنة من الباقات لتناسب مختلف أحجام الأعمال واحتياجاتها، بدءًا من الشركات الناشئة وصولاً إلى المؤسسات الكبرى. تتيح لك الباقات اختيار المزايا التي تتوافق مع طبيعة عملك.";

function parsePeriodParam(raw: string | undefined): PackagePeriod | undefined {
  if (raw === "month" || raw === "year") return raw;
  return undefined;
}

export default function PricingPageView() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const page = useQueryPage();
  const periodParam = useQueryStringParam("period");
  const period = parsePeriodParam(periodParam);

  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [paginate, setPaginate] = useState<PackagesPaginate | null>(null);
  const [isMonthlyPackagesActive, setIsMonthlyPackagesActive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const res = await get(packagesListUrl(page, period), {
        omitAuthorization: true,
      });
      if (cancelled) return;
      const data = parsePackagesList(res.data);
      setPackages(data?.rows ?? []);
      setPaginate(data?.paginate ?? null);
      setIsMonthlyPackagesActive(data?.isMonthlyPackagesActive ?? false);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [page, period]);

  return (
    <div className="pricing-page" dir="rtl">
      <AppPageHeader
        label={PAGE_LABEL}
        title={PAGE_TITLE}
        highlights={["حل"]}
        subDescription={PAGE_DESCRIPTION}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {loading ? (
            <PricingGridSkeleton />
          ) : (
            <PricingPackagesSection
              packages={packages}
              paginate={paginate}
              isMonthlyPackagesActive={isMonthlyPackagesActive}
              lang={lang}
              initialPeriod={period}
            />
          )}
        </AppContainer>
      </AppSection>
    </div>
  );
}
