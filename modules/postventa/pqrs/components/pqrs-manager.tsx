/** @format */

"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Badge } from "@repo/ui/badges/scenes/badge";
import {
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineCheckBadge,
  HiOutlineExclamationTriangle,
  HiOutlineEye,
  HiOutlineInboxArrowDown,
  HiOutlineInbox,
} from "react-icons/hi2";
import { CrudManager } from "@/components/crud-manager";
import type { GridColumn, GridFilter } from "@/components/data-grid";
import { formatApiDate, formatLocalDate, formatNumber } from "@/lib/format";
import { Link } from "@/shared/i18n/routing";
import type { PageResult } from "@/shared/models/pagination";
import {
  PQRS_HREF,
  PQRS_STATUS_FILTERS,
  PQRS_STATUS_VARIANT,
  PQRS_TYPES,
  type IPqrsStats,
  type IPqrsSummary,
} from "../models/pqrs.interface";

/**
 * Bandeja de PQRS de la tienda: radicado, solicitante, tipo, plazo legal (15 días hábiles) y estado. Las vencidas se
 * resaltan; el detalle tiene la conversación y la respuesta oficial.
 */
export const PqrsManager = ({ page, stats }: { page: PageResult<IPqrsSummary>; stats: IPqrsStats | null }) => {
  const router = useRouter();
  const t = useTranslations("Administre.pqrs");
  const tStatus = useTranslations("Administre.pqrs.statuses");
  const tType = useTranslations("Administre.pqrs.types");
  const tCrud = useTranslations("Crud");

  const columns = useMemo<GridColumn<IPqrsSummary>[]>(
    () => [
      {
        id: "radicado",
        header: t("fields.radicado"),
        enableSorting: false,
        meta: { label: t("fields.radicado"), hideable: false, exportValue: (row) => row.radicado },
        cell: ({ row }) => (
          <div className='min-w-0'>
            <Link href={`${PQRS_HREF}/${row.original.id}`} className='font-mono font-semibold hover:text-primary hover:underline'>
              {row.original.radicado}
            </Link>
            <p className='text-xs text-muted-foreground'>{formatApiDate(row.original.created_at)}</p>
          </div>
        ),
      },
      {
        id: "subject",
        header: t("fields.subject"),
        enableSorting: false,
        meta: { label: t("fields.subject"), exportValue: (row) => row.subject },
        cell: ({ row }) => (
          <div className='min-w-0 max-w-[22rem]'>
            <p className='truncate text-sm font-medium'>{row.original.subject}</p>
            <p className='text-xs text-muted-foreground'>
              {tType(row.original.type)}
              {row.original.order_number ? ` · ${t("orderShort", { number: row.original.order_number })}` : ""}
            </p>
          </div>
        ),
      },
      {
        id: "customer",
        header: t("fields.customer"),
        enableSorting: false,
        meta: { label: t("fields.customer"), exportValue: (row) => `${row.name} <${row.email}>` },
        cell: ({ row }) => (
          <div className='min-w-0 text-sm'>
            <p className='truncate'>{row.original.name}</p>
            <p className='truncate text-xs text-muted-foreground'>{row.original.email}</p>
          </div>
        ),
      },
      {
        id: "dueDate",
        header: t("fields.dueDate"),
        enableSorting: false,
        meta: { label: t("fields.dueDate"), exportValue: (row) => row.due_date },
        cell: ({ row }) => (
          <div className='grid gap-1 text-sm'>
            <span className='tabular-nums'>{formatLocalDate(row.original.due_date)}</span>
            {row.original.overdue ? (
              <Badge variant='destructive' className='w-fit'>
                {t("overdue")}
              </Badge>
            ) : null}
          </div>
        ),
      },
      {
        id: "status",
        header: t("fields.status"),
        enableSorting: false,
        meta: { label: t("fields.status"), exportValue: (row) => tStatus(row.status) },
        cell: ({ row }) => (
          <div className='grid gap-1'>
            <Badge variant={PQRS_STATUS_VARIANT[row.original.status] ?? "outline"} className='w-fit'>
              {tStatus(row.original.status)}
            </Badge>
            {row.original.assigned_to ? <span className='truncate text-xs text-muted-foreground'>{row.original.assigned_to}</span> : null}
          </div>
        ),
      },
    ],
    [t, tStatus, tType],
  );

  const filters: GridFilter<IPqrsSummary>[] = [
    { id: "status", label: t("fields.status"), options: PQRS_STATUS_FILTERS.map((value) => ({ value, label: t(`filters.${value}` as never) })) },
    { id: "type", label: t("fields.type"), options: PQRS_TYPES.map((value) => ({ value, label: tType(value) })) },
  ];

  return (
    <CrudManager<IPqrsSummary>
      mode='server'
      gridId='pqrs'
      namespace='Administre.pqrs'
      icon={HiOutlineInbox}
      eyebrow={tCrud("domains.aftersales")}
      page={page}
      columns={columns}
      filters={filters}
      searchPlaceholder={t("searchPlaceholder")}
      stats={
        stats
          ? [
              { label: t("stats.open"), value: formatNumber(stats.open), icon: HiOutlineChatBubbleBottomCenterText },
              {
                label: t("stats.overdue"),
                value: formatNumber(stats.overdue),
                icon: HiOutlineExclamationTriangle,
                tone: stats.overdue > 0 ? "danger" : "default",
                hint: t("stats.overdueHint"),
              },
              {
                label: t("stats.received"),
                value: formatNumber(stats.received),
                icon: HiOutlineInboxArrowDown,
                tone: stats.received > 0 ? "warning" : "default",
                hint: t("stats.receivedHint"),
              },
              { label: t("stats.answered30"), value: formatNumber(stats.answered30), icon: HiOutlineCheckBadge, tone: "success" },
            ]
          : undefined
      }
      rowLabel={(row) => row.radicado}
      extraRowActions={(row) => [{ label: t("view"), icon: HiOutlineEye, onSelect: () => router.push(`${PQRS_HREF}/${row.id}`) }]}
    />
  );
};
