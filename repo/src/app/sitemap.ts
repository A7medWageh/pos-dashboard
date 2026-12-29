import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export const dynamic = "force-static";
import { serverGet } from "@/lib/server-api";
import {
  applicationsListUrl,
  parseApplicationsList,
  slugValue,
} from "@/services/applications";
import { blogsListUrl, parseBlogsList } from "@/services/blog";
import { devicesListUrl, parseDevicesList } from "@/services/devices";
import {
  areaOfWorksListUrl,
  parseAreaOfWorksList,
} from "@/services/industries";

const STATIC_PATHS = [
  "",
  "/about",
  "/features",
  "/pricing",
  "/apps",
  "/blog",
  "/devices",
  "/industries",
  "/services",
  "/contact",
  "/faq",
  "/terms",
  "/privacy",
  "/get-started",
] as const;

interface DynamicItem {
  slug: string;
  lastModified?: Date;
}

async function collectSlugs<T>(
  fetchPage: (page: number) => Promise<{
    rows: T[];
    paginate: { last_page?: number } | null;
  } | null>,
  pickSlug: (row: T) => string,
  pickDate?: (row: T) => string | undefined,
): Promise<DynamicItem[]> {
  const itemsMap = new Map<string, Date | undefined>();
  let page = 1;
  let lastPage = 1;
  do {
    try {
      const parsed = await fetchPage(page);
      if (!parsed || !parsed.rows) break;
      for (const row of parsed.rows) {
        const s = pickSlug(row).trim();
        if (s && !itemsMap.has(s)) {
          const dateStr = pickDate ? pickDate(row) : undefined;
          const parsedDate = dateStr ? new Date(dateStr) : undefined;
          const isValidDate = parsedDate && !isNaN(parsedDate.getTime());
          itemsMap.set(s, isValidDate ? parsedDate : undefined);
        }
      }
      lastPage = parsed.paginate?.last_page ?? 1;
      page++;
    } catch {
      break;
    }
  } while (page <= lastPage);

  return Array.from(itemsMap.entries()).map(([slug, lastModified]) => ({
    slug,
    lastModified,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const baseEntries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PATHS) {
    baseEntries.push({
      url: `${env.siteUrl}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "daily" : "weekly",
      priority: path === "" ? 1 : 0.7,
    });
  }

  const [appItems, blogItems, deviceItems, areaItems] = await Promise.all([
    collectSlugs(
      async (p) => {
        const res = await serverGet(applicationsListUrl(p), { locale: "ar" });
        return parseApplicationsList(res.data);
      },
      (row) => slugValue(row) || String(row.id),
    ),
    collectSlugs(
      async (p) => {
        const res = await serverGet(blogsListUrl(p), { locale: "ar" });
        return parseBlogsList(res.data);
      },
      (row) => row.slug ?? "",
      (row) => row.created_at,
    ),
    collectSlugs(
      async (p) => {
        const res = await serverGet(devicesListUrl(p, 1), { locale: "ar" });
        return parseDevicesList(res.data);
      },
      (row) => String(row.slug ?? ""),
      (row) => row.created_at,
    ),
    collectSlugs(
      async (p) => {
        const res = await serverGet(areaOfWorksListUrl(p), { locale: "ar" });
        return parseAreaOfWorksList(res.data);
      },
      (row) => row.slug ?? "",
      (row) => row.created_at,
    ),
  ]);

  const dynamicEntries: MetadataRoute.Sitemap = [];

  for (const item of appItems) {
    dynamicEntries.push({
      url: `${env.siteUrl}/apps/?id=${encodeURIComponent(item.slug)}`,
      lastModified: item.lastModified ?? now,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }
  for (const item of blogItems) {
    dynamicEntries.push({
      url: `${env.siteUrl}/blog/?slug=${encodeURIComponent(item.slug)}`,
      lastModified: item.lastModified ?? now,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }
  for (const item of deviceItems) {
    dynamicEntries.push({
      url: `${env.siteUrl}/devices/?slug=${encodeURIComponent(item.slug)}`,
      lastModified: item.lastModified ?? now,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }
  for (const item of areaItems) {
    dynamicEntries.push({
      url: `${env.siteUrl}/industries/?slug=${encodeURIComponent(item.slug)}`,
      lastModified: item.lastModified ?? now,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return [...baseEntries, ...dynamicEntries];
}
