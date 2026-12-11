/** @format */

import type { ComponentType, ReactNode } from "react";
import { useTranslations } from "next-intl";
import classNames from "classnames";
import {
  HiChevronRight,
  HiOutlineArchiveBox,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineExclamationTriangle,
} from "react-icons/hi2";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@repo/ui/items/scenes/item";
import { Panel as UiPanel } from "@repo/ui/panels/scenes/panel";
import { Link } from "@/shared/i18n/routing";
import { EmptyState } from "@/components/feedback/empty-state";
import { TrendChart } from "./trend-chart";
import { DASHBOARD_RANGES, type IDashboardData } from "../models/dashboard.interface";

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const integer = new Intl.NumberFormat("es-CO");
const formatMoney = (value?: number | null) => (value == null ? "—" : money.format(value));
const formatInt = (value?: number | null) => (value == null ? "—" : integer.format(value));
const formatPercent = (value?: number | null) => (value == null ? "—" : `${value.toFixed(1)}%`);

/** Variación con signo y texto; el color nunca va solo (lleva ▲/▼ y la cifra). */
const Delta = ({ value, label }: { value?: number | null; label: string }) => {
  if (value == null) return <p className='mt-1 h-4 text-xs text-muted-foreground'>&nbsp;</p>;
  const up = value >= 0;
  return (
    <p className='mt-1 flex items-center gap-1.5 text-xs text-muted-foreground'>
      <span
        className={classNames(
          "inline-flex items-center gap-0.5 rounded px-1 py-px font-medium tabular-nums",
          up ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
        )}>
        <span aria-hidden='true'>{up ? "▲" : "▼"}</span>
        {up ? "+" : ""}
        {value.toFixed(1)}%
      </span>
      <span className='truncate'>{label}</span>
    </p>
  );
};

