/** @format */

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Modal } from "@repo/ui/modals/scenes/dialog/modal";
import { Buttons } from "@repo/ui/buttons/scenes";
import { Badge } from "@repo/ui/badges/scenes/badge";
import { Input } from "@repo/ui/inputs/scenes/input";
import {
  HiOutlineArrowDownTray,
  HiOutlineArrowLeft,
  HiOutlineArrowUpTray,
  HiOutlineBanknotes,
  HiOutlineCalculator,
  HiOutlineCreditCard,
  HiOutlineEyeSlash,
  HiOutlineExclamationTriangle,
  HiOutlineLockClosed,
  HiOutlineScale,
  HiOutlineShoppingCart,
  HiOutlineUserCircle,
} from "react-icons/hi2";
import { FormSection, KpiStrip, ModalFormFooter } from "@/components/form-sections";
import { EmptyState } from "@/components/feedback/empty-state";
import { MoneyInput } from "@/components/money-input";
import { PageHeader } from "@/components/page-header";
import { notify } from "@/components/notifications";
import { formatApiDate, formatMoney, formatNumber } from "@/lib/format";
import { Link } from "@/shared/i18n/routing";
import { cn } from "@/lib/utils";
import { CASHIER_STORAGE_KEY, CASH_KINDS, readLocal, type ICashSession } from "../models/cash.interface";
import { addCashMovementServerAction, closeCashSessionServerAction } from "@/app/[locale]/ventas/cash-registers/actions";

const SURFACE = "rounded-2xl border border-border bg-card shadow-[0_1px_2px_hsl(var(--foreground)/0.04)]";
const FIELD_INPUT = "h-9 px-3 md:text-sm";
/** Enlace con aspecto de botón secundario. */
const LINK_BUTTON =
  "inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

/** Billetes y monedas colombianos para contar el efectivo. */
const DENOMINATIONS = [100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50];

/**
 * Turno de caja: cobrado por medio, ventas, entradas y salidas de efectivo y efectivo
 * esperado. Cerrar pide el conteo (con ayuda por denominaciones) y deja el arqueo congelado.
 */
