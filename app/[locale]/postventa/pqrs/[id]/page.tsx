/** @format */

import type { Metadata } from "next";
import { notFound, unstable_rethrow } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { pqrs_repository } from "@/server/domains/customer_care/pqrs/repository";
import { ServerApiError } from "@/server/lib/types";
import { PqrsDetail } from "@/modules/postventa/pqrs";

type Params = Promise<{ locale: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Titles" });
  return { title: t("pqrs") };
}

const PqrsDetailPage = async ({ params }: { params: Params }) => {
  const { id } = await params;
  const pqrsId = Number(id);
  if (!Number.isInteger(pqrsId) || pqrsId <= 0) notFound();
  try {
    const [pqrs, thread] = await Promise.all([
      pqrs_repository.get(pqrsId),
      // Sin conversación (versión anterior de centauro_cliente) la ficha sigue sirviendo.
      pqrs_repository.thread(pqrsId).catch((error) => {
        unstable_rethrow(error);
        return null;
      }),
    ]);
    return <PqrsDetail pqrs={pqrs} thread={thread} />;
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ServerApiError && error.status === 404) notFound();
    throw error;
  }
};

export default PqrsDetailPage;
