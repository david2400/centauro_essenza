/** @format */

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { list_promotions } from "@/server/domains/promotions/campaigns/queries";
import { list_categories } from "@/server/domains/catalog/categories/queries";
import { PromotionManager } from "@/modules/marketing/promotion";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Administre.promotion" });
  return { title: t("title"), description: t("description") };
}

/** Promociones automáticas de la tienda: los productos se eligen con el buscador asíncrono del formulario. */
const PromotionsPage = async () => {
  const [promotions, categories] = await Promise.all([list_promotions(), list_categories()]);

  return (
    <PromotionManager
      initialData={promotions}
      categories={categories.filter((c) => c.id != null).map(({ id, name }) => ({ id: id as number, name: name ?? `#${id}` }))}
    />
  );
};

export default PromotionsPage;
