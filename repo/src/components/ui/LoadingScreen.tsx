"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const FLAT_TOP = "M 0 0 V 0 Q 50 0 100 0 V 0 Z";
const CURVE_DOWN = "M 0 0 V 50 Q 50 100 100 50 V 0 Z";
const CURVE_UP = "M 0 100 V 50 Q 50 0 100 50 V 100 Z";
const FULL_FROM_BOTTOM = "M 0 100 V 0 Q 50 0 100 0 V 100 Z";

/** Same curtain sequence as before, compressed for PageSpeed Speed Index. */
const EXIT_DELAY_MS = 80;

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const whiteCurtain = useRef<SVGPathElement>(null);
  const navyCurtain = useRef<SVGPathElement>(null);
  const contentBox = useRef<HTMLDivElement>(null);
  const logoEl = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!logoEl.current || !rootRef.current) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let exitTimer: number | undefined;
    let reducedTimer: number | undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(logoEl.current, { opacity: 1, y: 0 });
        reducedTimer = window.setTimeout(() => setVisible(false), 120);
        return;
      }

      gsap.to(logoEl.current, {
        opacity: 1,
        y: 0,
        duration: 0.25,
        ease: "power2.out",
      });

      exitTimer = window.setTimeout(() => {
        const tl = gsap.timeline({
          onComplete: () => setVisible(false),
        });

        tl.to(contentBox.current, {
          opacity: 0,
          scale: 1.02,
          y: -12,
          duration: 0.2,
          ease: "power2.in",
        });

        tl.to(navyCurtain.current, {
          attr: { d: CURVE_UP },
          duration: 0.25,
          ease: "power2.in",
        }).to(navyCurtain.current, {
          attr: { d: FULL_FROM_BOTTOM },
          duration: 0.15,
          ease: "power2.out",
        });

        tl.to(
          whiteCurtain.current,
          {
            attr: { d: CURVE_DOWN },
            duration: 0.15,
            ease: "power2.in",
          },
          "-=0.1",
        ).to(whiteCurtain.current, {
          attr: { d: FLAT_TOP },
          duration: 0.1,
          ease: "power2.out",
        });

        tl.to(navyCurtain.current, {
          attr: { d: CURVE_DOWN },
          duration: 0.25,
          ease: "power2.in",
        }).to(navyCurtain.current, {
          attr: { d: FLAT_TOP },
          duration: 0.15,
          ease: "power2.out",
        });
      }, EXIT_DELAY_MS);
    }, rootRef);

    return () => {
      if (exitTimer != null) window.clearTimeout(exitTimer);
      if (reducedTimer != null) window.clearTimeout(reducedTimer);
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-white"
      aria-hidden
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          ref={whiteCurtain}
          d="M 0 0 V 100 Q 50 100 100 100 V 0 Z"
          fill="#FFFFFF"
        />
        <path
          ref={navyCurtain}
          d="M 0 100 V 100 Q 50 100 100 100 V 100 Z"
          fill="#243A96"
        />
      </svg>

      <div ref={contentBox} className="relative z-[3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={logoEl}
          src="/assets/images/logo.webp"
          alt=""
          className="opacity-0 translate-y-4"
          width={450}
          height={233}
          style={{ width: "clamp(200px, 30vw, 450px)", height: "auto" }}
        />
      </div>
    </div>
  );
}
