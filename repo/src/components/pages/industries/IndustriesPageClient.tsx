"use client";

import { useSearchParams } from "next/navigation";
import IndustriesListView from "./IndustriesListView";
import IndustryDetailView from "./IndustryDetailView";

export default function IndustriesPageClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");

  if (slug) {
    return <IndustryDetailView />;
  }

  return <IndustriesListView />;
}
