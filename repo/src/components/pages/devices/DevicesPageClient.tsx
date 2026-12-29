"use client";

import { useSearchParams } from "next/navigation";
import DevicesListView from "./DevicesListView";
import DeviceDetailView from "./DeviceDetailView";

export default function DevicesPageClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");

  if (slug) {
    return <DeviceDetailView />;
  }

  return <DevicesListView />;
}
