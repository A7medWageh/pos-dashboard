"use client";

import { useEffect, useMemo, useState } from "react";
import PricingPackageCard from "@/components/pages/PricingPackageCard";
import PackagePeriodToggle from "@/components/pages/PackagePeriodToggle";
import ListPagination from "@/components/ui/ListPagination";
import { useQueryNavigation } from "@/hooks/useQueryPage";
import type { PackageItem, PackagesPaginate } from "@/services/packages";
import type { UiLang } from "@/services/applications";
import {
  defaultPackagePeriod,
  filterPackagesByPeriod,
  shouldShowPeriodToggle,
  toPricingCard,
  type PackagePeriod,
} from "@/services/packages";

interface PricingPackagesSectionProps {
  packages: PackageItem[];
  paginate: PackagesPaginate | null;
  isMonthlyPackagesActive: boolean;
  lang: UiLang;
  initialPeriod?: PackagePeriod;
}

export default function PricingPackagesSection({
  packages,
  paginate,
  isMonthlyPackagesActive,
  lang,
  initialPeriod,
}: PricingPackagesSectionProps) {
  const activePackages = useMemo(
    () => packages.filter((p) => p.is_active),
    [packages],
  );

  const showToggle = shouldShowPeriodToggle(isMonthlyPackagesActive);
  const { pushQuery } = useQueryNavigation();

  const [period, setPeriod] = useState<PackagePeriod>(() => {
    if (initialPeriod && (isMonthlyPackagesActive || initialPeriod === "year")) {
      return initialPeriod;
    }
    return defaultPackagePeriod(activePackages, isMonthlyPackagesActive);
  });

  useEffect(() => {
    if (initialPeriod && (isMonthlyPackagesActive || initialPeriod === "year")) {
      setPeriod(initialPeriod);
    }
  }, [initialPeriod, isMonthlyPackagesActive]);

  useEffect(() => {
    if (!isMonthlyPackagesActive && period === "month") {
      pushQuery({ period: "year", page: undefined });
    }
  }, [isMonthlyPackagesActive, period, pushQuery]);

  const handlePeriodChange = (next: PackagePeriod) => {
    if (next === period) return;
    setPeriod(next);
    pushQuery({ period: next, page: undefined });
  };

  const filteredPackages = useMemo(() => {
    if (!isMonthlyPackagesActive) {
      return filterPackagesByPeriod(activePackages, "year");
    }
    return filterPackagesByPeriod(activePackages, period);
  }, [activePackages, period, isMonthlyPackagesActive]);

  const cards = useMemo(
    () => filteredPackages.map((p) => toPricingCard(p, lang)),
    [filteredPackages, lang],
  );

  return (
    <>
      {showToggle && (
        <div className="mb-[32px] flex justify-center">
          <PackagePeriodToggle value={period} onChange={handlePeriodChange} />
        </div>
      )}

      {cards.length > 0 ? (
        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <div key={card.id} data-aos="fade-up" data-aos-delay={index * 100} className="grid min-w-0">
              <PricingPackageCard card={card} />
            </div>
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-[15px] text-[#64748B]">
          لا توجد باقات {period === "month" ? "شهرية" : "سنوية"} متاحة حالياً.
        </p>
      )}

      {paginate && paginate.last_page > 1 && (
        <ListPagination
          basePath="/pricing"
          currentPage={paginate.current_page}
          lastPage={paginate.last_page}
          hasPrev={!!paginate.prev_page_url}
          hasNext={!!paginate.next_page_url}
          extraQuery={showToggle ? { period } : undefined}
        />
      )}
    </>
  );
}
