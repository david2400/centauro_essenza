/** @format */

"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { notify } from "@/components/notifications";
import { FormPromotion } from "../scenes/formPromotion";
import type { ICategoryOption, IPromotion, IPromotionFormValues } from "../models/promotion.interface";
import { toFormValues, toPayload } from "../utils";
import { savePromotionServerAction } from "@/app/[locale]/marketing/promotions/actions";

/** Contenedor del modal: arma el formulario y guarda en draco, que valida y responde el motivo si algo falta. */
export const PromotionForm = ({
  promotion,
  categories,
  handleClose,
}: {
  promotion?: IPromotion | null;
  categories: ICategoryOption[];
  handleClose?: (saved: boolean) => void;
}) => {
  const router = useRouter();
  const tCommon = useTranslations("Administre.common");
  const editing = promotion?.id != null;

  const submit = async (values: IPromotionFormValues) => {
    const result = await savePromotionServerAction(editing ? promotion!.id : null, toPayload(values));
    if (!result.success) {
      notify.error(tCommon("errorTitle"), result.error);
      return;
    }
    notify.success(editing ? tCommon("updatedSuccess") : tCommon("createdSuccess"), values.name);
    handleClose?.(true);
    router.refresh();
  };

  return (
    <FormPromotion
      initialValues={toFormValues(promotion)}
      categories={categories}
      mode={editing ? "edit" : "create"}
      onSubmit={submit}
      onCancel={() => handleClose?.(false)}
    />
  );
};
