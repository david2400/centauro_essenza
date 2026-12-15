/** @format */

"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "@repo/ui/form/scenes/form-field";
import { FormCheckboxField } from "@repo/ui/form/scenes/form-checkbox";
import { Buttons } from "@repo/ui/buttons/scenes";
import {
  HiOutlineBolt,
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineCube,
  HiOutlineFunnel,
  HiOutlineGift,
  HiOutlinePlus,
  HiOutlineReceiptPercent,
  HiOutlineSparkles,
  HiOutlineSquare3Stack3D,
  HiOutlineTag,
  HiOutlineTrash,
} from "react-icons/hi2";
import { ChoiceCard, FormSection, ModalFormFooter, Segmented, SwitchField } from "@/components/form-sections";
import { ProductLookupField, ProductMultiLookupField } from "@/components/async-combobox";
import { cn } from "@/lib/utils";
import type { ICategoryOption, IPromotionFormValues } from "../models/promotion.interface";
import { usePromotionSchema } from "../schemas/promotion.schema";
import { usePromotionSummary } from "../components/use-promotion-summary";

const TYPES = ["TIMED_PRICE", "BUY_X_PAY_Y", "QUANTITY_DISCOUNT", "PACK"] as const;
const TYPE_ICONS = {
  TIMED_PRICE: HiOutlineClock,
  BUY_X_PAY_Y: HiOutlineGift,
  QUANTITY_DISCOUNT: HiOutlineSquare3Stack3D,
  PACK: HiOutlineCube,
} as const;
const MAX_PACK_ITEMS = 10;

/**
 * Alta y edición de una promoción automática, por secciones: tipo, regla (con resumen en vivo), a qué aplica,
 * vigencia y comportamiento con cupones. Solo se muestran los campos del tipo elegido.
 */
