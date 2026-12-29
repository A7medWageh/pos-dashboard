import type { ApplyCouponBody } from "@/services/coupon/types";

/** Checkout totals shown on payment-success invoice (SAR, not halalas). */
export type PaymentInvoicePricing = {
  price: number;
  discount_amount: number;
  tax: number;
  total: number;
};

const STORAGE_KEY = "7l_payment_invoice_pricing";

type PackagePricingSource = {
  price?: number | null;
  price_before_discount?: number | null;
  tax?: number | null;
  total?: number | null;
};

function num(v: unknown): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

export function buildInvoicePricingFromCoupon(
  coupon: ApplyCouponBody,
  pkg?: PackagePricingSource | null,
): PaymentInvoicePricing {
  const listPrice =
    num(coupon.price_before_discount) ||
    num(pkg?.price_before_discount) ||
    num(pkg?.price);
  const discount =
    coupon.discount_amount != null && !Number.isNaN(Number(coupon.discount_amount))
      ? num(coupon.discount_amount)
      : Math.max(
          0,
          listPrice - num(coupon.discounted_price ?? coupon.price ?? listPrice),
        );
  return {
    price: listPrice,
    discount_amount: discount,
    tax: num(coupon.tax ?? pkg?.tax),
    total: num(coupon.total ?? pkg?.total),
  };
}

export function buildInvoicePricingFromPackage(
  pkg: PackagePricingSource,
): PaymentInvoicePricing {
  return {
    price: num(pkg.price),
    discount_amount: 0,
    tax: num(pkg.tax),
    total: num(pkg.total),
  };
}

export function setPaymentInvoicePricing(pricing: PaymentInvoicePricing) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pricing));
  } catch {
    /* ignore */
  }
}

export function readPaymentInvoicePricing(): PaymentInvoicePricing | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw) as Partial<PaymentInvoicePricing>;
    if (o == null || typeof o !== "object") return null;
    return {
      price: num(o.price),
      discount_amount: num(o.discount_amount),
      tax: num(o.tax),
      total: num(o.total),
    };
  } catch {
    return null;
  }
}

export function clearPaymentInvoicePricing() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
