import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import BlogPageClient from "@/components/pages/blog/BlogPageClient";
import QuerySuspense from "@/components/providers/QuerySuspense";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_LABEL = "المدونة";
const PAGE_DESCRIPTION =
  "تقدم مدونتنا محتوى غنيًا يغطي أحدث المقالات، النصائح المالية، وأفضل الممارسات في عالم المحاسبة الرقمية، لتزويدك بالمعلومات التي تساعدك على تحسين إدارة أعمالك واتخاذ قرارات مالية أكثر ذكاءً.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_LABEL,
    description: PAGE_DESCRIPTION,
    path: "/blog",
  });
}

export default async function BlogPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return (
    <QuerySuspense>
      <BlogPageClient />
    </QuerySuspense>
  );
}
