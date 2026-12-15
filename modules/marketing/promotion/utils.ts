/** @format */

import type { IPromotion, IPromotionFormValues, IPromotionInput } from "./models/promotion.interface";

/** `2026-12-10T08:00:00` (draco, hora de Colombia) → valor de `<input type='datetime-local'>`. */
export const toInputDateTime = (value?: string | null) => (value ? value.slice(0, 16) : "");
/** Al revés: draco espera segundos. */
export const fromInputDateTime = (value: string) => (value.length === 16 ? `${value}:00` : value);

const localNow = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

const str = (value: number | null | undefined) => (value == null ? "" : String(value));
const num = (value: string | number) => (value === "" || value == null ? null : Number(value));
const bool = (value: string | boolean) => value === true || value === "true";

export const toFormValues = (promotion?: IPromotion | null): IPromotionFormValues => ({
  name: promotion?.name ?? "",
  description: promotion?.description ?? "",
  type: promotion?.type ?? "TIMED_PRICE",
  discount_type: promotion?.discount_type ?? "PERCENT",
  discount_value: str(promotion?.discount_value),
  buy_quantity: str(promotion?.buy_quantity ?? (promotion ? null : 3)),
  pay_quantity: str(promotion?.pay_quantity ?? (promotion ? null : 2)),
  min_quantity: str(promotion?.min_quantity ?? (promotion ? null : 2)),
  pack_price: str(promotion?.pack_price),
  combinable: String(promotion?.combinable ?? true),
  active: String(promotion?.active ?? true),
  starts_at: promotion ? toInputDateTime(promotion.starts_at) : localNow(),
  ends_at: toInputDateTime(promotion?.ends_at),
  product_ids: (promotion?.product_ids ?? []).map(String),
  category_ids: (promotion?.category_ids ?? []).map(String),
  pack_items: promotion?.pack_items?.length
    ? promotion.pack_items.map((item) => ({ product_id: String(item.product_id), quantity: String(item.quantity) }))
    : [
        { product_id: "", quantity: "1" },
        { product_id: "", quantity: "1" },
      ],
});

/** Solo se envían los campos del tipo elegido; draco igual descarta los demás. */
export const toPayload = (values: IPromotionFormValues): IPromotionInput => {
  const isPack = values.type === "PACK";
  const usesDiscount = values.type === "TIMED_PRICE" || values.type === "QUANTITY_DISCOUNT";
  return {
    name: values.name.trim(),
    description: values.description.trim() || null,
    type: values.type,
    discount_type: usesDiscount ? values.discount_type : null,
    discount_value: usesDiscount ? num(values.discount_value) : null,
    buy_quantity: values.type === "BUY_X_PAY_Y" ? num(values.buy_quantity) : null,
    pay_quantity: values.type === "BUY_X_PAY_Y" ? num(values.pay_quantity) : null,
    min_quantity: values.type === "QUANTITY_DISCOUNT" ? num(values.min_quantity) : null,
    pack_price: isPack ? num(values.pack_price) : null,
    combinable: bool(values.combinable),
    active: bool(values.active),
    starts_at: fromInputDateTime(values.starts_at),
    ends_at: values.ends_at ? fromInputDateTime(values.ends_at) : null,
    product_ids: isPack ? [] : values.product_ids.map(Number),
    category_ids: isPack ? [] : values.category_ids.map(Number),
    pack_items: isPack
      ? values.pack_items
          .filter((item) => item.product_id)
          .map((item) => ({ product_id: Number(item.product_id), quantity: Number(item.quantity) || 1 }))
      : [],
  };
};

/**
 * `2026-12-10T08:00:00` → `10/12/26, 8:00 a. m.` (sin conversión de zona: ya viene en hora de Colombia).
 * Con `withTime=false` solo la fecha, para listados y resúmenes.
 */
export const formatLocalDateTime = (value?: string | null, locale = "es-CO", withTime = true) => {
  if (!value) return "—";
  const [date, time = "00:00"] = value.split("T");
  const [y, m, d] = (date ?? "").split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  if (!y || !m || !d) return value;
  const options: Intl.DateTimeFormatOptions = withTime ? { dateStyle: "short", timeStyle: "short" } : { dateStyle: "medium" };
  return new Intl.DateTimeFormat(locale, options).format(new Date(y, m - 1, d, hh ?? 0, mm ?? 0));
};
