/** @format */

"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Modal } from "@repo/ui/modals/scenes/dialog/modal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@repo/ui/inputs/scenes/select";
import { Textarea } from "@repo/ui/inputs/scenes/textarea";
import { ModalFormFooter } from "@/components/form-sections";
import { MoneyInput } from "@/components/money-input";
import { notify } from "@/components/notifications";
import { formatMoney } from "@/lib/format";
import { CASHIER_STORAGE_KEY, SESSION_STORAGE_KEY, writeLocal, type ICashier, type ICashRegister, type ICashSession } from "../models/cash.interface";
import { listCashiersServerAction, openCashSessionServerAction } from "@/app/[locale]/ventas/cash-registers/actions";


/**
 * Abre el turno de una caja con la base en efectivo. El cajero sale de access_control: por defecto el usuario de la
 * sesión, o se elige otro usuario de la empresa. draco valida la elección y pone el nombre del turno.
 */
export const OpenSessionDialog = ({
  register,
  onClose,
  onOpened,
}: {
  register: ICashRegister | null;
  onClose: () => void;
  onOpened?: (session: ICashSession) => void;
}) => {
  const t = useTranslations("Administre.cash.open");
  const tCommon = useTranslations("Administre.common");
  const router = useRouter();
  const [cashiers, setCashiers] = useState<ICashier[] | null>(null);
  const [cashiersError, setCashiersError] = useState<string | null>(null);
  const [cashier, setCashier] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const mode = register?.opening_mode ?? "FREE";
  const fixed = mode === "FIXED";

  const loadCashiers = useCallback(async () => {
    setCashiers(null);
    setCashiersError(null);
    const result = await listCashiersServerAction();
    if (!result.success) {
      setCashiersError(result.error);
      return;
    }
    setCashiers(result.data);
    setCashier(result.data.find((c) => c.current)?.id ?? result.data[0]?.id ?? "");
  }, []);

  useEffect(() => {
    if (register) {
      setAmount(register.default_opening_amount != null ? String(register.default_opening_amount) : "");
      setNotes("");
      void loadCashiers();
    }
  }, [register, loadCashiers]);

  const submit = async () => {
    if (!register?.id || !cashier) return;
    setBusy(true);
    const result = await openCashSessionServerAction({
      cash_register_id: register.id,
      cashier_user_id: cashier,
      // Base fija: la pone el backend; sugerida o libre: la que escribe el cajero.
      opening_amount: fixed ? undefined : Number(amount) || 0,
      notes: notes.trim() || undefined,
    });
    setBusy(false);
    if (!result.success) {
      notify.error(tCommon("errorTitle"), result.error);
      return;
    }
    // Nombre que puso draco: lo usan los movimientos y el cierre de este navegador como sugerencia.
    if (result.data.opened_by) writeLocal(CASHIER_STORAGE_KEY, result.data.opened_by);
    if (result.data.id != null) writeLocal(SESSION_STORAGE_KEY, String(result.data.id));
    notify.success(t("opened", { register: register.name ?? "" }));
    router.refresh();
    onOpened?.(result.data);
    onClose();
  };

  return (
    <Modal
      size='sm'
      open={register != null}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
      title={t("title", { register: register?.name ?? "" })}
      description={[register?.store_name, register?.device_name, t("description")].filter(Boolean).join(" · ")}
      hideDefaultFooter>
      <form
        className='grid gap-4'
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}>
        <div className='grid gap-1.5 text-sm'>
          <span id='open-session-cashier' className='font-medium'>
            {t("cashier")} *
          </span>
          {cashiersError ? (
            <span className='flex flex-wrap items-center gap-2 rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs text-destructive'>
              {t("cashierError")}
              <button type='button' className='font-medium underline underline-offset-4' onClick={() => void loadCashiers()}>
                {t("cashierRetry")}
              </button>
            </span>
          ) : (
            <Select value={cashier ? String(cashier) : undefined} onValueChange={setCashier} disabled={cashiers == null} required>
              <SelectTrigger
                aria-labelledby='open-session-cashier'
                aria-busy={cashiers == null}
                className='h-10 w-full disabled:cursor-wait'>
                <SelectValue placeholder={t("cashierLoading")} />
              </SelectTrigger>
              <SelectContent>
                {cashiers
                  ?.filter((c) => c.id != null)
                  .map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {c.current ? t("cashierYou", { name: c.name ?? c.username ?? "" }) : c.name ?? c.username}
                      {!c.current && c.username && c.username !== c.name ? ` · ${c.username}` : ""}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          )}
          <span className='text-xs text-muted-foreground'>{t("cashierHint")}</span>
        </div>
        <label className='grid gap-1.5 text-sm'>
          <span className='font-medium'>{t("openingAmount")}</span>
          <MoneyInput
            className={fixed ? "h-10 bg-muted/50" : "h-10"}
            inputClassName='h-10 text-base'
            inputMode='numeric'
            step='100'
            value={amount}
            readOnly={fixed}
            aria-readonly={fixed}
            onChange={(e) => setAmount(e.target.value)}
          />
          <span className='text-xs text-muted-foreground'>
            {fixed
              ? t("fixedHint", { amount: formatMoney(register?.default_opening_amount) })
              : mode === "SUGGESTED"
                ? t("suggestedHint", { amount: formatMoney(register?.default_opening_amount) })
                : t("openingHint")}
          </span>
        </label>
        <label className='grid gap-1.5 text-sm'>
          <span className='font-medium'>{t("notes")}</span>
          <Textarea className='min-h-16 md:text-sm' rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} />
        </label>
        <ModalFormFooter
          cancelLabel={tCommon("cancel")}
          onCancel={onClose}
          submitLabel={t("submit")}
          submitting={busy}
          submitDisabled={!cashier || cashiers == null}
        />
      </form>
    </Modal>
  );
};
