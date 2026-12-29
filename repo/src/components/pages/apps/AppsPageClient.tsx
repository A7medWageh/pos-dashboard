"use client";

import { useSearchParams } from "next/navigation";
import AppsListView from "./AppsListView";
import AppDetailView from "./AppDetailView";

export default function AppsPageClient() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  if (id) {
    return <AppDetailView />;
  }

  return <AppsListView />;
}