export const FormPromotion = ({
  initialValues,
  categories,
  mode,
  onSubmit,
  onCancel,
}: {
  initialValues: IPromotionFormValues;
  categories: ICategoryOption[];
  mode: "create" | "edit";
  onSubmit: (values: IPromotionFormValues) => Promise<void>;
  onCancel?: () => void;
}) => {
  const t = useTranslations("Administre.promotion");
  const tForm = useTranslations("Administre.promotion.form");
  const tCommon = useTranslations("Administre.common");
  const schema = usePromotionSchema();
  const summarize = usePromotionSummary();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting, isDirty, errors },
  } = useForm<IPromotionFormValues>({ resolver: zodResolver(schema), defaultValues: initialValues, mode: "onTouched" });
  const pack = useFieldArray({ control, name: "pack_items" });

  const watched = useWatch({ control });
  const type = watched.type ?? "TIMED_PRICE";
  const isPercent = watched.discount_type !== "AMOUNT";
  const usesDiscount = type === "TIMED_PRICE" || type === "QUANTITY_DISCOUNT";
  const summary = summarize({
    type,
    discount_type: watched.discount_type,
    discount_value: watched.discount_value,
    buy_quantity: watched.buy_quantity,
    pay_quantity: watched.pay_quantity,
    min_quantity: watched.min_quantity,
    pack_price: watched.pack_price,
    ends_at: watched.ends_at,
    pack_items: (watched.pack_items ?? []).map((item) => ({ product_id: item?.product_id ?? "", quantity: item?.quantity ?? "" })),
  });

  const categoryItems = useMemo(
    () => categories.map((category) => ({ id: category.id, value: String(category.id), label: category.name })),
    [categories],
  );
  const packError = errors.pack_items?.message ?? errors.pack_items?.root?.message;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className='flex flex-col gap-4 pb-1'>
      <FormSection icon={HiOutlineTag} title={tForm("kind.title")} hint={tForm("kind.hint")}>
        <div role='radiogroup' aria-label={t("fields.type")} className='col-span-12 grid gap-3 sm:grid-cols-2'>
          {TYPES.map((option) => (
            <ChoiceCard
              key={option}
              name='promotion-type'
              value={option}
              icon={TYPE_ICONS[option]}
              title={t(`types.${option}`)}
              description={tForm(`typeDescriptions.${option}`)}
              selected={type === option}
              disabled={mode === "edit" && type !== option}
              onSelect={() => setValue("type", option, { shouldDirty: true, shouldValidate: false })}
            />
          ))}
        </div>
        {mode === "edit" ? <p className='col-span-12 -mt-1 text-xs text-muted-foreground'>{tForm("kind.locked")}</p> : null}
        <FormField
          controller={{ control, name: "name" }}
          label={t("fields.name")}
          required
          autoFocus
          maxLength={160}
          placeholder={tForm(`placeholders.name.${type}`)}
          className='col-span-12 md:col-span-7'
        />
        <FormField
          controller={{ control, name: "description" }}
          label={`${t("fields.description")} (${tForm("optional").toLowerCase()})`}
          maxLength={500}
          placeholder={tForm("placeholders.description")}
          className='col-span-12 md:col-span-5'
        />
      </FormSection>

      <FormSection icon={HiOutlineReceiptPercent} title={tForm("rule.title")} hint={tForm(`rule.hints.${type}`)}>
        {usesDiscount ? (
          <>
            <div className='col-span-12 flex flex-wrap items-center gap-3 sm:col-span-6'>
              <span className='text-sm font-medium text-foreground'>{t("fields.discountType")}</span>
              <Segmented
                label={t("fields.discountType")}
                value={isPercent ? "PERCENT" : "AMOUNT"}
                options={[
                  { value: "PERCENT", label: t("discountTypes.PERCENT") },
                  { value: "AMOUNT", label: t("discountTypes.AMOUNT") },
                ]}
                onChange={(value) => setValue("discount_type", value, { shouldDirty: true })}
              />
            </div>
            <FormField
              controller={{ control, name: "discount_value" }}
              label={isPercent ? t("fields.discountPercent") : t("fields.discountAmount")}
              required
              type='number'
              inputMode='decimal'
              min={0}
              max={isPercent ? 100 : undefined}
              step={isPercent ? "1" : "100"}
              placeholder='0'
              suffix={<span>{isPercent ? "%" : tForm("perUnit")}</span>}
              classNameInput='tabular-nums'
              className='col-span-12 sm:col-span-6'
            />
          </>
        ) : null}
        {type === "QUANTITY_DISCOUNT" ? (
          <FormField
            controller={{ control, name: "min_quantity" }}
            label={t("fields.minQuantity")}
            required
            type='number'
            inputMode='numeric'
            min={2}
            max={999}
            step='1'
            suffix={<span>{tForm("units")}</span>}
            classNameInput='tabular-nums'
            className='col-span-12 sm:col-span-6'
          />
        ) : null}
        {type === "BUY_X_PAY_Y" ? (
          <>
            <FormField
              controller={{ control, name: "buy_quantity" }}
              label={t("fields.buyQuantity")}
              required
              type='number'
              inputMode='numeric'
              min={2}
              max={99}
              step='1'
              suffix={<span>{tForm("units")}</span>}
              classNameInput='tabular-nums'
              className='col-span-6'
            />
            <FormField
              controller={{ control, name: "pay_quantity" }}
              label={t("fields.payQuantity")}
              required
              type='number'
              inputMode='numeric'
              min={1}
              max={98}
              step='1'
              suffix={<span>{tForm("units")}</span>}
              classNameInput='tabular-nums'
              className='col-span-6'
            />
          </>
        ) : null}
        {type === "PACK" ? (
          <>
            <FormField
              controller={{ control, name: "pack_price" }}
              label={t("fields.packPrice")}
              required
              type='number'
              inputMode='decimal'
              min={0}
              step='100'
              placeholder='0'
              prefix='$'
              classNameInput='tabular-nums'
              className='col-span-12 sm:col-span-6'
            />
            <div className='col-span-12 grid gap-2'>
              <div className='flex items-center justify-between gap-2'>
                <span className='text-sm font-medium text-foreground'>{t("fields.packItems")}</span>
                <span className='text-xs tabular-nums text-muted-foreground'>
                  {tForm("packCount", { count: pack.fields.length, max: MAX_PACK_ITEMS })}
                </span>
              </div>
              <ul className='grid gap-2'>
                {pack.fields.map((field, index) => (
                  <li key={field.id} className='grid grid-cols-[minmax(0,1fr)_7rem_auto] items-end gap-2'>
                    <ProductLookupField<IPromotionFormValues>
                      control={control}
                      name={`pack_items.${index}.product_id`}
                      label={index === 0 ? tForm("packProduct") : undefined}
                      placeholder={tForm("packProductPlaceholder")}
                    />
                    <FormField
                      controller={{ control, name: `pack_items.${index}.quantity` }}
                      label={index === 0 ? tForm("packQuantity") : undefined}
                      aria-label={tForm("packQuantity")}
                      type='number'
                      inputMode='numeric'
                      min={1}
                      max={99}
                      step='1'
                      classNameInput='tabular-nums text-right'
                    />
                    <Buttons
                      type='button'
                      variant='ghost'
                      size='icon'
                      aria-label={tForm("packRemove", { index: index + 1 })}
                      disabled={pack.fields.length <= 1}
                      className='text-muted-foreground hover:bg-destructive/10 hover:text-destructive'
                      onClick={() => pack.remove(index)}>
                      <HiOutlineTrash className='h-4 w-4' aria-hidden='true' />
                    </Buttons>
                  </li>
                ))}
              </ul>
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <Buttons
                  type='button'
                  variant='outline'
                  size='sm'
                  disabled={pack.fields.length >= MAX_PACK_ITEMS}
                  onClick={() => pack.append({ product_id: "", quantity: "1" })}>
                  <HiOutlinePlus className='h-4 w-4' aria-hidden='true' />
                  {tForm("packAdd")}
                </Buttons>
                {packError ? (
                  <p role='alert' className='text-xs font-medium text-destructive'>
                    {packError}
                  </p>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
        <div
          aria-live='polite'
          className={cn(
            "col-span-12 flex items-start gap-2 rounded-xl border border-dashed px-4 py-3 text-sm",
            summary ? "border-primary/30 bg-primary/5 text-foreground" : "border-border bg-muted/30 text-muted-foreground",
          )}>
          <HiOutlineSparkles className={cn("mt-0.5 h-4 w-4 shrink-0", summary ? "text-primary" : "")} aria-hidden='true' />
          <span>{summary ?? tForm("summaryMissing")}</span>
        </div>
      </FormSection>

      {type !== "PACK" ? (
        <FormSection icon={HiOutlineFunnel} title={tForm("targets.title")} hint={tForm("targets.hint")}>
          {categoryItems.length > 0 ? (
            <div role='group' aria-label={t("fields.categories")} className='col-span-12 flex min-w-0 flex-col gap-1.5 md:col-span-6'>
              <span className='text-xs font-medium text-foreground'>{t("fields.categories")}</span>
              <div className='max-h-52 overflow-y-auto rounded-lg border border-border bg-card p-2'>
                <FormCheckboxField controller={{ control, name: "category_ids" }} items={categoryItems} />
              </div>
            </div>
          ) : null}
          <ProductMultiLookupField<IPromotionFormValues>
            control={control}
            name='product_ids'
            label={t("fields.products")}
            className={cn("col-span-12", categoryItems.length > 0 && "md:col-span-6")}
          />
        </FormSection>
      ) : null}

      <FormSection icon={HiOutlineCalendarDays} title={tForm("validity.title")} hint={tForm("validity.hint")}>
        <FormField
          controller={{ control, name: "starts_at" }}
          label={t("fields.startsAt")}
          required
          type='datetime-local'
          className='col-span-12 sm:col-span-6'
        />
        <FormField
          controller={{ control, name: "ends_at" }}
          label={type === "TIMED_PRICE" ? t("fields.endsAt") : `${t("fields.endsAt")} (${tForm("optional").toLowerCase()})`}
          required={type === "TIMED_PRICE"}
          type='datetime-local'
          className='col-span-12 sm:col-span-6'
        />
        <p className='col-span-12 -mt-1 text-xs text-muted-foreground'>{tForm("validity.timezone")}</p>
      </FormSection>

      <FormSection icon={HiOutlineBolt} title={tForm("behavior.title")}>
        <div className='col-span-12 grid gap-3'>
          <SwitchField
            control={control}
            name='combinable'
            id='promotion-combinable'
            label={t("fields.combinable")}
            description={tForm("behavior.combinable")}
          />
          <SwitchField
            control={control}
            name='active'
            id='promotion-active'
            label={tCommon("active")}
            description={tForm("behavior.active")}
          />
        </div>
      </FormSection>

      <ModalFormFooter
        note={tForm("requiredHint")}
        cancelLabel={tCommon("cancel")}
        onCancel={onCancel}
        submitting={isSubmitting}
        submitDisabled={mode === "edit" && !isDirty}
        submitLabel={mode === "edit" ? tForm("submitEdit") : tForm("submitCreate")}
      />
    </form>
  );
};
