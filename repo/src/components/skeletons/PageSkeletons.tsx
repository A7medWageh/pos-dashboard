"use client";

import AppSkeleton from "@/components/global/AppSkeleton";

export function PageHeaderSkeleton() {
  return (
    <div className="w-full px-[clamp(1.25rem,5vw,100px)] py-[clamp(48px,8vw,120px)]">
      <AppSkeleton type="header" width="120px" customClass="mb-4" />
      <AppSkeleton type="p" width="85%" height="36px" customClass="mb-3" />
      <AppSkeleton type="p" width="70%" height="20px" customClass="mb-2" />
      <AppSkeleton type="p" width="55%" height="16px" />
    </div>
  );
}

export function SectionHeaderSkeleton() {
  return (
    <div className="mb-8">
      <AppSkeleton type="p" width="45%" height="28px" customClass="mb-3" />
      <AppSkeleton type="p" width="65%" height="16px" />
    </div>
  );
}

export function CardGridSkeleton({
  count = 6,
  columns = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
}: {
  count?: number;
  columns?: string;
}) {
  return (
    <div className={`grid gap-[24px] ${columns}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-4 rounded-[16px] border border-[#E7EAEE] p-5"
        >
          <AppSkeleton type="rect" height="180px" radius="12px" />
          <AppSkeleton type="p" width="80%" height="20px" />
          <AppSkeleton type="p" count={2} height="14px" />
          <AppSkeleton type="button" width="120px" />
        </div>
      ))}
    </div>
  );
}

export function BlogCardGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex h-full min-h-[320px] flex-col gap-4 rounded-[16px] border border-[#E7EAEE] p-4"
        >
          <AppSkeleton type="rect" height="200px" radius="12px" />
          <AppSkeleton type="p" width="40%" height="12px" />
          <AppSkeleton type="p" width="90%" height="18px" />
          <AppSkeleton type="p" count={2} height="14px" />
        </div>
      ))}
    </div>
  );
}

export function PricingGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-4 rounded-[20px] border border-[#E7EAEE] p-6"
        >
          <AppSkeleton type="p" width="50%" height="22px" />
          <AppSkeleton type="p" width="35%" height="32px" />
          <AppSkeleton type="p" count={4} height="14px" />
          <AppSkeleton type="button" width="100%" height="44px" />
        </div>
      ))}
    </div>
  );
}

export function FaqGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="faq-grid mt-[32px] grid grid-cols-1 items-start gap-x-[20px] lg:grid-cols-2">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="mb-4 rounded-[12px] border border-[#E7EAEE] p-5">
          <AppSkeleton type="p" width="90%" height="18px" customClass="mb-4" />
          <AppSkeleton type="p" count={2} height="14px" />
        </div>
      ))}
    </div>
  );
}

export function TermsListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-10 pt-[20px]">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-start gap-4 pb-6">
          <AppSkeleton type="circle" width="32px" height="32px" />
          <div className="flex-1">
            <AppSkeleton type="p" count={3} height="14px" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailContentSkeleton() {
  return (
    <div className="flex flex-col gap-[clamp(40px,5vw,80px)]">
      <div className="flex flex-col items-start gap-[clamp(2rem,5vw,80px)] lg:flex-row">
        <div className="flex flex-1 flex-col gap-4">
          <AppSkeleton type="p" count={4} height="16px" />
          <AppSkeleton type="p" count={3} height="14px" />
        </div>
        <div className="w-full flex-shrink-0 lg:w-[clamp(440px,37vw,560px)]">
          <AppSkeleton type="rect" height="360px" radius="20px" />
        </div>
      </div>
    </div>
  );
}

export function AdvantageGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-[clamp(16px,1.38vw,20px)] md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-4 rounded-[16px] border border-[#E7EAEE] p-5"
        >
          <AppSkeleton type="icon" width="48px" height="48px" />
          <AppSkeleton type="p" width="70%" height="20px" />
          <AppSkeleton type="p" count={3} height="14px" />
        </div>
      ))}
    </div>
  );
}
