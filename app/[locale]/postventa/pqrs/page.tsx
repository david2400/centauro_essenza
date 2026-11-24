/** @format */

import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/feedback/empty-state";
import { pqrs_repository } from "@/server/domains/customer_care/pqrs/repository";
import { parse_grid_query } from "@/server/lib/pagination";
import { ServerApiError } from "@/server/lib/types";
import { PqrsManager } from "@/modules/postventa/pqrs";
import { PQRS_GRID } from "./grid";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const STATUSES = new Set(["RECIBIDA", "EN_TRAMITE", "RESPONDIDA", "CERRADA"]);
const TYPES = new Set(["PETICION", "QUEJA", "RECLAMO", "SUGERENCIA", "FELICITACION"]);

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Titles" });
  const tModule = await getTranslations({ locale, namespace: "Administre.pqrs" });
  return { title: t("pqrs"), description: tModule("description") };
}

const PqrsPage = async ({ searchParams }: { searchParams: SearchParams }) => {
  const query = parse_grid_query(await searchParams, PQRS_GRID);
  const status = query.filters.status;
  const type = query.filters.type;
  try {
    const [page, stats] = await Promise.all([
      pqrs_repository.search({
        q: query.q,
        page: query.page,
        size: query.size,
        status: status && STATUSES.has(status) ? status : undefined,
        type: type && TYPES.has(type) ? type : undefined,
        overdue: status === "OVERDUE",
      }),
      pqrs_repository.stats().catch((error) => {
        unstable_rethrow(error);
        return null;
      }),
    ]);
    return <PqrsManager page={page} stats={stats} />;
  } catch (error) {
    unstable_rethrow(error);
    const t = await getTranslations("Administre.pqrs");
    const status_code = error instanceof ServerApiError ? error.status : 0;
    return (
      <EmptyState
        title={t("unavailable.title")}
        description={status_code === 403 ? t("unavailable.forbidden") : status_code === 404 ? t("unavailable.disabled") : t("unavailable.down")}
      />
    );
  }
};

export default PqrsPage;
