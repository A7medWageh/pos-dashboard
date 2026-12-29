"use client";

import { useState } from "react";

type Props = {
  value: number;
  onChange: (rating: number) => void;
  max?: number;
  disabled?: boolean;
  className?: string;
};

function StarIcon({ filled }: { filled: boolean }) {
  return (

    <svg width="38" height="36" viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.9951 0.5C19.7026 0.500103 20.3297 0.884184 20.6211 1.46094L20.6221 1.46191L25.249 10.541L25.3672 10.7734L25.625 10.8096L35.9648 12.2627V12.2637C36.6516 12.362 37.2028 12.8178 37.4121 13.4219C37.619 14.019 37.454 14.686 36.9736 15.1387L29.4746 22.2139L29.2783 22.3984L29.3252 22.665L31.1025 32.6611V32.6621C31.2111 33.2839 30.9422 33.9238 30.3818 34.3125C29.8594 34.6748 29.1707 34.739 28.5771 34.4893L28.46 34.4346L19.2285 29.7354L19.002 29.6191L18.7754 29.7354L9.54199 34.4355C8.92658 34.7442 8.17946 34.6937 7.61914 34.3105C7.06352 33.9305 6.79297 33.2864 6.90137 32.6631L8.6709 22.6641L8.71875 22.3984L8.52246 22.2139L1.02344 15.1387L0.9375 15.0518C0.526492 14.6052 0.395286 13.983 0.585938 13.418C0.787788 12.8197 1.34248 12.3623 2.03223 12.2637L2.03125 12.2627L12.3652 10.8096L12.6221 10.7734L12.7402 10.541L17.3672 1.46387C17.6669 0.881955 18.2902 0.5 18.9951 0.5Z"
        stroke={filled ? "#243A96" : "#E8EAEE"}
        fill={filled ? "#243A96" : "none"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>

  );
}

export default function StarRatingInput({
  value,
  onChange,
  max = 5,
  disabled = false,
  className = "",
}: Props) {
  const [hover, setHover] = useState(0);
  const display = hover || value;

  return (
    <div
      className={`flex items-center justify-center gap-[23px] ${className}`}
      role="radiogroup"
      aria-label="التقييم بالنجوم"
      onMouseLeave={() => setHover(0)}
    >
      {Array.from({ length: max }, (_, i) => {
        const star = i + 1;
        const filled = star <= display;
        return (
          <button
            key={star}
            type="button"
            disabled={disabled}
            role="radio"
            aria-checked={star <= value}
            aria-label={`${star} من ${max}`}
            className="rounded-sm p-0 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243A96]/40 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => onChange(star)}
            onMouseEnter={() => !disabled && setHover(star)}
          >
            <StarIcon filled={filled} />
          </button>
        );
      })}
    </div>
  );
}
