/** @format */

import { useTranslations } from "next-intl";
import { z } from "zod";

/** Refleja `Promotion.validated()` de draco para avisar antes de enviar; draco valida igual. */
export const usePromotionSchema = () => {
  const intl = useTranslations("Form");
  const t = useTranslations("Administre.promotion.validation");
  const required = { message: intl("requiredField") };
  const n = (value: unknown) => (value === "" || value == null ? NaN : Number(value));

  return z
    .object({
      name: z.string().trim().min(1, required).max(160, t("nameLength")),
      description: z.string().max(500, t("descriptionLength")),
      type: z.enum(["TIMED_PRICE", "BUY_X_PAY_Y", "QUANTITY_DISCOUNT", "PACK"]),
      discount_type: z.enum(["PERCENT", "AMOUNT"]),
      discount_value: z.union([z.string(), z.number()]),
      buy_quantity: z.union([z.string(), z.number()]),
      pay_quantity: z.union([z.string(), z.number()]),
      min_quantity: z.union([z.string(), z.number()]),
      pack_price: z.union([z.string(), z.number()]),
      combinable: z.union([z.boolean(), z.string()]),
      active: z.union([z.boolean(), z.string()]),
      starts_at: z.string().min(1, required),
      ends_at: z.string(),
      product_ids: z.array(z.string()),
      category_ids: z.array(z.string()),
      pack_items: z.array(z.object({ product_id: z.string(), quantity: z.union([z.string(), z.number()]) })),
    })
    .superRefine((v, ctx) => {
      const issue = (path: string, message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, path: [path], message });
      if (v.ends_at && v.starts_at && v.ends_at <= v.starts_at) issue("ends_at", t("dateRange"));
      if (v.type === "TIMED_PRICE" && !v.ends_at) issue("ends_at", t("endsRequired"));

      if (v.type === "TIMED_PRICE" || v.type === "QUANTITY_DISCOUNT") {
        const value = n(v.discount_value);
        if (!(value > 0)) issue("discount_value", t("discountPositive"));
        else if (v.discount_type === "PERCENT" && value > 100) issue("discount_value", t("percentMax"));
      }
      if (v.type === "QUANTITY_DISCOUNT") {
        const min = n(v.min_quantity);
        if (!Number.isInteger(min) || min < 2 || min > 999) issue("min_quantity", t("minQuantity"));
      }
      if (v.type === "BUY_X_PAY_Y") {
        const buy = n(v.buy_quantity);
        const pay = n(v.pay_quantity);
        if (!Number.isInteger(buy) || buy < 2 || buy > 99) issue("buy_quantity", t("buyPay"));
        if (!Number.isInteger(pay) || pay < 1 || pay >= buy) issue("pay_quantity", t("buyPay"));
      }
      if (v.type === "PACK") {
        if (!(n(v.pack_price) > 0)) issue("pack_price", t("packPrice"));
        const items = v.pack_items.filter((item) => item.product_id);
        const units = items.reduce((sum, item) => sum + (n(item.quantity) || 0), 0);
        if (items.some((item) => { const q = n(item.quantity); return !Number.isInteger(q) || q < 1 || q > 99; })) {
          issue("pack_items", t("packUnits"));
        } else if (units < 2) issue("pack_items", t("packMinUnits"));
        else if (new Set(items.map((item) => item.product_id)).size !== items.length) issue("pack_items", t("packDuplicate"));
        else if (items.length > 10) issue("pack_items", t("packMaxItems"));
      } else if (v.product_ids.length + v.category_ids.length === 0) {
        issue("product_ids", t("targetsRequired"));
      }
    });
};
