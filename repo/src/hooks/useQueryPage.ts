"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

export function useQueryPage(param = "page"): number {
  const searchParams = useSearchParams();
  return useMemo(
    () => Math.max(1, Number(searchParams.get(param)) || 1),
    [searchParams, param],
  );
}

export function useQueryStringParam(name: string): string | undefined {
  const searchParams = useSearchParams();
  const raw = searchParams.get(name);
  return raw?.trim() || undefined;
}

export function useQueryNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pushQuery = useCallback(
    (updates: Record<string, string | undefined>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === undefined || value === "") next.delete(key);
        else next.set(key, value);
      }
      const qs = next.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
    },
    [pathname, router, searchParams],
  );

  return { pushQuery };
}
