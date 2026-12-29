import { peekMoyasarPaymentSnapshot } from "@/lib/moyasar-payment-snapshot";
import { readPendingPaymentContext } from "@/lib/payment-pending-context";
import {
  extractPaymentIdFromSnapshot,
  resolvePaymentIdFromSources,
} from "@/lib/payment-status";

export type SubscriptionReturnQuery = Record<string, string>;

function pickStr(...values: Array<string | undefined | null>): string {
  for (const raw of values) {
    const s = `${raw ?? ""}`.trim();
    if (s) return s;
  }
  return "";
}

/**
 * Merge gateway return URL params with session snapshot/pending checkout context.
 * Needed when static hosting (e.g. S3) drops query strings on trailing-slash redirects.
 */
export function resolveSubscriptionReturnQuery(
  searchParams: URLSearchParams,
): SubscriptionReturnQuery {
  const q: SubscriptionReturnQuery = {};
  searchParams.forEach((val, key) => {
    const s = `${val ?? ""}`.trim();
    if (s) q[key] = s;
  });

  const snapshot = peekMoyasarPaymentSnapshot();
  const pending = readPendingPaymentContext();

  const paymentId = resolvePaymentIdFromSources(
    q.id,
    q.payment_id,
    extractPaymentIdFromSnapshot(snapshot),
  );
  if (paymentId) {
    q.payment_id = paymentId;
    delete q.id;
  }

  if (!q.package_id) {
    const pkg = pickStr(
      pending?.package_id,
      snapshot?.package_id != null ? String(snapshot.package_id) : undefined,
    );
    if (pkg) q.package_id = pkg;
  }

  if (!q.plan) {
    const plan = pickStr(
      pending?.plan,
      snapshot?.plan != null ? String(snapshot.plan) : undefined,
    );
    if (plan) q.plan = plan;
  }

  if (!q.coupon_code) {
    const coupon = pickStr(
      pending?.coupon_code,
      snapshot?.coupon_code != null ? String(snapshot.coupon_code) : undefined,
    );
    if (coupon) q.coupon_code = coupon;
  }

  return q;
}

export function subscriptionReturnQueryToRecord(
  q: SubscriptionReturnQuery,
): Record<string, unknown> {
  return { ...q };
}
