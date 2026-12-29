"use client";

import { Suspense, type ReactNode } from "react";
import { PageHeaderSkeleton } from "@/components/skeletons/PageSkeletons";

export default function QuerySuspense({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div dir="rtl">
          <PageHeaderSkeleton />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}
