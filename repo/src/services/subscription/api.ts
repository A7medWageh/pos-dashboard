import { formatApiErrorMessage } from "@/lib/shared/errors";
import type { ApiGet, ApiPost } from "@/lib/http-types";
import type { SimpleOutcome } from "../tenant-owner/types";
import type { SubscriptionItem } from "./types";

function parseLenientPaymentEnvelope(
  data: unknown,
  httpError: unknown,
  fallbackFail: string,
  fallbackOk: string,
): SimpleOutcome {
  if (httpError)
    return { success: false, message: formatApiErrorMessage(httpError) };
  if (data == null || typeof data !== "object")
    return { success: true, message: fallbackOk };
  const d = data as { status?: boolean; message?: string };
  if (d.status === false)
    return { success: false, message: d.message?.trim() || fallbackFail };
  return { success: true, message: d.message?.trim() || fallbackOk };
}

const TENANT_OWNER = "/tenant-owner";
const PAYMENT_CALLBACK = "/payment/callback";
const STORE_PAYMENT_ID = "/payment/store-payment-id";

export function paymentDetailUrl(paymentId: string): string {
  const id = paymentId.trim();
  return `/payment/payment/${encodeURIComponent(id)}`;
}

export async function requestPaymentDetails(
  get: ApiGet,
  paymentId: string,
) {
  const id = paymentId.trim();
  if (!id) return null;
  const res = await get(paymentDetailUrl(id), { skipErrorToast: true });
  if (res.error) return null;
  const root = res.data as {
    status?: boolean;
    body?: { payment?: unknown } & Record<string, unknown>;
    payment?: unknown;
  };
  if (root?.status === false) return null;

  const embedded = root.body?.payment ?? root.payment;
  if (embedded != null && typeof embedded === "object") return embedded;

  const body = root.body;
  if (body && typeof body === "object") {
    const maybePayment = body as Record<string, unknown>;
    if (
      typeof maybePayment.status === "string" &&
      (maybePayment.id != null || maybePayment.amount != null)
    ) {
      return maybePayment;
    }
  }

  return null;
}

export async function requestPaymentCallbackById(
  post: ApiPost,
  paymentId: string,
) {
  const id = paymentId.trim();
  if (!id)
    return { success: false as const, message: "Payment id is required" };
  const res = await post(
    PAYMENT_CALLBACK,
    { payment_id: id },
    { skipErrorToast: true },
  );
  return parseLenientPaymentEnvelope(
    res.data,
    res.error,
    "تعذر تأكيد الدفع",
    "تم تأكيد الدفع",
  );
}

export async function requestStorePaymentId(
  post: ApiPost,
  payment: Record<string, unknown>,
) {
  const res = await post(
    STORE_PAYMENT_ID,
    { payment },
    { skipErrorToast: true },
  );
  return parseLenientPaymentEnvelope(
    res.data,
    res.error,
    "تعذر حفظ بيانات الدفع",
    "تم حفظ بيانات الدفع بنجاح",
  );
}

export function currentSubscriptionUrl(): string {
  return `${TENANT_OWNER}/subscription`;
}

export function parseCurrentSubscription(
  data: unknown,
): SubscriptionItem | null {
  const root = data as {
    status?: boolean;
    body?: { subscription?: SubscriptionItem };
  };
  if (!root?.status || !root.body?.subscription) return null;
  return root.body.subscription;
}

export async function requestCurrentSubscription(get: ApiGet) {
  const res = await get(currentSubscriptionUrl(), {
    skipErrorToast: true,
  });
  if (res.error) return null;
  return parseCurrentSubscription(res.data);
}

export async function requestRenewSubscription(
  post: ApiPost,
  paymentId: string,
  options?: {
    coupon_code?: string;
    package_id?: string;
  },
) {
  const id = paymentId.trim();
  if (!id)
    return { success: false as const, message: "Payment id is required" };
  const body: Record<string, unknown> = { payment_id: id };
  const cc = options?.coupon_code?.trim();
  if (cc) body.coupon_code = cc;
  const pk = options?.package_id?.trim();
  if (pk) body.package_id = pk;
  const res = await post(PAYMENT_CALLBACK, body, {
    skipErrorToast: true,
  });
  return parseLenientPaymentEnvelope(
    res.data,
    res.error,
    "تعذر تجديد الاشتراك",
    "تم تجديد الاشتراك بنجاح",
  );
}
