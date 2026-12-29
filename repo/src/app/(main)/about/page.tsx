import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import AboutView from "@/components/pages/about/AboutView";
import { buildPageMetadata } from "@/lib/site-seo";

const PAGE_TITLE = "من نحن";
const PAGE_DESCRIPTION =
  "نحن رواد في تقديم الحلول المحاسبية المتكاملة للشركات في المملكة العربية السعودية. نجمع بين الخبرة الطويلة والابتكار التقني لنقدم أنظمة محاسبية تلبي أعلى المعايير وتواكب التطورات المحلية والعالمية.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/about",
  });
}

export default async function AboutPage() {
  setRequestLocale(DEFAULT_LOCALE);
  return <AboutView />;
}
