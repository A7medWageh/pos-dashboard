"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname } from "@/i18n/navigation";
import gsap from "gsap";

const FLAT_BOTTOM = "M 0 100 V 100 Q 50 100 100 100 V 100 Z";
const CURVE_UP = "M 0 100 V 50 Q 50 0 100 50 V 100 Z";
const FULL_FROM_BOTTOM = "M 0 100 V 0 Q 50 0 100 0 V 100 Z";
const CURVE_DOWN = "M 0 0 V 50 Q 50 100 100 50 V 0 Z";
const FLAT_TOP = "M 0 0 V 0 Q 50 0 100 0 V 0 Z";

export default function PageTransition() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const curtain = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(false);
  const isAnimating = useRef(false);

  const playTransition = useCallback(() => {
    if (!curtain.current || isAnimating.current) return;
    isAnimating.current = true;
    setActive(true);

    const tl = gsap.timeline();

    tl.to(curtain.current, {
      attr: { d: CURVE_UP },
      duration: 0.25,
      ease: "power2.in",
    }).to(curtain.current, {
      attr: { d: FULL_FROM_BOTTOM },
      duration: 0.2,
      ease: "power2.out",
    });

    tl.to(curtain.current, {
      attr: { d: CURVE_DOWN },
      duration: 0.25,
      ease: "power2.in",
      delay: 0.05,
    }).to(curtain.current, {
      attr: { d: FLAT_TOP },
      duration: 0.2,
      ease: "power1.out",
      onComplete: () => {
        setActive(false);
        isAnimating.current = false;
        gsap.set(curtain.current, { attr: { d: FLAT_BOTTOM } });
      },
    });
  }, []);

  useEffect(() => {
    if (pathname !== prevPathname.current) {
      prevPathname.current = pathname;
      playTransition();
    }
  }, [pathname, playTransition]);

  return (
    <div
      className="fixed inset-0 z-[99998] pointer-events-none overflow-hidden will-change-[height]"
      style={{ height: active ? "100%" : "0" }}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          ref={curtain}
          d={FLAT_BOTTOM}
          fill="#243A96"
        />
      </svg>
    </div>
  );
}
