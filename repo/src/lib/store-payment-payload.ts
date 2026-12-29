import type { PendingPaymentContext } from "./payment-pending-context";

function firstScalar(
  q: Record<string, unknown>,
  ...keys: string[]
): string | undefined {
  for (const k of keys) {
    const v = q[k];
    if (v == null) continue;
    if (Array.isArray(v)) {
      const s = `${v.filter(Boolean)[0] ?? ""}`.trim();
      if (s) return s;
    } else {
      const s = `${v}`.trim();
      if (s) return s;
    }
  }
  return undefined;
}

export function mergeStorePaymentPayload(opts: {
  snapshot: Record<string, unknown> | null;
  query: Record<string, unknown>;
  pending: PendingPaymentContext | null;
}): Record<string, unknown> {
  const { snapshot, query, pending } = opts;

  const idFromUrl =
    firstScalar(query, "id", "payment_id", "payment") ?? undefined;

  const base: Record<string, unknown> =
    snapshot && typeof snapshot === "object" ? { ...snapshot } : {};

  if (idFromUrl) base.id = idFromUrl;

  const fromBase =
    base.package_id != null && `${base.package_id}` !== ""
      ? String(base.package_id)
      : undefined;
  const pkg =
    pending?.package_id ?? firstScalar(query, "package_id") ?? fromBase;
  if (pkg) base.package_id = String(pkg);

  const couponPending = pending?.coupon_code?.trim();
  const couponQ = firstScalar(query, "coupon_code");
  const couponEff = couponPending || couponQ;
  base.coupon_code = couponEff && couponEff.length ? couponEff : null;

  return base;
}
