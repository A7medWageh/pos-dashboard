import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/under-maintenance",
          "/login",
          "/register",
          "/otp",
          "/forgot-password",
          "/reset-password",
          "/profile",
          "/edit-profile",
          "/subscribe",
          "/subscriptions",
          "/payment-success",
          "/api/",
          "/proxy-api/",
        ],
      },
    ],
    sitemap: `${env.siteUrl}/sitemap.xml`,
    host: env.siteUrl,
  };
}
