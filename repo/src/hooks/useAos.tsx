"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const AosReadyContext = createContext(false);

export function AosReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <AosReadyContext.Provider value={ready}>{children}</AosReadyContext.Provider>
  );
}

export function useAosReady() {
  return useContext(AosReadyContext);
}

export type AosAttrsOptions = {
  animation?: string;
  delay?: number;
};

/** Spread onto elements only after mount so SSR HTML matches the first client render. */
export function aosDataAttributes(
  ready: boolean,
  { animation = "fade-up", delay }: AosAttrsOptions = {},
): Record<string, string> {
  if (!ready) return {};
  const attrs: Record<string, string> = { "data-aos": animation };
  if (delay != null) attrs["data-aos-delay"] = String(delay);
  return attrs;
}

export function useAosAttrs(options?: AosAttrsOptions) {
  const ready = useAosReady();
  return aosDataAttributes(ready, options);
}
