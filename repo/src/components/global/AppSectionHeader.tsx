"use client";

import React from "react";
import { getHighlightedParts } from "@/lib/textHighlight";

type Tag = "h1" | "h2" | "h3";

const titleSizeMap: Record<string, string> = {
  sm: "text-[clamp(18px,1.66vw,22px)]",
  md: "text-[clamp(20px,2.22vw,28px)]",
  lg: "text-[clamp(24px,2.77vw,36px)]",
};

type Props = {
  label?: string;
  title: string;
  highlights?: string | string[];
  description?: string;
  tag?: Tag;
  size?: "sm" | "md" | "lg";
  align?: "start" | "center";
  maxDescW?: string;
  className?: string;
};

export default function AppSectionHeader({
  label,
  title,
  highlights = [],
  description,
  tag: Tag = "h2",
  size = "md",
  align = "start",
  maxDescW = "802px",
  className = "",
}: Props) {
  const titleParts = getHighlightedParts(title, highlights);
  const alignClass =
    align === "center" ? "text-center items-center" : "text-right items-start";

  return (
    <div
      className={`flex flex-col gap-[clamp(10px,1.1vw,14px)] ${alignClass} ${className}`}
    >
      {label && (
        <div data-aos="fade-up" data-aos-delay="100">
          <span className="inline-block bg-[#F3F5F9] text-[#243A96] text-[clamp(12px,0.97vw,14px)] font-normal px-[16px] py-[7px] rounded-full leading-none">
            {label}
          </span>
        </div>
      )}

      {React.createElement(
        Tag,
        {
          className: `text-[#131313] leading-[1.35] font-medium ${titleSizeMap[size]} ${alignClass}`,
          "data-aos": "fade-up",
          "data-aos-delay": "200",
        },
        titleParts.map((part, i) => (
          <span
            key={i}
            className={part.isHighlight ? "text-[#243A96]" : undefined}
          >
            {part.text}
          </span>
        ))
      )}

      {description && (
        <p
          className={`text-[clamp(13px,1.11vw,16px)] text-[#131313]/50 leading-[1.7] ${alignClass}`}
          style={{ maxWidth: maxDescW }}
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {description}
        </p>
      )}
    </div>
  );
}
