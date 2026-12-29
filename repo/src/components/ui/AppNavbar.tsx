"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useUIStore } from "@/stores/ui";
import { useAuthStore } from "@/stores/auth";
import TenantOwnerUserMenu from "@/components/ui/TenantOwnerUserMenu";

const navLinks = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "features", path: "/features" },
  { key: "pricing", path: "/pricing/?page=1&period=year" },
  { key: "apps", path: "/apps" },
  { key: "devices", path: "/devices" },
  { key: "industries", path: "/industries" },
  { key: "blog", path: "/blog" },
  { key: "contact", path: "/contact" },
];

export default function AppNavbar() {
  const t = useTranslations("navbar");
  const pathname = usePathname();
  const { toggleSidebar, sidebarOpen } = useUIStore();
  const { isAuthenticated, initAuth } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-1" : "bg-transparent"
      }`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        zIndex: 50,
      }}
    >
      <nav
        className="max-w-[1920px] h-[66px] mx-auto px-[clamp(1.5rem,5vw,100px)] flex items-center justify-between"
        dir="rtl"
      >
        <Link href="/" className="shrink-0">
          <img
            src="/assets/images/logo.webp"
            alt="Logo"
            className="h-[clamp(35px,2.9vw,45px)] w-auto object-contain transition-all"
          />
        </Link>

        <ul className="hidden lg:flex items-center gap-[clamp(0.5rem,1.5vw,36px)]">
          {navLinks.map((link) => {
            const cleanPath = link.path.split("?")[0];
            const isActive = pathname === cleanPath || (cleanPath !== "/" && pathname.startsWith(cleanPath));
            return (
              <li key={link.key}>
                <Link
                  href={link.path}
                  className={`nav-link group relative overflow-hidden flex justify-center items-center ${
                    isActive ? "active-link" : ""
                  }`}
                >
                  <div className="relative flex flex-col items-center">
                    <span
                      className={`main-text block text-[clamp(12px,0.88vw,15.5px)] font-normal transition-transform ease-expo group-hover:-translate-y-full ${
                        isActive ? "text-[var(--primary-color)]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {t(link.key)}
                    </span>
                    <span className="clone-text absolute top-full left-0 block text-[clamp(12px,0.88vw,15.5px)] font-normal text-[var(--primary-color)] transition-transform ease-expo group-hover:-translate-y-full">
                      {t(link.key)}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-[clamp(8px,1vw,18px)]">
          {isAuthenticated ? (
            <TenantOwnerUserMenu />
          ) : (
            <>
              <Link
                href="/login"
                className="hidden sm:flex h-[40px] px-[clamp(1rem,1.5vw,28px)] items-center justify-center rounded-[50px] border border-[rgba(36,58,150,0.15)] text-[clamp(11px,0.78vw,13.5px)] font-normal text-[var(--primary-color)] hover:bg-[var(--bg-secondary)] transition-all duration-500 ease-expo"
              >
                {t("login")}
              </Link>
              <Link
                href="/register"
                className="flex h-[40px] px-[clamp(1.2rem,2vw,36px)] items-center justify-center rounded-[50px] bg-[var(--primary-color)] text-[clamp(11px,0.78vw,13.5px)] font-normal text-white hover:bg-[var(--primary-hover)] shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 transition-all duration-500 ease-expo transform hover:-translate-y-0.5"
              >
                {t("getStarted")}
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={toggleSidebar}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center group transition-all"
            aria-label="Menu"
          >
            <div className="hamburger-box relative w-6 h-5 flex flex-col justify-between items-end overflow-hidden">
              <span
                className={`w-full h-[2px] bg-primary transition-all duration-300 origin-right ${
                  sidebarOpen ? "-rotate-45 translate-y-[1.5px] w-7" : ""
                }`}
              />
              <span
                className={`w-3/4 h-[2px] bg-primary transition-all duration-500 ${
                  sidebarOpen ? "translate-x-full opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-[2px] bg-primary transition-all duration-300 origin-right ${
                  sidebarOpen ? "rotate-45 -translate-y-[1.5px] w-7" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>
    </header>
  );
}
