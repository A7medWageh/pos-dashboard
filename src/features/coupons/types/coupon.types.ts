export type CouponStatus = 'نشط' | 'غير نشط' | 'منتهي' | 'قادم';
export type DiscountType = 'نسبة مئوية' | 'مبلغ ثابت';
export type CouponPeriod = '1_month' | '3_months' | '6_months' | '1_year';

export interface Coupon {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  /** Formatted display value, e.g. "25%" or "100 ر.س". */
  discountValue: string;
  /** Raw numeric discount value for the edit form. */
  discountRaw: number;
  discountType: DiscountType;
  startDate: string;
  endDate: string;
  status: CouponStatus;
  maxUsers: number;
  currentUsers: number;
  /** Raw `apply_to` value coming from the API. */
  applicableTo: string;
  /** `period` value coming from the API (`1_month`, `3_months`, `6_months`, `1_year`). */
  period: string;
  deletable: boolean;
}

export interface BeneficiaryCompany {
  id: string;
  companyName: string;
  companyOwner: string;
  initial: string;
  couponCode: string;
  discountValue: string;
  appliedTo: string;
  usedAt: string;
  usedAtTime: string;
  status: 'نشط' | 'منتهي' | 'غير نشط';
}

/** Option returned by `GET /coupon/applicable-models`. */
export interface ApplicableModel {
  value: string;
  label: string;
}

/** Single row of `GET /coupon/coupon/{id}/usages`. */
export interface CouponUsage {
  id: string;
  companyName: string;
  usedAt: string;
}

export interface CreateCouponDto {
  code: string;
  titleAr: string;
  titleEn: string;
  discountType: DiscountType;
  discountValue: string;
  maxUsers: number;
  applicableTo: string;
  startDate: string;
  endDate: string;
  period: CouponPeriod;
  status: CouponStatus;
}

export interface UpdateCouponDto extends Partial<CreateCouponDto> {}
