"use client";

import { useSearchParams } from "next/navigation";
import BlogListView from "./BlogListView";
import BlogDetailView from "./BlogDetailView";

export default function BlogPageClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");

  if (slug) {
    return <BlogDetailView />;
  }

  return <BlogListView />;
}
