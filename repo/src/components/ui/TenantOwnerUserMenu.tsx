"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth";

export default function TenantOwnerUserMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const store = useAuthStore();
  const name = store.displayName();
  const subLabel = store.subscriptionLabel();
  const avatar = store.avatarUrl();
  const avatarSrc = avatar?.trim() || "";
  const initial = name.trim() ? name.trim().charAt(0) : "?";

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
      setOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  const onLogout = async () => {
    setOpen(false);
    await store.logoutWithApi();
    router.push("/login");
  };

  return (
    <div ref={rootRef} className="relative shrink-0" dir="rtl">
      <button
        type="button"
        className="flex items-center gap-2 rounded-full border border-[rgba(36,58,150,0.15)] p-0.5 pl-2 hover:bg-[#F7FAFC] transition-colors"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="hidden sm:inline max-w-[140px] truncate text-[12px] font-medium text-[#131313]">
          {name}
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#243A96] to-[#0E1842] text-[13px] font-semibold text-white">
          {avatarSrc ? (
            <img src={avatarSrc} alt="" className="h-full w-full object-cover" />
          ) : (
            <span>{initial}</span>
          )}
        </span>
      </button>

      {open && (
        <div className="absolute end-0 top-[calc(100%+10px)] z-[60] w-[min(100vw-24px,300px)] rounded-[16px] border border-[#E7EAEE] bg-white p-4 shadow-[0_16px_40px_rgba(36,58,150,0.12)] animate-in fade-in zoom-in-95 duration-150">
          <button
            type="button"
            className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#E7EAEE] text-[#4A5565] hover:bg-[#F7FAFC] hover:text-[#243A96]"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex items-start gap-3 pe-6 pt-1">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#243A96] to-[#0E1842] text-[15px] font-semibold text-white">
              {avatarSrc ? (
                <img src={avatarSrc} alt="" className="h-full w-full object-cover" />
              ) : (
                <span>{initial}</span>
              )}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="truncate text-[14px] font-semibold text-[#131313]">{name}</p>
              <p className="mt-0.5 truncate text-[13px] font-medium text-[#243A96]">{subLabel}</p>
            </div>
          </div>

          <div className="my-4 h-px bg-[#E7EAEE]" />

          <nav className="flex flex-col gap-1">
            <Link
              href="/profile"
              className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13px] font-medium text-[#131313] hover:bg-[#F7FAFC]"
              onClick={() => setOpen(false)}
            >
              <svg className="h-5 w-5 shrink-0 text-[#4A5565]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              الملف الشخصي
            </Link>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-start text-[13px] font-medium text-[#243A96] hover:bg-[#F0F4FF]"
              onClick={onLogout}
            >
              <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              تسجيل الخروج
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}
