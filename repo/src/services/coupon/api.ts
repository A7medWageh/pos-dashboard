import { formatApiErrorMessage } from "@/lib/shared/errors";
import type { ApiPost } from "@/lib/http-types";
import type { ApplyCouponBody, ApplyCouponPayload, CancelCouponPayload } from "./types";

const PATH = "/coupon/apply-coupon";
const CANCEL_PATH = "/coupon/cancel-coupon";

export function parseApplyCouponResponse(data: unknown):
  | { ok: true; message: string; body: ApplyCouponBody }
  | { ok: false; message: string } {
  const root = data as {
    status?: boolean;
    message?: string;
    body?: ApplyCouponBody;
  };
  if (!root || typeof root !== "object") {
    return { ok: false, message: "تعذر تطبيق الكوبون" };
  }
  if (!root.status) {
    return {
      ok: false,
      message: root.message?.trim() || "تعذر تطبيق الكوبون",
    };
  }
  if (root.body == null || typeof root.body !== "object") {
    return {
      ok: false,
      message: root.message || "لا توجد بيانات سعر بعد الكوبون",
    };
  }
  return {
    ok: true,
    message: root.message || "تم تطبيق الكوبون بنجاح",
    body: root.body as ApplyCouponBody,
  };
}

export async function requestApplyCoupon(
  post: ApiPost,
  payload: ApplyCouponPayload,
) {
  const res = await post(PATH, payload, { skipErrorToast: true });
  if (res.error) {
    return { ok: false as const, message: formatApiErrorMessage(res.error) };
  }
  return parseApplyCouponResponse(res.data);
}

export function parseCancelCouponResponse(data: unknown):
  | { ok: true; message: string }
  | { ok: false; message: string } {
  const root = data as {
    status?: boolean;
    message?: string;
  };
  if (!root || typeof root !== "object") {
    return { ok: false, message: "تعذر إلغاء الكوبون" };
  }
  if (!root.status) {
    return {
      ok: false,
      message: root.message?.trim() || "تعذر إلغاء الكوبون",
    };
  }
  return {
    ok: true,
    message: root.message || "تم إلغاء الكوبون بنجاح",
  };
}

export async function requestCancelCoupon(
  post: ApiPost,
  payload: CancelCouponPayload,
) {
  const res = await post(CANCEL_PATH, payload, { skipErrorToast: true });
  if (res.error) {
    return { ok: false as const, message: formatApiErrorMessage(res.error) };
  }
  return parseCancelCouponResponse(res.data);
}
