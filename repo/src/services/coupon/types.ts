export interface ApplyCouponPayload {
  code: string;
  model_id: number;
  model_type: "packages";
}

export interface CancelCouponPayload {
  code: string;
  model_id: number;
  model_type: "packages";
}

export interface ApplyCouponBody {
  code?: string;
  price_before_discount?: number;
  price?: number;
  price_before_tax?: number;
  discount_amount?: number;
  discounted_price?: number;
  tax?: number;
  total?: number;
}