/** Bloque del panel: `Panel` de `@repo/ui` con la densidad del dashboard (título de 15px y acción a la derecha). */
const Panel = ({
  title,
  description,
  children,
  action,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) => (
  <UiPanel
    title={<h2 className='text-[15px] font-semibold text-foreground'>{title}</h2>}
    description={description ? <span className='text-xs text-muted-foreground'>{description}</span> : undefined}
    toolbar={action}
    className={classNames("px-5 pb-5 pt-4", className)}
    headerClassName='grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0'
    contentClassName='flex-1 pt-3'>
    {children}
  </UiPanel>
);

/** Fila de "Requiere atención": ícono, título, explicación, cifra y enlace a donde se resuelve. */
const AttentionRow = ({
  icon: Icon,
  tone,
  title,
  hint,
  count,
  href,
  linkLabel,
}: {
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  tone: "warning" | "danger" | "success";
  title: string;
  hint: string;
  count: string;
  href: string;
  linkLabel: string;
}) => (
  <li>
    <Item asChild size='sm' className='group flex-nowrap rounded-xl px-2 hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring/40'>
      <Link href={href} aria-label={`${title}: ${count}. ${linkLabel}`}>
        <ItemMedia
          variant='icon'
          className={classNames(
            "size-9 rounded-lg border-0",
            tone === "warning" && "bg-warning/12 text-warning",
            tone === "danger" && "bg-destructive/10 text-destructive",
            tone === "success" && "bg-success/10 text-success",
          )}>
          <Icon className='h-[18px] w-[18px]' aria-hidden='true' />
        </ItemMedia>
        <ItemContent className='min-w-0 gap-0.5'>
          <ItemTitle className='truncate'>{title}</ItemTitle>
          <ItemDescription className='line-clamp-2 text-xs'>{hint}</ItemDescription>
        </ItemContent>
        <ItemActions className='gap-1'>
          <span className='rounded-md bg-muted px-2 py-0.5 text-sm font-semibold tabular-nums text-foreground'>{count}</span>
          <HiChevronRight
            className='h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5'
            aria-hidden='true'
          />
        </ItemActions>
      </Link>
    </Item>
  </li>
);

export const Dashboard = ({ data }: { data: IDashboardData }) => {
  const t = useTranslations("Dashboard");
  const { report, kpis, trends, funnel, pendingOrders, lowStock, rangeDays } = data;

  const tiles = [
    { label: t("revenue"), value: formatMoney(report?.total_revenue), delta: kpis?.revenue_growth },
    { label: t("orders"), value: formatInt(report?.total_orders), delta: kpis?.order_growth },
    { label: t("averageOrderValue"), value: formatMoney(report?.average_order_value), delta: kpis?.average_order_value_growth },
    { label: t("customers"), value: formatInt(report?.total_customers), delta: kpis?.customer_growth },
    { label: t("conversionRate"), value: formatPercent(report?.conversion_rate), delta: kpis?.conversion_rate_improvement },
    { label: t("refundRate"), value: formatPercent(report?.refund_rate), delta: null },
  ];

  const funnelSteps = funnel
    ? [
        { label: t("funnel.visitors"), value: funnel.visitors },
        { label: t("funnel.productViews"), value: funnel.product_views },
        { label: t("funnel.addToCart"), value: funnel.add_to_cart },
        { label: t("funnel.checkout"), value: funnel.checkout },
        { label: t("funnel.purchase"), value: funnel.purchase },
      ]
    : [];
  const funnelMax = Math.max(...funnelSteps.map((step) => step.value ?? 0), 1);
  const analyticsUnavailable = !report && !kpis && !trends && !funnel;
  const lowStockCount = lowStock?.length ?? null;
  const allClear = pendingOrders === 0 && lowStockCount === 0;

  return (
    <section className='flex w-full flex-col gap-6'>
      <header className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div className='min-w-0'>
          <p className='mb-0.5 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground'>{t("eyebrow")}</p>
          <h1 className='text-xl font-semibold tracking-tight text-foreground sm:text-[1.625rem] sm:leading-8'>{t("title")}</h1>
          <p className='mt-1 max-w-3xl text-sm text-muted-foreground'>{t("description", { days: rangeDays })}</p>
        </div>
        <nav
          aria-label={t("rangeLabel")}
          className='inline-flex shrink-0 items-center gap-0.5 self-start rounded-lg border border-border bg-card p-0.5 shadow-[0_1px_2px_hsl(var(--foreground)/0.04)] sm:self-auto'>
          {DASHBOARD_RANGES.map((days) => (
            <Link
              key={days}
              href={`/?range=${days}`}
              aria-current={days === rangeDays ? "true" : undefined}
              className={classNames(
                "rounded-md px-3 py-1.5 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/40",
                days === rangeDays
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}>
              {t("rangeOption", { days })}
            </Link>
          ))}
        </nav>
      </header>

      {analyticsUnavailable ? (
        <div
          role='status'
          className='flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-foreground'>
          <HiOutlineExclamationTriangle className='mt-0.5 h-4 w-4 shrink-0 text-warning' aria-hidden='true' />
          {t("analyticsUnavailable")}
        </div>
      ) : null}

      {/* Indicadores en una sola superficie, separados por líneas finas. */}
      {/* Líneas por celda (izquierda y arriba) y la rejilla corrida 1px: el borde exterior las oculta. */}
      <div className='overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_2px_hsl(var(--foreground)/0.04)]'>
      <dl className='-ml-px -mt-px grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6'>
        {tiles.map((tile) => (
          <div key={tile.label} className='min-w-0 border-l border-t border-border px-5 py-4'>
            <dt className='truncate text-[13px] font-medium text-muted-foreground'>{tile.label}</dt>
            <dd className='mt-1.5 truncate text-[1.375rem] font-semibold tabular-nums tracking-tight text-foreground'>
              {tile.value}
            </dd>
            <dd>
              <Delta value={tile.delta} label={t("vsPreviousShort")} />
            </dd>
          </div>
        ))}
      </dl>
      </div>

      <div className='grid gap-6 lg:grid-cols-3'>
        <Panel title={t("trendsTitle")} description={t("trendsHint", { days: rangeDays })} className='lg:col-span-2'>
          {trends && trends.length > 0 ? (
            <TrendChart data={trends} />
          ) : (
            <EmptyState title={t("noData")} description={t("noDataDescription")} />
          )}
        </Panel>

        <Panel title={t("attentionTitle")} description={t("attentionHint")}>
          {allClear ? (
            <div className='flex flex-col items-center gap-2 py-8 text-center'>
              <HiOutlineCheckCircle className='h-8 w-8 text-success' aria-hidden='true' />
              <p className='text-sm font-medium text-foreground'>{t("allClear")}</p>
            </div>
          ) : (
            <ul className='-mx-2 flex flex-col gap-0.5'>
              <AttentionRow
                icon={HiOutlineClock}
                tone='warning'
                title={t("pendingOrdersTitle")}
                hint={t("pendingOrdersHint")}
                count={formatInt(pendingOrders)}
                href='/ventas/orders'
                linkLabel={t("viewOrders")}
              />
              <AttentionRow
                icon={HiOutlineArchiveBox}
                tone='danger'
                title={t("lowStockTitle")}
                hint={t("lowStockHint")}
                count={formatInt(lowStockCount)}
                href='/inventory/inventory-movements'
                linkLabel={t("registerEntry")}
              />
            </ul>
          )}
        </Panel>
      </div>

      <div className='grid gap-6 lg:grid-cols-2'>
        <Panel title={t("funnelTitle")}>
          {funnelSteps.length > 0 ? (
            <ol className='space-y-3.5'>
              {funnelSteps.map((step) => {
                const share = ((step.value ?? 0) / funnelMax) * 100;
                return (
                  <li key={step.label}>
                    <div className='flex items-baseline justify-between gap-3 text-sm'>
                      <span className='text-muted-foreground'>{step.label}</span>
                      <span className='flex items-baseline gap-2'>
                        <span className='font-semibold tabular-nums text-foreground'>{formatInt(step.value)}</span>
                        <span className='w-12 text-right text-xs tabular-nums text-muted-foreground'>{share.toFixed(1)}%</span>
                      </span>
                    </div>
                    <div className='mt-1.5 h-1.5 rounded-full bg-muted'>
                      <div className='h-1.5 rounded-full bg-primary' style={{ width: `${share}%` }} />
                    </div>
                  </li>
                );
              })}
              <li className='flex items-center justify-between border-t border-border pt-3 text-sm text-muted-foreground'>
                {t("funnel.overall")}
                <span className='font-semibold tabular-nums text-foreground'>{formatPercent(funnel?.overall_conversion_rate)}</span>
              </li>
            </ol>
          ) : (
            <EmptyState title={t("noData")} description={t("noDataDescription")} />
          )}
        </Panel>

        <Panel
          title={t("lowStockTitle")}
          action={
            <Link
              href='/inventory/inventory-movements'
              className='shrink-0 rounded-md text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/40'>
              {t("registerEntry")}
            </Link>
          }>
          {lowStock && lowStock.length > 0 ? (
            <ul className='-my-1 divide-y divide-border'>
              {lowStock.map((product) => (
                <li key={product.id} className='flex items-center justify-between gap-3 py-2.5 text-sm'>
                  <span className='truncate text-foreground'>{product.name}</span>
                  <span
                    className={classNames(
                      "shrink-0 rounded-md px-2 py-0.5 text-xs font-medium tabular-nums",
                      (product.stock ?? 0) === 0 ? "bg-destructive/10 text-destructive" : "bg-warning/12 text-warning",
                    )}>
                    {t("units", { count: product.stock ?? 0 })}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className='text-sm text-muted-foreground'>{lowStock ? t("lowStockEmpty") : t("noData")}</p>
          )}
        </Panel>
      </div>
    </section>
  );
};
