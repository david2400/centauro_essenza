/** @format */

export {
  PROMOTION_DISCOUNT_TYPES,
  PROMOTION_STATUSES,
  PROMOTION_TYPES,
  type PromotionDiscountType,
  type PromotionDto as IPromotion,
  type PromotionInput as IPromotionInput,
  type PromotionStatus,
  type PromotionType,
} from "@/server/domains/promotions/campaigns/types";

export interface ICategoryOption {
  id: number;
  name: string;
}

/** Valores del formulario: ids como texto (los selectores los guardan así) y números como texto hasta validar. */
export interface IPromotionFormValues {
  name: string;
  description: string;
  type: "TIMED_PRICE" | "BUY_X_PAY_Y" | "QUANTITY_DISCOUNT" | "PACK";
  discount_type: "PERCENT" | "AMOUNT";
  discount_value: string | number;
  buy_quantity: string | number;
  pay_quantity: string | number;
  min_quantity: string | number;
  pack_price: string | number;
  combinable: string | boolean;
  active: string | boolean;
  starts_at: string;
  ends_at: string;
  product_ids: string[];
  category_ids: string[];
  pack_items: { product_id: string; quantity: string | number }[];
}
