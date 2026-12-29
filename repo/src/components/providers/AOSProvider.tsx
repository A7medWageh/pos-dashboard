"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { AosReadyProvider, useAosReady } from "@/hooks/useAos";

function AosInit() {
  const ready = useAosReady();

  useEffect(() => {
    if (!ready) return;
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 50,
    });
    AOS.refresh();
  }, [ready]);

  return null;
}

export default function AOSProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AosReadyProvider>
      <AosInit />
      {children}
    </AosReadyProvider>
  );
}
