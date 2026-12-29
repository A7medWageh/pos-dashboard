import type { Metadata } from "next";
import { env } from "@/lib/env";

/** Navbar / footer logo */
export const SITE_LOGO_PATH = "/assets/images/logo.png";

/** 1200×630 JPEG (~15KB) — optimized for WhatsApp / Facebook crawlers */
export const SITE_OG_IMAGE_PATH = "/assets/images/og-image.png";

const OG_IMAGE_WIDTH = 200;
const OG_IMAGE_HEIGHT = 78;

/** Single OG image — absolute URL + correct size for WhatsApp / Facebook crawlers. */
export function siteOpenGraphImages() {
  const url = absoluteSiteUrl(SITE_OG_IMAGE_PATH);
  return [
    {
      url,
      secureUrl: url,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      alt: "شعار نظام حل المحاسبي",
      type: "image/jpeg",
    },
  ];
}

export function siteTwitterImages() {
  return [absoluteSiteUrl(SITE_OG_IMAGE_PATH)];
}

type OgPartial = {
  title?: string;
  description?: string;
  url?: string;
  path?: string;
  siteName?: string;
};

export function buildOpenGraph(
  partial?: OgPartial,
): NonNullable<Metadata["openGraph"]> {
  const url =
    partial?.url ??
    (partial?.path ? absoluteSiteUrl(partial.path) : env.siteUrl);

  return {
    title: partial?.title,
    description: partial?.description,
    url,
    type: "website",
    locale: "ar_SA",
    siteName: partial?.siteName,
    images: siteOpenGraphImages(),
  };
}

export function buildTwitter(partial?: {
  title?: string;
  description?: string;
}): NonNullable<Metadata["twitter"]> {
  return {
    card: "summary_large_image",
    title: partial?.title,
    description: partial?.description,
    images: siteTwitterImages(),
  };
}

export function absoluteSiteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = env.siteUrl.endsWith("/")
    ? env.siteUrl.slice(0, -1)
    : env.siteUrl;
  return `${withSlash}${normalized}`;
}

/** Shared page metadata — always includes OG image on every route. */
export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  siteName?: string;
}): Metadata {
  const canonical = absoluteSiteUrl(opts.path);
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical },
    openGraph: buildOpenGraph({
      title: opts.title,
      description: opts.description,
      url: canonical,
      siteName: opts.siteName,
    }),
    twitter: buildTwitter({
      title: opts.title,
      description: opts.description,
    }),
    other: {
      "og:image:secure_url": absoluteSiteUrl(SITE_OG_IMAGE_PATH),
    },
  };
}

export function buildHomeMetadata(opts: {
  title: string;
  description: string;
}): Metadata {
  return buildPageMetadata({
    title: opts.title,
    description: opts.description,
    path: "/",
  });
}
