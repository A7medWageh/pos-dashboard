"use client";

import { type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const sizeConfig = {
  sm: {
    btn: "pl-[10px] pr-[16px] py-[8px] text-[clamp(12px,0.97vw,14px)] gap-[14px]",
    icon: "w-6 h-6",
  },
  md: {
    btn: "pl-[10px] pr-[20px] py-[10px] text-[clamp(13px,1.11vw,16px)] gap-[18px]",
    icon: "w-7 h-7",
  },
  lg: {
    btn: "pl-[10px] pr-[24px] py-[12px] text-[clamp(14px,1.25vw,18px)] gap-[22px]",
    icon: "w-8 h-8",
  },
};

const variantConfig = {
  filled: {
    btn: "bg-[#243A96] text-white border border-[#243A96] hover:bg-[#1b2c73] hover:border-[#1b2c73]",
    icon: "bg-white/20 text-white",
  },
  outlined: {
    btn: "bg-transparent text-[#243A96] border border-[rgba(108,151,197,0.3)] hover:bg-[#243A96] hover:text-white hover:border-[#243A96]",
    icon: "bg-[#243A96] text-white group-hover:bg-white/20",
  },
  ghost: {
    btn: "bg-white text-[#243A96] border border-[#243A96]/10 hover:bg-[#243A96]/5",
    icon: "bg-[#243A96]/10 text-[#243A96]",
  },
};

type Props = {
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  type?: "button" | "submit" | "reset";
  arrow?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

export default function AppButton({
  variant = "filled",
  size = "md",
  href,
  type = "button",
  arrow = true,
  disabled = false,
  loading = false,
  onClick,
  children,
}: Props) {
  const sizeConf = sizeConfig[size];
  const variantConf = variantConfig[variant];
  const className = `group inline-flex items-center rounded-full font-normal transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed select-none ${sizeConf.btn} ${variantConf.btn}`;

  const content = (
    <>
      {children}
      {arrow && (
        <span
          className={`rounded-full flex items-center justify-center flex-shrink-0 ${sizeConf.icon} ${variantConf.icon}`}
        >
          {loading ? (
            <svg
              className="animate-spin"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="30 70"
                opacity="0.5"
              />
              <path
                d="M12 2a10 10 0 0 1 10 10"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="7" height="11" viewBox="0 0 7 11" fill="none">
              <path
                d="M5.44 10.11L0.78 5.44L5.44 0.78"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={className}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
