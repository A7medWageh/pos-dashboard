"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import gsap from "gsap";
import GuestOnlyGate from "@/components/providers/GuestOnlyGate";

type Props = {
  title: string;
  titleHighlight?: string;
  description: string;
  backLink?: string;
  children: ReactNode;
};

export default function AuthLayout({
  title,
  titleHighlight,
  description,
  backLink = "/",
  children,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const bg = bgRef.current;
    if (!card && !bg) return;

    const ctx = gsap.context(() => {
      if (card) {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "expo.out" },
        );
      }
      if (bg) {
        gsap.fromTo(
          bg,
          { scale: 1.05, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
        );
      }
    });

    const fallback = window.setTimeout(() => {
      if (card) gsap.set(card, { clearProps: "opacity,y", opacity: 1, y: 0 });
      if (bg) gsap.set(bg, { clearProps: "opacity,scale", opacity: 1, scale: 1 });
    }, 1200);

    return () => {
      window.clearTimeout(fallback);
      ctx.revert();
    };
  }, []);

  return (
    <GuestOnlyGate>
    <div
      className="min-h-[calc(100vh-80px)] flex relative justify-center items-center py-[clamp(40px,5vw,80px)] overflow-hidden"
      dir="rtl"
    >
      <div ref={bgRef} className="absolute inset-0 pointer-events-none z-0">
        <img
          src="/assets/images/auth-bg.webp"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div
        ref={cardRef}
        className="w-full max-w-[480px] bg-white rounded-[12px] shadow-[0_0_2px_0_rgba(19,19,19,0.25)] flex flex-col relative z-10 mx-[20px] pb-[20px]"
      >
        <Link
          href={backLink}
          className="absolute left-[24px] top-[10px] w-[32px] h-[32px] rounded-full hover:bg-[#F3F3F5] flex items-center justify-center text-[#717182] hover:text-[#131313] transition-colors z-20"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <div className="flex flex-col">
          <div className="p-[clamp(14px,1.1vw,16px)] border-b-[1px] border-[#1313131A] mb-[20px]">
            <h1 className="text-[clamp(11px,1.2vw,14px)] font-bold text-[#131313] leading-[1.5] mb-[12px] flex items-center gap-[6px]">
              {titleHighlight && (
                <span className="text-[#243A96]">{titleHighlight}</span>
              )}
              {title}
            </h1>
            <p className="text-[clamp(9px,1vw,10px)] text-[#717182] leading-[1.6]">
              {description}
            </p>
          </div>

          <div className="px-[32px]">{children}</div>
        </div>
      </div>
    </div>
    </GuestOnlyGate>
  );
}
