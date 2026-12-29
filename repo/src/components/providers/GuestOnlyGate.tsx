"use client";

import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth";
import { type ReactNode, useEffect, useState } from "react";

interface GuestOnlyGateProps {
  children: ReactNode;
}

export default function GuestOnlyGate({ children }: GuestOnlyGateProps) {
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
    if (isAuthenticated) router.replace("/");
  }, [ready, isAuthenticated, router]);

  if (!ready) {
    return <div className="min-h-[calc(100vh-80px)]" aria-busy="true" />;
  }

  if (isAuthenticated) return null;

  return <>{children}</>;
}
