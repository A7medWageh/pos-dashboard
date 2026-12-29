import type { UiLang } from "../applications/types";
import type { PackageItem, PricingCardView } from "./types";

export function packageTitle(p: PackageItem, lang: UiLang): string {
  return p.translation?.title?.[lang] ?? p.title;
}

export function packageDescription(p: PackageItem, lang: UiLang): string {
  return p.translation?.description?.[lang] ?? p.description;
}

export function freeTrialDays(p: PackageItem): number {
  const raw = p.trial_period_days;
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  const s = `${raw ?? ""}`.trim();
  const m = s.match(/(\d+)/);
  return m ? Number(m[1]) : 0;
}

export function featureLabel(
  item: PackageItem["package_items"][number],
  lang: UiLang,
): string {
  let text = item.translation?.title?.[lang] ?? item.title;
  if (item.limit != null) text += ` (${item.limit})`;
  return text;
}

function formatMoney(n: number | null | undefined): string {
  return (Number(n) || 0).toLocaleString("en-SA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function periodLabel(period: string): string {
  if (period === "month") return "شهرياً";
  if (period === "year") return "سنوياً";
  return period;
}

export function savingBadge(p: PackageItem): string {
  const before = p.price_before_discount;
  if (before != null && before > p.price) {
    const pct = Math.round((1 - p.price / before) * 100);
    if (pct > 0) return `وفر حتى ${pct}%`;
  }
  return "";
}

export function originalPriceStr(p: PackageItem): string | undefined {
  const before = p.price_before_discount;
  if (before != null && before > p.total) {
    return formatMoney(before);
  }
  return undefined;
}

export function toPricingCard(p: PackageItem, lang: UiLang): PricingCardView {
  return {
    id: p.id,
    slug: p.slug,
    name: packageTitle(p, lang),
    description: packageDescription(p, lang),
    saving: savingBadge(p),
    isPro: p.is_recommended || p.is_premium,
    isFreeTrial: p.is_free_trial === 1 || p.is_free_trial === true || p.is_free_trial === "1",
    priceStr: formatMoney(p.total),
    originalPriceStr: originalPriceStr(p),
    periodSuffix: periodLabel(p.period),
    taxLine: `+${formatMoney(p.tax)} ر.س · ${periodLabel(p.period)} · شامل الضريبة المضافة`,
    features: p.package_items.map((i) => featureLabel(i, lang)),
    freeTrialDays: freeTrialDays(p),
  };
}
