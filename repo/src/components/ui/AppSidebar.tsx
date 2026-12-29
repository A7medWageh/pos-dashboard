"use client";

import { useRef, useEffect, useLayoutEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useUIStore } from "@/stores/ui";
import { useAuthStore } from "@/stores/auth";
import gsap from "gsap";

const navLinks = [
  { key: "home", path: "/" },
  { key: "features", path: "/features" },
  { key: "apps", path: "/apps" },
  { key: "devices", path: "/devices" },
  { key: "industries", path: "/industries" },
  { key: "about", path: "/about" },
  { key: "blog", path: "/blog" },
  { key: "contact", path: "/contact" },
];

function XMarkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export default function AppSidebar() {
  const t = useTranslations("navbar");
  const { sidebarOpen, closeSidebar } = useUIStore();
  const { isAuthenticated, logoutWithApi } = useAuthStore();
  const router = useRouter();
  const sidebarOverlay = useRef<HTMLDivElement>(null);
  const hasOpened = useRef(false);

  const onLogout = async () => {
    closeSidebar();
    await logoutWithApi();
    router.push("/login");
  };

  useLayoutEffect(() => {
    const overlay = sidebarOverlay.current;
    if (overlay && !hasOpened.current) {
      gsap.set(overlay, { yPercent: -100, pointerEvents: "none" });
    }
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const overlay = sidebarOverlay.current;
    if (!overlay) return;

    if (sidebarOpen) {
      hasOpened.current = true;
      document.body.style.overflow = "hidden";
      gsap.set(overlay, { pointerEvents: "auto" });
      gsap.set(".sidebar-item", { rotate: 5, y: 40, skewY: 4, opacity: 0 });
      if (isAuthenticated) {
        gsap.set(".sidebar-auth", { opacity: 0, y: 16 });
      }

      const tl = gsap.timeline();
      tl.to(overlay, {
        yPercent: 0,
        duration: 0.65,
        ease: "expo.out",
      }).to(
        ".sidebar-item",
        {
          opacity: 1,
          rotate: 0,
          y: 0,
          skewY: 0,
          stagger: 0.06,
          duration: 0.55,
          ease: "power4.out",
        },
        "-=0.35",
      );
      if (isAuthenticated) {
        tl.to(
          ".sidebar-auth",
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
          "-=0.2",
        );
      }
    } else {
      document.body.style.overflow = "";
      if (!hasOpened.current) {
        gsap.set(overlay, { yPercent: -100, pointerEvents: "none" });
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(overlay, { yPercent: -100, pointerEvents: "none" });
        },
      });
      if (overlay.querySelector(".sidebar-auth")) {
        tl.to(".sidebar-auth", {
          opacity: 0,
          y: -12,
          duration: 0.2,
          ease: "power2.in",
        });
      }
      tl.to(
        ".sidebar-item",
        {
          opacity: 0,
          y: -20,
          stagger: 0.03,
          duration: 0.25,
          ease: "power2.in",
        },
        overlay.querySelector(".sidebar-auth") ? "-=0.05" : 0,
      ).to(
        overlay,
        {
          yPercent: -100,
          duration: 0.55,
          ease: "expo.in",
        },
        "-=0.08",
      );
    }
  }, [sidebarOpen, isAuthenticated]);

  const onLinkHover = (e: React.MouseEvent) => {
    gsap.to(e.currentTarget, { x: 15, duration: 0.3, ease: "power2.out" });
  };

  const onLinkLeave = (e: React.MouseEvent) => {
    gsap.to(e.currentTarget, { x: 0, duration: 0.3, ease: "power2.in" });
  };

  return (
    <div className="sidebar-wrapper lg:hidden" dir="rtl">
      <div
        ref={sidebarOverlay}
        className="fixed inset-0 z-[100] will-change-transform"
        style={{ pointerEvents: "none" }}
      >
        <div className="absolute inset-0 bg-[#F4F5F9]" aria-hidden />
        <div className="relative flex h-full min-h-0 flex-col overflow-y-auto overscroll-contain px-[clamp(1.25rem,6vw,48px)] pb-10 pt-[calc(66px+1.5rem)]">
          <div className="w-full max-w-lg shrink-0">
            <ul className="flex flex-col gap-3 sm:gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.key}
                  className="sidebar-item relative opacity-0"
                  style={{ transformOrigin: "right center" }}
                  onMouseEnter={onLinkHover}
                  onMouseLeave={onLinkLeave}
                >
                  <Link
                    href={link.path}
                    className="inline-block group"
                    onClick={closeSidebar}
                  >
                    <span className="block text-[clamp(28px,4vw,64px)] font-bold text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--primary-color)] leading-tight">
                      {t(link.key)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {isAuthenticated && (
              <div className="sidebar-auth mt-10 pt-8 border-t border-[#E7EAEE] flex flex-col gap-3 opacity-0">
                <Link
                  href="/profile"
                  className="inline-flex items-center gap-3 text-[clamp(18px,3vw,28px)] font-semibold text-[var(--text-primary)] hover:text-[var(--primary-color)]"
                  onClick={closeSidebar}
                >
                  <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  الملف الشخصي
                </Link>
                <button
                  type="button"
                  className="inline-flex items-center gap-3 text-start text-[clamp(18px,3vw,28px)] font-semibold text-[#243A96] hover:underline"
                  onClick={onLogout}
                >
                  <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  تسجيل الخروج
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={closeSidebar}
          className="absolute top-[calc(66px+0.75rem)] left-[clamp(1rem,4vw,2rem)] z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary-color)]/20 text-[var(--primary-color)] transition-all duration-300 hover:bg-[var(--primary-color)] hover:text-white"
          aria-label="Close menu"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
