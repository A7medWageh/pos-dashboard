"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import gsap from "gsap";
import { useWebSetting } from "@/hooks/useWebSetting";
import {
  extractFooterContacts,
  extractFooterSocial,
  telHref,
} from "@/services/web-settings";

const quickLinks = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "industries", path: "/industries" },
  { key: "contact", path: "/contact" },
];

/** مسارات صفحات الموقع (مركز المساعدة) */
const helpCenter = [
  { key: "ppf", path: "/faq" },
  { key: "nano", path: "/privacy" },
  { key: "insulation", path: "/terms" },
  { key: "polishing", path: "/about" },
];

function PhoneIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}
function EnvelopeIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}
function MapPinIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function SocialIcon({ icon }: { icon: "twitter" | "youtube" | "facebook" | "instagram" }) {
  if (icon === "twitter") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (icon === "youtube") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  if (icon === "facebook") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function AppFooter() {
  const rootRef = useRef<HTMLElement | null>(null);
  const t = useTranslations("footer");
  const tNav = useTranslations("navbar");
  const { settings } = useWebSetting();

  const body = settings as Record<string, unknown> | undefined;
  const contacts = useMemo(() => extractFooterContacts(body), [body]);
  const social = useMemo(() => extractFooterSocial(body), [body]);

  const socialItems = useMemo(
    () =>
      (
        [
          { icon: "twitter" as const, href: social.twitter, aria: "X (Twitter)" },
          { icon: "youtube" as const, href: social.youtube, aria: "YouTube" },
          { icon: "facebook" as const, href: social.facebook, aria: "Facebook" },
          { icon: "instagram" as const, href: social.instagram, aria: "Instagram" },
        ] as const
      ).filter((r) => r.href.length > 0),
    [social],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cols = Array.from(root.querySelectorAll(".footer-col"));
    const bottom = root.querySelector(".footer-bottom");
    if (cols.length === 0 || !bottom) return;

    gsap.set([...cols, bottom], { opacity: 0, y: 24 });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        gsap.to(cols, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
        });
        gsap.to(bottom, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          delay: 0.2,
        });
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={rootRef}
      className="footer-root relative bg-[#F3F8F9] py-[clamp(1.5rem,2.22vw,40px)] overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto px-[clamp(1.25rem,5vw,72px)] xl:px-[clamp(4.5rem,6.94vw,100px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-[clamp(1.5rem,4vw,60px)] mb-[clamp(10px,2vw,25px)]">
          <div className="footer-col lg:col-span-4 flex flex-col gap-[clamp(1.25rem,1.66vw,24px)]">
            <Link href="/" className="block w-fit">
              <img
                src="/assets/images/logo.webp"
                alt="Hal Logo"
                className="h-[clamp(32px,2.77vw,40px)] w-auto object-contain"
              />
            </Link>
            <p className="text-[clamp(14px,1.25vw,16px)] text-[#131313] leading-[2] font-normal text-justify">
              {t("about")}
            </p>
          </div>

          <div className="footer-col lg:col-span-2 lg:col-start-6 flex flex-col gap-[clamp(1.25rem,1.66vw,24px)]">
            <h3 className="text-[clamp(16px,1.25vw,18px)] font-semibold text-[#131313]">
              {t("quickLinks")}
            </h3>
            <ul className="flex flex-col gap-[clamp(0.75rem,1vw,13px)]">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link href={link.path} className="footer-link group relative block">
                    <div className="relative overflow-hidden h-[clamp(20px,1.4vw,26px)] flex items-center">
                      <span className="block text-[clamp(14px,1.25vw,16px)] laptop:text-[15px] font-normal text-[#131313] transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                        {tNav(link.key)}
                      </span>
                      <span className="absolute top-full right-0 block text-[clamp(14px,1.25vw,16px)] laptop:text-[15px] font-bold text-[#243A96] transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                        {tNav(link.key)}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col lg:col-span-2 flex flex-col gap-[clamp(1.25rem,1.66vw,24px)]">
            <h3 className="text-[clamp(16px,1.25vw,18px)] font-semibold text-[#131313]">
              {t("helpCenter")}
            </h3>
            <ul className="flex flex-col gap-[clamp(0.75rem,1vw,13px)]">
              {helpCenter.map((item) => (
                <li key={item.key}>
                  <Link href={item.path} className="footer-link group relative block">
                    <div className="relative overflow-hidden h-[clamp(20px,1.4vw,26px)] flex items-center">
                      <span className="block text-[clamp(14px,1.25vw,16px)] laptop:text-[15px] font-normal text-[#131313] transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                        {t(item.key)}
                      </span>
                      <span className="absolute top-full block text-[clamp(14px,1.25vw,16px)] laptop:text-[15px] font-bold text-[#243A96] transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                        {t(item.key)}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col lg:col-span-4 lg:col-start-10 flex flex-col gap-[clamp(1.25rem,1.66vw,24px)]">
            <h3 className="text-[clamp(16px,1.25vw,18px)] font-bold text-[#131313]">
              {t("contact")}
            </h3>
            <div className="flex flex-col gap-[clamp(1rem,1.38vw,20px)]">
              <div className="flex items-start gap-4 group">
                <div className="rounded-full flex items-center justify-center text-[#131313] transition-all duration-300 group-hover:text-[#131313]/70">
                  <PhoneIcon />
                </div>
                <div className="flex flex-col gap-1.5">
                
                  {contacts.phoneMain ? (
                    <a
                      href={telHref(contacts.phoneMain) || undefined}
                      className="text-[clamp(13px,0.88vw,15px)] font-normal text-[#131313] underline-offset-2 hover:text-[#243A96] hover:underline"
                      dir="ltr"
                    >
                      {contacts.phoneMain}
                    </a>
                  ) : null}
                  {contacts.phoneOffice ? (
                    <a
                      href={telHref(contacts.phoneOffice) || undefined}
                      className="text-[clamp(13px,0.88vw,15px)] font-normal text-[#131313] underline-offset-2 hover:text-[#243A96] hover:underline"
                      dir="ltr"
                    >
                      {contacts.phoneOffice}
                    </a>
                  ) : null}
                  {!contacts.phoneMain && !contacts.phoneOffice ? (
                    <span className="text-[clamp(13px,0.88vw,15px)] font-normal text-[#131313]" dir="ltr">
                      {t("phone")}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="rounded-full flex items-center justify-center text-[#131313] transition-all duration-300 group-hover:text-[#131313]/70">
                  <EnvelopeIcon />
                </div>
                <div className="flex flex-col gap-1">
                  
                  {contacts.email ? (
                    <a
                      href={`mailto:${contacts.email}`}
                      className="text-[clamp(13px,0.88vw,15px)] font-normal text-[#131313] break-all underline-offset-2 hover:text-[#243A96] hover:underline"
                      dir="ltr"
                    >
                      {contacts.email}
                    </a>
                  ) : (
                    <span className="text-[clamp(13px,0.88vw,15px)] font-normal text-[#131313]" dir="ltr">
                      {t("website")}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="rounded-full flex items-center justify-center text-[#131313] transition-all duration-300 group-hover:text-[#131313]/70">
                  <MapPinIcon />
                </div>
                <div className="flex flex-col gap-1">
                  
                  <span className="text-[clamp(13px,0.88vw,15px)] font-normal text-[#131313] leading-relaxed max-w-[280px]">
                    {contacts.address || t("address")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom border-t border-[#1E2939]/10 pt-[clamp(1.5rem,2.22vw,32px)] flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          <p className="text-[clamp(13px,0.9vw,15px)] text-[#131313] font-normal">
            {t("copyright")}
          </p>
          {socialItems.length > 0 ? (
            <div className="flex items-center gap-4">
              <span className="text-[clamp(13px,0.97vw,15px)] font-normal text-[#131313] hidden sm:block">
                {t("followUs")}
              </span>
              <div className="flex flex-wrap gap-3">
                {socialItems.map((item) => (
                  <a
                    key={item.icon}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[clamp(32px,2.77vw,36px)] h-[clamp(32px,2.77vw,36px)] rounded-full bg-[#243A96] flex items-center justify-center text-white relative overflow-hidden group [&>svg]:relative [&>svg]:z-10 [&>svg]:transition-colors [&>svg]:duration-300  hover:[&>svg]:text-[#243A96]"
                    aria-label={item.aria}
                  >
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0  transition-transform duration-300 ease-out" />
                    <SocialIcon icon={item.icon} />
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
