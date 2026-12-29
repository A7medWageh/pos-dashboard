"use client";

import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth";
import { type ReactNode, useEffect, useState } from "react";
import AppSkeleton from "@/components/global/AppSkeleton";

interface AuthGateProps {
  children: ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const initAuth = useAuthStore((s) => s.initAuth);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initAuth();
    setReady(true);
  }, [initAuth]);

  useEffect(() => {
    if (!ready) return;
    if (!isAuthenticated) router.replace("/login");
  }, [ready, isAuthenticated, router]);

  if (!ready || !isAuthenticated) {
    return (
      <div className="mx-auto max-w-[1920px] px-[clamp(1.25rem,5vw,100px)] py-20">
        <AppSkeleton type="header" width="200px" customClass="mb-6" />
        <AppSkeleton type="rect" height="280px" radius="16px" />
      </div>
    );
  }

  return <>{children}</>;
}
