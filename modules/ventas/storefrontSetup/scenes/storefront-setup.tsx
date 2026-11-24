/** @format */

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Badge } from "@repo/ui/badges/scenes/badge";
import { Buttons } from "@repo/ui/buttons/scenes/index";
import {
  HiOutlineArrowPath,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineBuildingStorefront,
  HiOutlineCheckCircle,
  HiOutlineClipboardDocument,
  HiOutlineClipboardDocumentCheck,
  HiOutlineCreditCard,
  HiOutlineExclamationTriangle,
  HiOutlineListBullet,
  HiOutlineServerStack,
  HiOutlineSignal,
  HiOutlineXCircle,
} from "react-icons/hi2";
import { Link } from "@/shared/i18n/routing";
import { PageHeader } from "@/components/page-header";
import { EmptyBlock, SectionCard } from "@/components/form-sections";
import { notify } from "@/components/notifications";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { testGatewayConnectionServerAction } from "@/app/[locale]/ventas/online-store/actions";
import {
  isKnownProvider,
  isSetupCheckCode,
  storeOrigin,
  type IGatewayConnectionTest,
  type ISetupCheck,
  type IStorefrontSetup,
  type SetupCheckStatus,
} from "../models/storefrontSetup.interface";

const PAYMENT_METHODS_HREF = "/ventas/payment-methods";
const PAYMENTS_HREF = "/ventas/payments";
const STATUS_ORDER: Record<SetupCheckStatus, number> = { ERROR: 0, WARN: 1, OK: 2 };

interface Props {
  setup: IStorefrontSetup | null;
  /** 403 sin permiso, 404 si draco aún no tiene el endpoint. */
  loadStatus?: number;
}

/**
 * Configuración de la tienda en línea para el dueño: qué falta para vender y cobrar, las pasarelas con su
 * webhook y una prueba de conexión. Las llaves viven en el servidor; esta pantalla nunca las muestra ni las pide.
 */
