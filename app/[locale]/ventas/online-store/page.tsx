/** @format */

import { unstable_rethrow } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { get_storefront_setup } from "@/server/domains/sales/storefront-setup/queries";
import { ServerApiError } from "@/server/lib/types";
import { StorefrontSetupScene } from "@/modules/ventas/storefrontSetup";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Titles" });
  const tModule = await getTranslations({ locale, namespace: "Administre.storefrontSetup" });

  return { title: t("onlineStore"), description: tModule("description") };
}

const OnlineStorePage = async () => {
  try {
    const setup = await get_storefront_setup();
    return <StorefrontSetupScene setup={setup} />;
  } catch (error) {
    unstable_rethrow(error);
    // 403 (sin VENTAS.VER) o draco sin el endpoint: se explica en la pantalla en vez de la página de error.
    if (error instanceof ServerApiError && (error.status === 403 || error.status === 404)) {
      return <StorefrontSetupScene setup={null} loadStatus={error.status} />;
    }
    throw error;
  }
};

export default OnlineStorePage;
