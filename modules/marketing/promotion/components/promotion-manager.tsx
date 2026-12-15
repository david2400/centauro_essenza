/** @format */

"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@repo/ui/badges/scenes/badge";
import { HiOutlineCalendarDays, HiOutlineCheckCircle, HiOutlineCube, HiOutlineSparkles } from "react-icons/hi2";
import { CrudManager } from "@/components/crud-manager";
import type { GridColumn, GridFilter } from "@/components/data-grid";
import { FormSkeleton } from "@/components/feedback/form-skeleton";
import {
  PROMOTION_STATUSES,
  PROMOTION_TYPES,
  type ICategoryOption,
  type IPromotion,
  type PromotionStatus,
} from "../models/promotion.interface";
import { formatLocalDateTime } from "../utils";
import { usePromotionSummary } from "./use-promotion-summary";
import { deletePromotionServerAction } from "@/app/[locale]/marketing/promotions/actions";

// Se descarga al abrir el modal (no viaja con la página).
const PromotionForm = dynamic(() => import("./form").then((m) => m.PromotionForm), { loading: () => <FormSkeleton /> });

const STATUS_VARIANT: Record<PromotionStatus, "default" | "secondary" | "destructive" | "outline"> = {
  RUNNING: "default",
  SCHEDULED: "secondary",
  ENDED: "outline",
  INACTIVE: "destructive",
};

/** Promociones automáticas: regla en una frase, vigencia en hora de Colombia y estado calculado por draco. */
export const PromotionManager = ({ initialData, categories }: { initialData: IPromotion[]; categories: ICategoryOption[] }) => {
  const t = useTranslations("Administre.promotion");
  const tCommon = useTranslations("Administre.common");
  const tCrud = useTranslations("Crud");
  const locale = useLocale();
  const summarize = usePromotionSummary();
  const dateLocale = locale === "en" ? "en-US" : "es-CO";

  const columns = useMemo<GridColumn<IPromotion>[]>(() => {
    const rule = (row: IPromotion) =>
      summarize({ ...row, pack_items: row.pack_items?.map((item) => ({ ...item })) }) ?? "—";
    const targets = (row: IPromotion) =>
      row.type === "PACK"
        ? t("targets.pack", { count: row.pack_items?.length ?? 0 })
        : [
            row.category_ids?.length ? t("targets.categories", { count: row.category_ids.length }) : null,
            row.product_ids?.length ? t("targets.products", { count: row.product_ids.length }) : null,
          ]
            .filter(Boolean)
            .join(" · ") || "—";
    const validity = (row: IPromotion) =>
      row.ends_at
        ? `${formatLocalDateTime(row.starts_at, dateLocale, false)} – ${formatLocalDateTime(row.ends_at, dateLocale, false)}`
        : t("validityOpen", { from: formatLocalDateTime(row.starts_at, dateLocale, false) });

    return [
      {
        id: "name",
        accessorKey: "name",
        header: t("fields.name"),
        meta: { label: t("fields.name"), hideable: false, exportValue: (row) => row.name },
        cell: ({ row }) => (
          <div className='flex min-w-0 flex-col'>
            <span className='font-semibold text-foreground'>{row.original.name}</span>
            <span className='text-xs text-muted-foreground'>{t(`types.${row.original.type}`)}</span>
          </div>
        ),
      },
      {
        id: "rule",
        header: t("fields.rule"),
        enableSorting: false,
        meta: { label: t("fields.rule"), exportValue: rule },
        cell: ({ row }) => <span className='text-sm'>{rule(row.original)}</span>,
      },
      {
        id: "targets",
        header: t("fields.targets"),
        enableSorting: false,
        meta: { label: t("fields.targets"), exportValue: targets },
        cell: ({ row }) => <span className='text-sm text-muted-foreground'>{targets(row.original)}</span>,
      },
      {
        id: "validity",
        header: t("fields.validity"),
        accessorKey: "starts_at",
        meta: { label: t("fields.validity"), exportValue: validity },
        cell: ({ row }) => <span className='text-sm tabular-nums text-muted-foreground'>{validity(row.original)}</span>,
      },
      {
        id: "combinable",
        header: t("fields.combinable"),
        enableSorting: false,
        meta: {
          label: t("fields.combinable"),
          defaultHidden: true,
          exportValue: (row) => (row.combinable ? tCommon("yes") : tCommon("no")),
        },
        cell: ({ row }) => (row.original.combinable ? tCommon("yes") : tCommon("no")),
      },
      {
        id: "status",
        header: tCommon("status"),
        enableSorting: false,
        meta: { label: tCommon("status"), exportValue: (row) => t(`statuses.${row.status}`) },
        cell: ({ row }) => <Badge variant={STATUS_VARIANT[row.original.status]}>{t(`statuses.${row.original.status}`)}</Badge>,
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps -- summarize depende solo de las traducciones.
  }, [t, tCommon, dateLocale]);

  const filters = useMemo<GridFilter<IPromotion>[]>(
    () => [
      {
        id: "status",
        label: tCommon("status"),
        options: PROMOTION_STATUSES.map((status) => ({ value: status, label: t(`statuses.${status}`) })),
        accessor: (row) => row.status,
      },
      {
        id: "type",
        label: t("fields.type"),
        options: PROMOTION_TYPES.map((type) => ({ value: type, label: t(`types.${type}`) })),
        accessor: (row) => row.type,
      },
    ],
    [t, tCommon],
  );

  const running = initialData.filter((row) => row.status === "RUNNING").length;
  const scheduled = initialData.filter((row) => row.status === "SCHEDULED").length;
  const packs = initialData.filter((row) => row.type === "PACK" && row.status === "RUNNING").length;

  return (
    <CrudManager<IPromotion>
      gridId='promociones'
      namespace='Administre.promotion'
      icon={HiOutlineSparkles}
      eyebrow={tCrud("domains.marketing")}
      data={initialData}
      columns={columns}
      filters={filters}
      modalSize='xl'
      stats={[
        { label: t("total"), value: initialData.length, icon: HiOutlineSparkles },
        { label: t("runningCount"), value: running, icon: HiOutlineCheckCircle, tone: "success" },
        { label: t("scheduledCount"), value: scheduled, icon: HiOutlineCalendarDays },
        { label: t("packsCount"), value: packs, icon: HiOutlineCube },
      ]}
      rowLabel={(row) => row.name ?? `#${row.id}`}
      searchPlaceholder={t("searchPlaceholder")}
      searchText={(row) => `${row.name ?? ""} ${row.description ?? ""} ${t(`types.${row.type}`)}`}
      renderForm={(item, close) => <PromotionForm promotion={item} categories={categories} handleClose={close} />}
      onDelete={(id) => deletePromotionServerAction(id)}
    />
  );
};