export const StorefrontSetupScene = ({ setup, loadStatus }: Props) => {
  const t = useTranslations("Administre.storefrontSetup");
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();

  const refresh = () => startRefresh(() => router.refresh());

  if (!setup) {
    return (
      <div className='flex flex-col gap-6'>
        <PageHeader icon={HiOutlineBuildingStorefront} eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
        <SectionCard id='setup-unavailable' icon={HiOutlineExclamationTriangle} title={t("unavailable.title")}>
          <p className='col-span-12 text-sm text-muted-foreground'>
            {loadStatus === 403 ? t("unavailable.forbidden") : t("unavailable.missing")}
          </p>
        </SectionCard>
      </div>
    );
  }

  const origin = storeOrigin(setup.return_url);
  const checks = [...setup.checks].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
  const errors = checks.filter((c) => c.status === "ERROR").length;
  const warnings = checks.filter((c) => c.status === "WARN").length;
  const onlineMethods = setup.methods;

  return (
    <div className='flex flex-col gap-6'>
      <PageHeader
        icon={HiOutlineBuildingStorefront}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        actions={
          <>
            <Buttons variant='outline' className='rounded-full' onClick={refresh} loading={refreshing}>
              <HiOutlineArrowPath className='h-4 w-4' aria-hidden='true' />
              {t("actions.recheck")}
            </Buttons>
            {origin ? (
              <Buttons asChild className='rounded-full'>
                <a href={origin} target='_blank' rel='noopener noreferrer'>
                  <HiOutlineArrowTopRightOnSquare className='h-4 w-4' aria-hidden='true' />
                  {t("actions.openStore")}
                </a>
              </Buttons>
            ) : null}
          </>
        }
      />

      <div
        role='status'
        aria-live='polite'
        className={cn(
          "flex items-start gap-3 rounded-2xl border px-5 py-4",
          setup.ready ? "border-emerald-500/30 bg-emerald-500/5" : "border-destructive/40 bg-destructive/5",
        )}>
        {setup.ready ? (
          <HiOutlineCheckCircle className='mt-0.5 h-6 w-6 shrink-0 text-emerald-600' aria-hidden='true' />
        ) : (
          <HiOutlineXCircle className='mt-0.5 h-6 w-6 shrink-0 text-destructive' aria-hidden='true' />
        )}
        <div className='min-w-0'>
          <p className='font-semibold text-foreground'>
            {setup.ready ? t("summary.ready", { store: setup.store_name }) : t("summary.notReady", { store: setup.store_name })}
          </p>
          <p className='text-sm text-muted-foreground'>{t("summary.counts", { errors, warnings })}</p>
        </div>
      </div>

      <SectionCard
        id='setup-checks'
        icon={HiOutlineListBullet}
        title={t("checksSection.title")}
        hint={t("checksSection.hint")}
        contentClassName='px-5 py-2'>
        <ul className='divide-y divide-border'>
          {checks.map((check) => (
            <CheckRow key={`${check.code}-${check.detail ?? ""}`} check={check} />
          ))}
        </ul>
      </SectionCard>

      <SectionCard id='setup-gateways' icon={HiOutlineServerStack} title={t("gateways.title")} hint={t("gateways.hint")} contentClassName='px-5 py-2'>
        {setup.gateways.length === 0 ? (
          <div className='py-3'>
            <EmptyBlock icon={HiOutlineServerStack} title={t("gateways.empty")} />
          </div>
        ) : (
          <ul className='divide-y divide-border'>
            {setup.gateways.map((gateway) => (
              <GatewayRow key={gateway.provider} gateway={gateway} />
            ))}
          </ul>
        )}
      </SectionCard>

      <SectionCard
        id='setup-methods'
        icon={HiOutlineCreditCard}
        title={t("methods.title")}
        hint={t("methods.hint")}
        actions={
          <Buttons asChild variant='outline' size='sm' className='rounded-full'>
            <Link href={PAYMENT_METHODS_HREF}>{t("methods.manage")}</Link>
          </Buttons>
        }
        contentClassName='px-5 py-2'>
        {onlineMethods.length === 0 ? (
          <div className='py-3'>
            <EmptyBlock
              icon={HiOutlineCreditCard}
              title={t("methods.emptyTitle")}
              description={t("methods.emptyDescription")}
              action={
                <Buttons asChild className='rounded-full'>
                  <Link href={`${PAYMENT_METHODS_HREF}/new`}>{t("methods.create")}</Link>
                </Buttons>
              }
            />
          </div>
        ) : (
          <ul className='divide-y divide-border'>
            {onlineMethods.map((method) => (
              <li key={method.id} className='flex flex-wrap items-center justify-between gap-2 py-3'>
                <div className='min-w-0'>
                  <Link href={`${PAYMENT_METHODS_HREF}/${method.id}`} className='font-medium text-foreground hover:underline'>
                    {method.name}
                  </Link>
                  <p className='text-xs text-muted-foreground'>
                    {isKnownProvider(method.provider) ? t(`providers.${method.provider}`) : method.provider}
                  </p>
                </div>
                <Badge variant={method.usable ? "secondary" : "destructive"}>
                  {method.usable ? t("methods.usable") : t("methods.notUsable")}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      <SectionCard id='setup-steps' icon={HiOutlineSignal} title={t("steps.title")} hint={t("steps.hint")}>
        <ol className='col-span-12 flex list-decimal flex-col gap-2 pl-5 text-sm text-foreground marker:text-muted-foreground'>
          {(["keys", "env", "test", "method", "webhook", "buy"] as const).map((step) => (
            <li key={step}>{t(`steps.items.${step}`)}</li>
          ))}
        </ol>
        <p className='col-span-12 text-sm text-muted-foreground'>
          {t("steps.followUp")}{" "}
          <Link href={PAYMENTS_HREF} className='font-medium text-primary hover:underline'>
            {t("steps.paymentsLink")}
          </Link>
        </p>
      </SectionCard>

      <dl className='grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card px-5 py-4 text-sm md:grid-cols-4'>
        <Fact label={t("facts.store")} value={setup.store_name} />
        <Fact label={t("facts.company")} value={setup.company_id != null ? String(setup.company_id) : "—"} />
        <Fact label={t("facts.currency")} value={setup.currency} />
        <Fact label={t("facts.products")} value={formatNumber(setup.visible_products)} />
      </dl>
    </div>
  );
};

const Fact = ({ label, value }: { label: string; value: string }) => (
  <div className='min-w-0'>
    <dt className='text-xs uppercase tracking-wide text-muted-foreground'>{label}</dt>
    <dd className='truncate font-medium text-foreground tabular-nums'>{value}</dd>
  </div>
);

const STATUS_ICON = {
  OK: HiOutlineCheckCircle,
  WARN: HiOutlineExclamationTriangle,
  ERROR: HiOutlineXCircle,
} as const;

const CheckRow = ({ check }: { check: ISetupCheck }) => {
  const t = useTranslations("Administre.storefrontSetup");
  const Icon = STATUS_ICON[check.status] ?? HiOutlineExclamationTriangle;
  const detail = check.detail ?? "";
  const known = isSetupCheckCode(check.code);
  const values = { detail, count: Number(detail) || 0, placeholder: "{token}" };

  return (
    <li className='flex items-start gap-3 py-3'>
      <Icon
        className={cn(
          "mt-0.5 h-5 w-5 shrink-0",
          check.status === "OK" && "text-emerald-600",
          check.status === "WARN" && "text-amber-600",
          check.status === "ERROR" && "text-destructive",
        )}
        aria-hidden='true'
      />
      <div className='min-w-0 flex-1'>
        <p className='text-sm font-medium text-foreground'>
          <span className='sr-only'>{t(`status.${check.status}`)}: </span>
          {known ? t(`checks.${check.code}.title`, values) : check.code}
        </p>
        {known ? <p className='text-sm text-muted-foreground'>{t(`checks.${check.code}.help`, values)}</p> : null}
        {detail && check.code !== "CATALOG" ? (
          <code className='mt-1 inline-block max-w-full break-all rounded bg-muted px-1.5 py-0.5 text-xs text-foreground'>{detail}</code>
        ) : null}
      </div>
    </li>
  );
};

const GatewayRow = ({ gateway }: { gateway: IStorefrontSetup["gateways"][number] }) => {
  const t = useTranslations("Administre.storefrontSetup");
  const tCommon = useTranslations("Administre.common");
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState<IGatewayConnectionTest | null>(null);
  const [copied, setCopied] = useState(false);
  const name = isKnownProvider(gateway.provider) ? t(`providers.${gateway.provider}`) : gateway.provider;
  const environment = gateway.environment === "production" ? t("gateways.production") : t("gateways.test");

  const runTest = async () => {
    setTesting(true);
    try {
      const response = await testGatewayConnectionServerAction(gateway.provider);
      if (response.success) {
        setResult(response.data);
      } else {
        setResult(null);
        notify.error(tCommon("errorTitle"), response.error);
      }
    } finally {
      setTesting(false);
    }
  };

  const copyWebhook = async () => {
    if (!gateway.webhook_url) return;
    try {
      await navigator.clipboard.writeText(gateway.webhook_url);
      setCopied(true);
      notify.success(t("gateways.copied"));
    } catch {
      notify.info(gateway.webhook_url);
    }
  };

  return (
    <li className='flex flex-col gap-3 py-4'>
      <div className='flex flex-wrap items-center justify-between gap-2'>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='font-semibold text-foreground'>{name}</span>
          <Badge variant={gateway.configured ? "secondary" : "outline"}>
            {gateway.configured ? t("gateways.configured") : t("gateways.notConfigured")}
          </Badge>
          {gateway.configured ? <Badge variant='outline'>{environment}</Badge> : null}
        </div>
        <Buttons variant='outline' size='sm' className='rounded-full' onClick={runTest} loading={testing}>
          <HiOutlineSignal className='h-4 w-4' aria-hidden='true' />
          {t("gateways.testButton")}
        </Buttons>
      </div>

      {gateway.webhook_url ? (
        <div className='flex flex-col gap-1'>
          <span className='text-xs uppercase tracking-wide text-muted-foreground'>{t("gateways.webhook")}</span>
          <div className='flex items-center gap-2'>
            <code className='min-w-0 flex-1 break-all rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-foreground'>
              {gateway.webhook_url}
            </code>
            <Buttons
              variant='ghost'
              size='icon'
              onClick={copyWebhook}
              aria-label={t("gateways.copy")}
              title={t("gateways.copy")}>
              {copied ? (
                <HiOutlineClipboardDocumentCheck className='h-4 w-4' aria-hidden='true' />
              ) : (
                <HiOutlineClipboardDocument className='h-4 w-4' aria-hidden='true' />
              )}
            </Buttons>
          </div>
        </div>
      ) : null}

      <div aria-live='polite'>
        {result ? (
          <p
            className={cn(
              "rounded-lg border px-3 py-2 text-sm",
              result.ok ? "border-emerald-500/30 bg-emerald-500/5 text-foreground" : "border-amber-500/40 bg-amber-500/5 text-foreground",
            )}>
            <span className='font-medium'>{result.ok ? t("gateways.testOk") : t("gateways.testFailed")}</span>{" "}
            {result.merchant ? t("gateways.merchant", { merchant: result.merchant }) + " " : null}
            {result.message}
          </p>
        ) : null}
      </div>
    </li>
  );
};
