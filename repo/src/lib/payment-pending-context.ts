const STORAGE_KEY = "7l_pending_payment_context";

export type PendingPaymentContext = {
  package_id: string;
  plan: string;
  coupon_code?: string;
};

export function setPendingPaymentContext(ctx: PendingPaymentContext) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ctx));
  } catch {
    /* ignore */
  }
}

export function readPendingPaymentContext(): PendingPaymentContext | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw) as Partial<PendingPaymentContext>;
    if (!o?.package_id) return null;
    return {
      package_id: String(o.package_id),
      plan: o.plan ? String(o.plan) : "",
      coupon_code: o.coupon_code
        ? String(o.coupon_code).trim()
        : undefined,
    };
  } catch {
    return null;
  }
}

export function clearPendingPaymentContext() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
