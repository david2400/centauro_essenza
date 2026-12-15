/** @format */

"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatMoney } from "@/lib/format";
import { formatLocalDateTime } from "../utils";

type SummaryInput = {
  type: string;
  discount_type?: string | null;
  discount_value?: string | number | null;
  buy_quantity?: string | number | null;
  pay_quantity?: string | number | null;
  min_quantity?: string | number | null;
  pack_price?: string | number | null;
  ends_at?: string | null;
  pack_items?: { product_id: string | number; quantity: string | number }[];
};

const n = (value: unknown) => (value === "" || value == null ? NaN : Number(value));

/**
 * Regla de la promoción en una frase ("Lleva 3, paga 2: ahorra 33 %"). La usan el listado y el resumen en vivo del
 * formulario. Devuelve `null` si faltan datos para describirla.
 */
export const usePromotionSummary = () => {
  const t = useTranslations("Administre.promotion.summary");
  const dateLocale = useLocale() === "en" ? "en-US" : "es-CO";

  const discount = (input: SummaryInput) => {
    const value = n(input.discount_value);
    if (!(value > 0)) return null;
    return input.discount_type === "AMOUNT" ? t("amountOff", { value: formatMoney(value) }) : t("percentOff", { value });
  };

  return (input: SummaryInput): string | null => {
    switch (input.type) {
      case "TIMED_PRICE": {
        const off = discount(input);
        if (!off) return null;
        return input.ends_at ? t("timed", { discount: off, until: formatLocalDateTime(input.ends_at, dateLocale, false) }) : t("timedNoEnd", { discount: off });
      }
      case "QUANTITY_DISCOUNT": {
        const off = discount(input);
        const min = n(input.min_quantity);
        return off && min >= 2 ? t("quantity", { min, discount: off }) : null;
      }
      case "BUY_X_PAY_Y": {
        const buy = n(input.buy_quantity);
        const pay = n(input.pay_quantity);
        if (!(buy >= 2) || !(pay >= 1) || pay >= buy) return null;
        return t("buyPay", { buy, pay, saving: Math.round(((buy - pay) / buy) * 100) });
      }
      case "PACK": {
        const price = n(input.pack_price);
        const items = (input.pack_items ?? []).filter((item) => item.product_id !== "" && item.product_id != null);
        const units = items.reduce((sum, item) => sum + (n(item.quantity) || 0), 0);
        if (!(price > 0) || units < 2) return null;
        return t("pack", { units, products: items.length, price: formatMoney(price) });
      }
      default:
        return null;
    }
  };
};
