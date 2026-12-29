import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Toaster } from "react-hot-toast";
import AuthInit from "@/components/providers/AuthInit";
import HtmlLangDir from "@/components/providers/HtmlLangDir";
import TrackingScripts from "@/components/providers/TrackingScripts";
import { DEFAULT_LOCALE } from "@/lib/locale";
import { env } from "@/lib/env";
import { trackingEnabled } from "@/lib/tracking/config";
import {
  absoluteSiteUrl,
  buildOpenGraph,
  buildTwitter,
  SITE_LOGO_PATH,
  SITE_OG_IMAGE_PATH,
} from "@/lib/site-seo";
import "./globals.css";

const sansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  /* Weights used in UI: normal/medium/semibold/bold — omit 100–300 to cut font bytes */
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans-arabic",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: DEFAULT_LOCALE, namespace: "site" });
  const siteName = t("name");
  const siteDescription =
    "نظام محاسبي متكامل لإدارة العمليات المالية للشركات والمؤسسات.";

  return {
    metadataBase: new URL(env.siteUrl),
    applicationName: siteName,
    title: { default: siteName, template: `%s | ${siteName}` },
    description: siteDescription,
    alternates: { canonical: env.siteUrl },
    openGraph: buildOpenGraph({
      title: siteName,
      description: siteDescription,
      siteName,
    }),
    twitter: buildTwitter({ title: siteName, description: siteDescription }),
    other: {
      "og:image:secure_url": absoluteSiteUrl(SITE_OG_IMAGE_PATH),
    },
    formatDetection: { email: false, address: false, telephone: false },
    icons: {
      icon: "/favicon.ico",
      apple: SITE_LOGO_PATH,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  setRequestLocale(DEFAULT_LOCALE);
  const messages = await getMessages();

  return (
    <html lang={DEFAULT_LOCALE} dir="rtl" className={sansArabic.variable}>
      <head>
        {trackingEnabled ? (
          <>
            {/* Google tag (gtag.js) */}
            <Script
              async
              strategy="afterInteractive"
              src="https://www.googletagmanager.com/gtag/js?id=G-G6B1PF05NJ"
            />
            <Script
              id="google-gtag-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-G6B1PF05NJ');
                `,
              }}
            />
          </>
        ) : null}
      </head>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages} locale={DEFAULT_LOCALE}>
          <HtmlLangDir />
          {trackingEnabled ? <TrackingScripts /> : null}
          <AuthInit />
          <Toaster
            position="top-center"
            toastOptions={{
              style: { fontFamily: "var(--font-sans-arabic), sans-serif" },
            }}
          />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
