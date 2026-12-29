"use client";

import type { PackagePeriod } from "@/services/packages";

interface PackagePeriodToggleProps {
  value: PackagePeriod;
  onChange: (period: PackagePeriod) => void;
  className?: string;
}

export default function PackagePeriodToggle({
  value,
  onChange,
  className = "",
}: PackagePeriodToggleProps) {
  const options: { id: PackagePeriod; label: string }[] = [
    { id: "year", label: "سنوي" },
    { id: "month", label: "شهري" },
  ];

  return (
    <div
      role="tablist"
      aria-label="نوع الاشتراك"
      className={`inline-flex items-center rounded-full border border-[#E7EAEE] bg-[#F3F5F9] p-[4px] ${className}`}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`min-w-[96px] rounded-full px-[20px] py-[10px] text-[14px] font-medium transition-all duration-200 ${
              active
                ? "bg-[#243A96] text-white shadow-[0_4px_14px_rgba(36,58,150,0.28)]"
                : "bg-transparent text-[#64748B] hover:text-[#243A96]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
