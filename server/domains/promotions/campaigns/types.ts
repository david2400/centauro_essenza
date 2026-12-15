/**
 * Promociones automáticas de la tienda (draco `/promotions/campaigns`). Espejo de `PromotionDtos.java`, en snake_case.
 * Las crea solo la tienda y aplican solo a lo que vende la tienda, igual que los cupones.
 */
export const PROMOTION_TYPES = ['TIMED_PRICE', 'BUY_X_PAY_Y', 'QUANTITY_DISCOUNT', 'PACK'] as const;
export type PromotionType = (typeof PROMOTION_TYPES)[number];

export const PROMOTION_DISCOUNT_TYPES = ['PERCENT', 'AMOUNT'] as const;
export type PromotionDiscountType = (typeof PROMOTION_DISCOUNT_TYPES)[number];

/** Estado calculado por draco en hora de Colombia. */
export const PROMOTION_STATUSES = ['RUNNING', 'SCHEDULED', 'ENDED', 'INACTIVE'] as const;
export type PromotionStatus = (typeof PROMOTION_STATUSES)[number];

export interface PromotionPackItemDto {
  product_id: number;
  quantity: number;
}

export interface PromotionDto {
  id: number;
  name: string;
  description: string | null;
  type: PromotionType;
  discount_type: PromotionDiscountType | null;
  discount_value: number | null;
  buy_quantity: number | null;
  pay_quantity: number | null;
  min_quantity: number | null;
  pack_price: number | null;
  combinable: boolean;
  active: boolean;
  /** Fecha y hora de Colombia, sin zona: `2026-12-10T08:00:00`. */
  starts_at: string;
  ends_at: string | null;
  product_ids: number[];
  category_ids: number[];
  pack_items: PromotionPackItemDto[];
  status: PromotionStatus;
}

/** Cuerpo de POST y PUT. Draco deja solo los campos del tipo y valida el resto. */
export interface PromotionInput {
  name: string;
  description?: string | null;
  type: PromotionType;
  discount_type?: PromotionDiscountType | null;
  discount_value?: number | null;
  buy_quantity?: number | null;
  pay_quantity?: number | null;
  min_quantity?: number | null;
  pack_price?: number | null;
  combinable: boolean;
  active: boolean;
  starts_at: string;
  ends_at?: string | null;
  product_ids?: number[];
  category_ids?: number[];
  pack_items?: PromotionPackItemDto[];
}
