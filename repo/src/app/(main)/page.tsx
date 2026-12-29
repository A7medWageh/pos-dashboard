import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import { buildHomeMetadata } from "@/lib/site-seo";
import HomeHero from "@/components/pages/homepage/HomeHero";
import HomeAbout from "@/components/pages/homepage/HomeAbout";
import HomeFeatures from "@/components/pages/homepage/HomeFeatures";
import HomePricing from "@/components/pages/homepage/HomePricing";
import HomePartners from "@/components/pages/homepage/HomePartners";
import HomeApplications from "@/components/pages/homepage/HomeApplications";
import HomePOS from "@/components/pages/homepage/HomePOS";
import HomeTestimonials from "@/components/pages/homepage/HomeTestimonials";
import HomeBlog from "@/components/pages/homepage/HomeBlog";
import HomeContact from "@/components/pages/homepage/HomeContact";
import HomeFaqNewsletter from "@/components/pages/homepage/HomeFaqNewsletter";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: DEFAULT_LOCALE, namespace: "home.hero" });
  return buildHomeMetadata({
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage() {
  setRequestLocale(DEFAULT_LOCALE);

  return (
    <main className="home-page">
      {/* LCP discovery: default hero asset (API banner may replace src after hydrate) */}
      <link
        rel="preload"
        as="image"
        href="/assets/images/hero-bg.webp"
        fetchPriority="high"
      />
      <HomeHero />
      <HomeAbout />
      <HomeFeatures />
      <HomePricing />
      <HomePartners />
      <HomeApplications />
      <HomePOS />
      <HomeTestimonials />
      <HomeBlog />
      <HomeFaqNewsletter />
      <HomeContact />
    </main>
  );
}
