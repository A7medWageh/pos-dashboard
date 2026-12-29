"use client";

import { Link } from "@/i18n/navigation";
import type { PricingCardView } from "@/services/packages";
import { useAuthStore } from "@/stores/auth";

interface PricingPackageCardProps {
  card: PricingCardView;
}

export default function PricingPackageCard({ card }: PricingPackageCardProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const showFreeTrial = card.isFreeTrial && !isAuthenticated;

  const queryStr = `package_id=${encodeURIComponent(String(card.id))}&plan=${encodeURIComponent(card.slug)}`;
  const subscribeHref = `/subscribe?${queryStr}`;

  return (
    <div
      className={`pricing-card group h-full min-w-0 overflow-hidden bg-white border border-[#E7EAEE] rounded-[16px] p-[24px_20px] transition-all duration-500 hover:shadow-[0_24px_50px_rgba(36,58,150,0.06)] ${
        card.isPro
          ? "border-[#243A9620] bg-[linear-gradient(180deg,rgba(36,58,150,0.06)_0%,rgba(36,58,150,0.23)_3%,rgba(255,255,255,0.4)_17%)]"
          : ""
      }`}
    >
      <div className="mb-[16px] flex min-w-0 flex-wrap items-start justify-between gap-2">
        <h3 className="min-w-0 flex-1 text-right text-[clamp(18px,2.08vw,24px)] font-bold text-[#1D2D3E]">
          {card.name}
        </h3>
        <div className="flex items-center gap-[6px] shrink-0">
          {showFreeTrial && (
            <span className="text-[clamp(10px,0.83vw,12px)] font-medium text-[#243a96] bg-[#243b9617] px-[10px] py-[5px] rounded-[6px]">
              تجربة مجانية
            </span>
          )}
          {card.saving && (
            <span className="text-[clamp(10px,0.83vw,12px)] font-medium text-[#243A96] bg-[#243A960D] px-[10px] py-[5px] rounded-[6px]">
              {card.saving}
            </span>
          )}
        </div>
      </div>

      <p className="mb-[20px] w-full min-w-0 text-right text-[clamp(12px,0.97vw,14px)] leading-[1.6] text-[#1B1B1A80]">
        {card.description}
      </p>

      <div className="mb-[28px]">
        <div className="flex flex-row-reverse gap-[15px] items-start justify-end mb-[4px]">
          {card.originalPriceStr && (
            <span className="items-center gap-[6px] mb-[6px]">
              <span className="text-[11px] font-medium text-[#8B95A5]">بدلاً من</span>
              <span className="relative text-[clamp(14px,1.15vw,16px)] font-medium text-[#8B95A5] tabular-nums leading-none">
                <span>{card.originalPriceStr}</span>
                <span
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-[#B8C0CC]"
                  aria-hidden
                />
              </span>
              <span className="text-[11px] font-medium text-[#8B95A5]">ر.س</span>
            </span>
          )}
          <div className="flex items-end gap-[4px] flex-wrap justify-end">
            <span className="text-[clamp(26px,2.5vw,34px)] font-semibold text-[#1D2D3E] tabular-nums leading-none">
              {card.priceStr}
            </span>
            <span className="text-[clamp(10px,0.83vw,12px)] text-[#4B5768] mb-[8px]">
              / {card.periodSuffix}
            </span>
          </div>
        </div>
        {showFreeTrial && (
          <div className="flex items-center gap-[6px] mb-[10px]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#243a96" strokeWidth="2" strokeLinejoin="round" />
              <path d="M9 12l2 2 4-4" stroke="#243a96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[clamp(11px,1vw,13px)] font-medium text-[#243a96]">
              جرّب مجاناً لمدة {card.freeTrialDays} يوم بدون بطاقة ائتمان
            </span>
          </div>
        )}
        <p className="text-[clamp(10px,0.83vw,12px)] text-[#131313] mb-[16px]">
          {card.taxLine}
        </p>
        <Link
          href={subscribeHref}
          className={`block w-full rounded-[12px] py-[13px] border text-[clamp(13px,1.11vw,16px)] font-medium text-center transition-all duration-300 ${
            showFreeTrial
              ? "border-[#243b9631] text-[#243a96] hover:bg-[#243a96] hover:text-white"
              : "border-[#243A9633] text-[#243A96] hover:bg-[#243A96] hover:text-white"
          }`}
        >
          {showFreeTrial ? "ابدأ مجاناً" : "اشترك الآن"}
        </Link>
      </div>

      <div className="flex flex-col gap-[18px]">
        {card.features.map((feat, fi) => (
          <div key={fi} className="flex min-w-0 items-start gap-[12px]">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0F7FF]">
              <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
                <path
                  d="M2.5 4.71L7.05 0.16C7.16 0.05 7.29 0 7.45 0C7.61 0 7.74 0.05 7.84 0.16C7.95 0.26 8 0.39 8 0.55C8 0.71 7.95 0.84 7.84 0.95L2.97 5.81C2.84 5.94 2.68 6.01 2.5 6.01C2.32 6.01 2.16 5.94 2.03 5.81L0.16 3.95C0.05 3.84 0 3.71 0 3.55C0 3.39 0.05 3.26 0.16 3.15C0.26 3.05 0.39 3 0.55 3C0.71 3 0.84 3.05 0.95 3.15L2.5 4.71Z"
                  fill="#243A96"
                />
              </svg>
            </div>
            <span className="min-w-0 flex-1 text-right text-[clamp(12px,1.11vw,14px)] leading-snug text-[#131313]">
              {feat}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