export const CashSessionDetail = ({ session }: { session: ICashSession }) => {
  const t = useTranslations("Administre.cash.session");
  const tCrud = useTranslations("Crud");
  const tCommon = useTranslations("Administre.common");
  const router = useRouter();
  const open = session.status === "OPEN";
  /** Arqueo ciego: mientras el turno está abierto no se muestra lo esperado. */
  const blind = open && Boolean(session.blind_close);
  const tolerance = session.difference_tolerance ?? 0;
  const [movement, setMovement] = useState<"IN" | "OUT" | null>(null);
  const [closing, setClosing] = useState(false);

  // Movimiento
  const [mvAmount, setMvAmount] = useState("");
  const [mvReason, setMvReason] = useState("");
  const [mvBusy, setMvBusy] = useState(false);
  const submitMovement = async () => {
    if (!movement || session.id == null) return;
    setMvBusy(true);
    const result = await addCashMovementServerAction(session.id, {
      type: movement,
      amount: Number(mvAmount),
      reason: mvReason.trim(),
      created_by: readLocal(CASHIER_STORAGE_KEY) ?? undefined,
    });
    setMvBusy(false);
    if (!result.success) {
      notify.error(tCommon("errorTitle"), result.error);
      return;
    }
    notify.success(t(movement === "IN" ? "movementIn" : "movementOut"), formatMoney(result.data.amount));
    setMovement(null);
    setMvAmount("");
    setMvReason("");
    router.refresh();
  };

  // Cierre
  const nonCash = (session.methods ?? []).filter((m) => !CASH_KINDS.includes(m.kind ?? ""));
  const [counts, setCounts] = useState<Record<number, string>>({});
  const [denoms, setDenoms] = useState<Record<number, string>>({});
  const [counted, setCounted] = useState("");
  const [closer, setCloser] = useState("");
  const [notes, setNotes] = useState("");
  const [closeBusy, setCloseBusy] = useState(false);
  const denomTotal = useMemo(
    () => DENOMINATIONS.reduce((sum, value) => sum + value * (Number(denoms[value]) || 0), 0),
    [denoms],
  );
  const countedCash = counted !== "" ? Number(counted) : denomTotal;
  const diff = countedCash - (session.expected_cash ?? 0);
  const openClose = () => {
    setCloser(readLocal(CASHIER_STORAGE_KEY) ?? session.opened_by ?? "");
    setCounts(Object.fromEntries(nonCash.map((m) => [m.payment_method_id ?? 0, blind ? "" : String(m.expected_amount ?? 0)])));
    setDenoms({});
    setCounted("");
    setNotes("");
    setClosing(true);
  };
  const needsNotes = !blind && Math.abs(diff) > tolerance;
  const submitClose = async () => {
    if (session.id == null || !closer.trim() || (needsNotes && !notes.trim())) return;
    setCloseBusy(true);
    const result = await closeCashSessionServerAction(session.id, {
      closed_by: closer.trim(),
      counted_cash: countedCash,
      counts: nonCash.map((m) => ({ payment_method_id: m.payment_method_id ?? 0, counted_amount: Number(counts[m.payment_method_id ?? 0]) || 0 })),
      notes: notes.trim() || undefined,
    });
    setCloseBusy(false);
    if (!result.success) {
      notify.error(tCommon("errorTitle"), result.error);
      return;
    }
    const d = result.data.cash_difference ?? 0;
    notify.success(t("closed"), d === 0 ? t("noDifference") : t("difference", { amount: formatMoney(d) }));
    setClosing(false);
    router.refresh();
  };

  const difference = session.cash_difference;

  return (
    <section className='flex w-full flex-col gap-6'>
      <Link href='/ventas/cash-registers' className='inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground'>
        <HiOutlineArrowLeft className='h-4 w-4' aria-hidden='true' />
        {t("back")}
      </Link>
      <PageHeader
        title={t("title", { id: session.id ?? "", register: session.register_name ?? "" })}
        description={[
          session.store_name,
          t("subtitle", { name: session.opened_by ?? "", date: formatApiDate(session.opened_at) }),
        ]
          .filter(Boolean)
          .join(" · ")}
        icon={HiOutlineCalculator}
        eyebrow={tCrud("domains.sales")}
        actions={
          <div className='flex flex-wrap items-center gap-2'>
            <Badge variant={open ? "default" : "outline"}>{t(`statuses.${open ? "OPEN" : "CLOSED"}`)}</Badge>
            {open ? (
              <>
                <Link href={`/ventas/pos?session=${session.id}`} className={LINK_BUTTON}>
                  <HiOutlineShoppingCart className='h-4 w-4' aria-hidden='true' />
                  {t("goPos")}
                </Link>
                <Buttons type='button' variant='outline' onClick={() => setMovement("IN")}>
                  <HiOutlineArrowDownTray className='h-4 w-4' aria-hidden='true' />
                  {t("addIn")}
                </Buttons>
                <Buttons type='button' variant='outline' onClick={() => setMovement("OUT")}>
                  <HiOutlineArrowUpTray className='h-4 w-4' aria-hidden='true' />
                  {t("addOut")}
                </Buttons>
                <Buttons type='button' onClick={openClose}>
                  <HiOutlineLockClosed className='h-4 w-4' aria-hidden='true' />
                  {t("close")}
                </Buttons>
              </>
            ) : null}
          </div>
        }
      />

      <KpiStrip
        items={[
          { label: t("opening"), value: formatMoney(session.opening_amount), icon: HiOutlineBanknotes },
          {
            label: t("collected"),
            value: formatMoney(session.collected_total),
            icon: HiOutlineShoppingCart,
            hint: t("sales", { count: formatNumber(session.sales_count ?? 0), total: formatMoney(session.sales_total) }),
          },
          {
            label: t("expectedCash"),
            value: blind ? "—" : formatMoney(session.expected_cash),
            icon: blind ? HiOutlineEyeSlash : HiOutlineCalculator,
            tone: session.over_cash_limit ? "warn" : undefined,
            hint: blind ? t("blindKpi") : t("movementsHint", { in: formatMoney(session.cash_in), out: formatMoney(session.cash_out) }),
          },
          open
            ? {
                label: t("pending"),
                value: formatNumber(session.pending_payments ?? 0),
                icon: HiOutlineScale,
                tone: (session.pending_payments ?? 0) > 0 ? "warn" : undefined,
                hint: t("pendingHint"),
              }
            : {
                label: t("cashDifference"),
                value: formatMoney(difference ?? 0),
                icon: HiOutlineScale,
                tone: (difference ?? 0) === 0 ? "good" : (difference ?? 0) < 0 ? "bad" : "warn",
                hint: t("countedHint", { counted: formatMoney(session.counted_cash) }),
              },
        ]}
      />

      {open && session.over_cash_limit ? (
        <div role='status' className='flex flex-wrap items-center justify-between gap-3 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm'>
          <p className='flex items-center gap-2 font-medium text-foreground'>
            <HiOutlineExclamationTriangle className='h-5 w-5 shrink-0 text-warning' aria-hidden='true' />
            {t("overLimit", { limit: formatMoney(session.cash_limit) })}
          </p>
          <Buttons type='button' size='sm' onClick={() => setMovement("OUT")}>
            {t("withdraw")}
          </Buttons>
        </div>
      ) : null}
      {!open && session.exceeds_tolerance ? (
        <p role='status' className='flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-medium'>
          <HiOutlineExclamationTriangle className='h-5 w-5 shrink-0 text-destructive' aria-hidden='true' />
          {t("exceededTolerance", { tolerance: formatMoney(tolerance) })}
        </p>
      ) : null}

      <div className='grid gap-6 lg:grid-cols-2'>
        <section className={cn(SURFACE, "grid content-start gap-4 p-5")}>
          <h3 className='flex items-center gap-2 text-[15px] font-semibold'>
            <HiOutlineCreditCard className='h-4 w-4 text-muted-foreground' aria-hidden='true' />
            {t("byMethod")}
          </h3>
          {(session.methods ?? []).length === 0 ? (
            <EmptyState icon={<HiOutlineCreditCard className='size-5' aria-hidden='true' />} title={t("noPayments")} />
          ) : (
            <div className='overflow-x-auto rounded-xl border border-border'>
              <table className='w-full text-sm'>
                <caption className='sr-only'>{t("byMethod")}</caption>
                <thead className='bg-muted/40 text-[11px] uppercase tracking-[0.06em] text-muted-foreground'>
                  <tr>
                    <th scope='col' className='px-4 py-2 text-left font-medium'>{t("method")}</th>
                    {!blind ? <th scope='col' className='px-4 py-2 text-right font-medium'>{t("expected")}</th> : null}
                    {!open ? <th scope='col' className='px-4 py-2 text-right font-medium'>{t("counted")}</th> : null}
                    {!open ? <th scope='col' className='px-4 py-2 text-right font-medium'>{t("diff")}</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {(session.methods ?? []).map((m) => (
                    <tr key={m.payment_method_id} className='border-t border-border'>
                      <td className='px-4 py-2.5'>
                        <p className='font-medium'>{m.name}</p>
                        <p className='text-xs text-muted-foreground'>{t("paymentsCount", { count: m.payments_count ?? 0 })}</p>
                      </td>
                      {!blind ? <td className='px-4 py-2.5 text-right tabular-nums'>{formatMoney(m.expected_amount)}</td> : null}
                      {!open ? <td className='px-4 py-2.5 text-right tabular-nums'>{formatMoney(m.counted_amount)}</td> : null}
                      {!open ? (
                        <td
                          className={cn(
                            "px-4 py-2.5 text-right font-medium tabular-nums",
                            (m.difference ?? 0) < 0 ? "text-destructive" : (m.difference ?? 0) > 0 ? "text-warning" : "text-success",
                          )}>
                          {formatMoney(m.difference)}
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!open ? (
            <dl className='grid gap-1 rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm'>
              <div className='flex flex-wrap justify-between gap-2'>
                <dt className='text-muted-foreground'>{t("closedBy")}</dt>
                <dd className='font-medium'>
                  {session.closed_by} · {formatApiDate(session.closed_at)}
                </dd>
              </div>
              {session.closing_notes ? <p className='text-muted-foreground'>{session.closing_notes}</p> : null}
            </dl>
          ) : null}
        </section>

        <section className={cn(SURFACE, "grid content-start gap-4 p-5")}>
          <h3 className='flex items-center gap-2 text-[15px] font-semibold'>
            <HiOutlineBanknotes className='h-4 w-4 text-muted-foreground' aria-hidden='true' />
            {t("movements")}
          </h3>
          {(session.movements ?? []).length === 0 ? (
            <EmptyState icon={<HiOutlineBanknotes className='size-5' aria-hidden='true' />} title={t("noMovements")} />
          ) : (
            <ul className='grid divide-y divide-border overflow-hidden rounded-xl border border-border'>
              {(session.movements ?? []).map((m) => (
                <li key={m.id} className='flex items-center gap-3 px-4 py-2.5 text-sm'>
                  <span
                    aria-hidden='true'
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-lg",
                      m.type === "OUT" ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success",
                    )}>
                    {m.type === "OUT" ? <HiOutlineArrowUpTray className='h-4 w-4' /> : <HiOutlineArrowDownTray className='h-4 w-4' />}
                  </span>
                  <div className='min-w-0 flex-1'>
                    <p className='truncate font-medium'>{m.reason}</p>
                    <p className='text-xs text-muted-foreground'>
                      {formatApiDate(m.created_at)}
                      {m.created_by ? ` · ${m.created_by}` : ""}
                    </p>
                  </div>
                  <span className={cn("shrink-0 font-semibold tabular-nums", m.type === "OUT" ? "text-destructive" : "text-success")}>
                    {m.type === "OUT" ? "−" : "+"}
                    {formatMoney(m.amount)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <Modal
        size='sm'
        open={movement != null}
        onOpenChange={(value) => {
          if (!value) setMovement(null);
        }}
        title={movement === "OUT" ? t("addOut") : t("addIn")}
        description={movement === "OUT" ? (blind ? t("outHintBlind") : t("outHint", { amount: formatMoney(session.expected_cash) })) : t("inHint")}
        hideDefaultFooter>
        <form
          className='grid gap-4 pb-1'
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void submitMovement();
          }}>
          <label className='grid gap-1.5 text-sm'>
            <span className='font-medium'>{t("amount")} *</span>
            <MoneyInput
              className='h-10'
              inputClassName='h-10 text-base'
              inputMode='numeric'
              min={1}
              step='100'
              value={mvAmount}
              onChange={(e) => setMvAmount(e.target.value)}
              required
              autoFocus
            />
          </label>
          <label className='grid gap-1.5 text-sm'>
            <span className='font-medium'>{t("reason")} *</span>
            <Input
              className={FIELD_INPUT}
              placeholder={t("reasonPlaceholder")}
              value={mvReason}
              onChange={(e) => setMvReason(e.target.value)}
              maxLength={255}
              required
            />
          </label>
          <ModalFormFooter
            cancelLabel={tCommon("cancel")}
            onCancel={() => setMovement(null)}
            submitLabel={movement === "OUT" ? t("addOut") : t("addIn")}
            submitting={mvBusy}
            submitDisabled={!(Number(mvAmount) > 0) || !mvReason.trim()}
          />
        </form>
      </Modal>

      <Modal
        size='lg'
        open={closing}
        onOpenChange={setClosing}
        title={t("closeTitle")}
        description={blind ? t("closeDescriptionBlind") : t("closeDescription")}
        hideDefaultFooter>
        <form
          className='flex flex-col gap-4 pb-1'
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void submitClose();
          }}>
          {(session.pending_payments ?? 0) > 0 ? (
            <p role='status' className='flex items-center gap-2 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm'>
              <HiOutlineExclamationTriangle className='h-5 w-5 shrink-0 text-warning' aria-hidden='true' />
              {t("pendingWarning", { count: session.pending_payments ?? 0 })}
            </p>
          ) : null}

          <FormSection icon={HiOutlineBanknotes} title={t("cashCount")} hint={t("cashCountHint")}>
            <div className='col-span-12 grid gap-x-4 gap-y-2 sm:grid-cols-2'>
              {DENOMINATIONS.map((value) => {
                const qty = Number(denoms[value]) || 0;
                return (
                  <label key={value} className='grid grid-cols-[5.5rem_4.5rem_minmax(0,1fr)] items-center gap-2 text-sm'>
                    <span className='font-medium tabular-nums'>{formatMoney(value)}</span>
                    <Input
                      className='h-8 px-2 text-center tabular-nums md:text-sm'
                      type='number'
                      min={0}
                      step='1'
                      inputMode='numeric'
                      placeholder='0'
                      value={denoms[value] ?? ""}
                      onChange={(e) => setDenoms((current) => ({ ...current, [value]: e.target.value }))}
                      aria-label={t("denomination", { value: formatMoney(value) })}
                    />
                    <span className={cn("text-right text-xs tabular-nums", qty > 0 ? "text-foreground" : "text-muted-foreground/60")}>
                      {formatMoney(value * qty)}
                    </span>
                  </label>
                );
              })}
            </div>
            <p className='col-span-12 flex items-center justify-between border-t border-dashed border-border pt-2 text-sm'>
              <span className='text-muted-foreground'>{t("denomsTotal")}</span>
              <span className='font-semibold tabular-nums'>{formatMoney(denomTotal)}</span>
            </p>
            <label className='col-span-12 grid gap-1.5 text-sm sm:col-span-6'>
              <span className='font-medium'>{t("countedCash")}</span>
              <MoneyInput step='50' placeholder={String(denomTotal)} value={counted} onChange={(e) => setCounted(e.target.value)} />
              <span className='text-xs text-muted-foreground'>{t("countedCashHint")}</span>
            </label>
            <div aria-live='polite' className='col-span-12'>
              {blind ? (
                <div className='grid gap-1 rounded-xl border border-dashed border-border bg-muted/30 px-4 py-3 text-sm'>
                  <p className='text-xs text-muted-foreground'>{t("countedCash")}</p>
                  <p className='text-lg font-semibold tabular-nums'>{formatMoney(countedCash)}</p>
                  <p className='text-xs text-muted-foreground'>{t("blindToleranceHint", { tolerance: formatMoney(tolerance) })}</p>
                </div>
              ) : (
                <dl className='grid grid-cols-3 divide-x divide-border rounded-xl border border-border text-sm'>
                  <div className='px-4 py-3'>
                    <dt className='text-xs text-muted-foreground'>{t("expectedCash")}</dt>
                    <dd className='mt-0.5 font-semibold tabular-nums'>{formatMoney(session.expected_cash)}</dd>
                  </div>
                  <div className='px-4 py-3'>
                    <dt className='text-xs text-muted-foreground'>{t("countedCash")}</dt>
                    <dd className='mt-0.5 font-semibold tabular-nums'>{formatMoney(countedCash)}</dd>
                  </div>
                  <div className={cn("px-4 py-3", diff < 0 ? "bg-destructive/5" : diff > 0 ? "bg-warning/10" : "bg-success/5")}>
                    <dt className='text-xs text-muted-foreground'>{t("cashDifference")}</dt>
                    <dd className={cn("mt-0.5 font-semibold tabular-nums", diff < 0 ? "text-destructive" : diff > 0 ? "text-warning" : "text-success")}>
                      {diff > 0 ? "+" : ""}
                      {formatMoney(diff)}
                    </dd>
                  </div>
                </dl>
              )}
            </div>
          </FormSection>

          {nonCash.length > 0 ? (
            <FormSection icon={HiOutlineCreditCard} title={t("otherMethods")} hint={t("otherMethodsHint")}>
              <div className='col-span-12 grid divide-y divide-border overflow-hidden rounded-xl border border-border'>
                {nonCash.map((m) => (
                  <label key={m.payment_method_id} className='grid grid-cols-[minmax(0,1fr)_10rem] items-center gap-3 px-3 py-2 text-sm'>
                    <span className='min-w-0'>
                      <span className='block truncate font-medium'>{m.name}</span>
                      {!blind ? (
                        <span className='block text-xs text-muted-foreground'>{t("expectedValue", { amount: formatMoney(m.expected_amount) })}</span>
                      ) : null}
                    </span>
                    <MoneyInput
                      value={counts[m.payment_method_id ?? 0] ?? ""}
                      onChange={(e) => setCounts((current) => ({ ...current, [m.payment_method_id ?? 0]: e.target.value }))}
                    />
                  </label>
                ))}
              </div>
            </FormSection>
          ) : null}

          <FormSection icon={HiOutlineUserCircle} title={t("closeDetails")}>
            <label className='col-span-12 grid gap-1.5 text-sm sm:col-span-5'>
              <span className='font-medium'>{t("closedBy")} *</span>
              <Input className={FIELD_INPUT} autoComplete='name' value={closer} onChange={(e) => setCloser(e.target.value)} maxLength={120} required />
            </label>
            <label className='col-span-12 grid gap-1.5 text-sm sm:col-span-7'>
              <span className='font-medium'>
                {t("notes")}
                {needsNotes ? " *" : ""}
              </span>
              <Input
                className={FIELD_INPUT}
                placeholder={t("notesPlaceholder")}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={500}
                required={needsNotes}
                aria-invalid={needsNotes && !notes.trim() ? true : undefined}
              />
            </label>
            {needsNotes ? (
              <p role='status' className='col-span-12 flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm'>
                <HiOutlineExclamationTriangle className='h-4 w-4 shrink-0 text-destructive' aria-hidden='true' />
                {t("toleranceExceeded", { tolerance: formatMoney(tolerance) })}
              </p>
            ) : null}
          </FormSection>

          <ModalFormFooter
            note={t("irreversible")}
            cancelLabel={tCommon("cancel")}
            onCancel={() => setClosing(false)}
            submitLabel={t("confirmClose")}
            submitting={closeBusy}
            submitDisabled={!closer.trim() || (needsNotes && !notes.trim())}
          />
        </form>
      </Modal>
    </section>
  );
};
