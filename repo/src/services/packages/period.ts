import type { PackageItem } from "./types";

export type PackagePeriod = "month" | "year";

export function normalizePackagePeriod(
  period: string | undefined | null,
): PackagePeriod | null {
  const p = `${period ?? ""}`.trim().toLowerCase();
  if (p === "month" || p === "monthly") return "month";
  if (p === "year" || p === "yearly" || p === "annual") return "year";
  return null;
}

export function filterPackagesByPeriod(
  items: PackageItem[],
  period: PackagePeriod,
): PackageItem[] {
  return items.filter((p) => normalizePackagePeriod(p.period) === period);
}

export function availablePackagePeriods(items: PackageItem[]): PackagePeriod[] {
  const found = new Set<PackagePeriod>();
  for (const p of items) {
    const per = normalizePackagePeriod(p.period);
    if (per) found.add(per);
  }
  if (found.has("year")) return ["year", "month"].filter((x) => found.has(x as PackagePeriod)) as PackagePeriod[];
  return [...found];
}

export function defaultPackagePeriod(
  items: PackageItem[],
  monthlyEnabled: boolean,
): PackagePeriod {
  const available = availablePackagePeriods(items);
  if (available.includes("year")) return "year";
  if (available.includes("month")) return "month";
  return monthlyEnabled ? "month" : "year";
}

/** يظهر مفتاح شهري/سنوي فقط عندما يفعّل الـ API الباقات الشهرية */
export function shouldShowPeriodToggle(monthlyEnabled: boolean): boolean {
  return monthlyEnabled;
}
