/** @format */

"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Badge } from "@repo/ui/badges/scenes/badge";
import { Buttons } from "@repo/ui/buttons/scenes";
import { Modal } from "@repo/ui/modals/scenes/dialog/modal";
import {
  HiOutlineArrowDownTray,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineIdentification,
  HiOutlineInbox,
  HiOutlinePaperClip,
  HiOutlineXMark,
} from "react-icons/hi2";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/form-sections";
import { confirm, notify } from "@/components/notifications";
import { formatApiDate, formatLocalDate } from "@/lib/format";
import { Link } from "@/shared/i18n/routing";
import {
  change_pqrs_status_action,
  message_pqrs_action,
  respond_pqrs_action,
} from "@/server/domains/customer_care/pqrs/actions";
import {
  PQRS_FILES,
  PQRS_HREF,
  PQRS_STATUSES,
  PQRS_STATUS_VARIANT,
  type IPqrsAttachment,
  type IPqrsDetail,
  type IPqrsThread,
} from "../models/pqrs.interface";

const INPUT = "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const DAY = 86_400_000;

type Entry = { kind: "request"; at: string } | { kind: "response"; at: string } | { kind: "message"; at: string; index: number };

const size = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

/**
 * Ficha de una PQRS: la solicitud, la conversación con el comprador (mensajes y adjuntos), la respuesta oficial y el
 * plazo legal. Los pasos disponibles salen de `next_statuses` (centauro_cliente valida estado, empresa y permisos).
 */
export const PqrsDetail = ({ pqrs, thread: initialThread }: { pqrs: IPqrsDetail; thread: IPqrsThread | null }) => {
  const t = useTranslations("Administre.pqrs");
  const tStatus = useTranslations("Administre.pqrs.statuses");
  const tType = useTranslations("Administre.pqrs.types");
  const tCommon = useTranslations("Administre.common");
  const tCrud = useTranslations("Crud");
  const router = useRouter();
  const [thread, setThread] = useState(initialThread);
  const [respondOpen, setRespondOpen] = useState(false);
  const [response, setResponse] = useState("");
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [pending, start] = useTransition();
  const fileInput = useRef<HTMLInputElement>(null);

  const next = pqrs.next_statuses;
  const step = PQRS_STATUSES.indexOf(pqrs.status);
  const open = pqrs.status === "RECIBIDA" || pqrs.status === "EN_TRAMITE";
  const daysLeft = Math.ceil((new Date(`${pqrs.due_date}T23:59:59`).getTime() - Date.now()) / DAY);

  const entries = useMemo<Entry[]>(() => {
    const list: Entry[] = [{ kind: "request", at: pqrs.created_at }];
    thread?.messages.forEach((m, index) => list.push({ kind: "message", at: m.created_at, index }));
    if (pqrs.response && pqrs.responded_at) list.push({ kind: "response", at: pqrs.responded_at });
    return list.sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime());
  }, [pqrs, thread]);

  const changeStatus = (status: "EN_TRAMITE" | "CERRADA") =>
    start(async () => {
      if (status === "CERRADA") {
        const ok = await confirm({
          title: t("close.title", { radicado: pqrs.radicado }),
          description: pqrs.response ? t("close.description") : t("close.descriptionNoResponse"),
          confirmLabel: t("actions.close"),
          tone: pqrs.response ? undefined : "danger",
        });
        if (!ok) return;
      }
      const result = await change_pqrs_status_action(pqrs.id, status);
      if (!result.success) {
        notify.error(tCommon("errorTitle"), result.error);
        return;
      }
      notify.success(t(status === "CERRADA" ? "done.closed" : "done.taken"), pqrs.radicado);
      router.refresh();
    });

  const respond = () =>
    start(async () => {
      const result = await respond_pqrs_action(pqrs.id, response);
      if (!result.success) {
        notify.error(tCommon("errorTitle"), result.error);
        return;
      }
      notify.success(t("done.responded"), pqrs.radicado);
      setRespondOpen(false);
      setResponse("");
      router.refresh();
    });

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const nextFiles = [...files];
    for (const file of Array.from(list)) {
      if (!(PQRS_FILES.types as readonly string[]).includes(file.type) || file.size > PQRS_FILES.maxBytes) {
        notify.error(t("files.invalidTitle"), t("files.invalid", { name: file.name }));
        continue;
      }
      if (nextFiles.length >= PQRS_FILES.max) {
        notify.error(t("files.invalidTitle"), t("files.tooMany", { max: PQRS_FILES.max }));
        break;
      }
      nextFiles.push(file);
    }
    setFiles(nextFiles);
    if (fileInput.current) fileInput.current.value = "";
  };

  const sendMessage = () =>
    start(async () => {
      const form = new FormData();
      if (text.trim()) form.set("body", text.trim());
      files.forEach((f) => form.append("files", f, f.name));
      const result = await message_pqrs_action(pqrs.id, form);
      if (!result.success) {
        notify.error(tCommon("errorTitle"), result.error);
        return;
      }
      setThread(result.data);
      setText("");
      setFiles([]);
      notify.success(t("done.messaged"), t("done.messagedHint"));
      router.refresh();
    });

  const info: [string, string | null][] = [
    [t("fields.customer"), pqrs.name],
    [t("fields.document"), `${pqrs.doc_type} ${pqrs.doc_number}`],
    [t("fields.email"), pqrs.email],
    [t("fields.phone"), pqrs.phone],
    [t("fields.order"), pqrs.order_number],
    [t("fields.account"), thread ? (thread.linked_account ? t("account.linked") : t("account.guest")) : null],
    [t("fields.assignedTo"), pqrs.assigned_to],
    [t("fields.respondedBy"), pqrs.responded_by],
  ];

  return (
    <section className='flex w-full flex-col gap-6'>
      <Link href={PQRS_HREF} className='text-sm text-muted-foreground hover:text-foreground'>
        {t("back")}
      </Link>
      <PageHeader
        title={pqrs.radicado}
        description={`${tType(pqrs.type)} · ${pqrs.subject}`}
        icon={HiOutlineInbox}
        eyebrow={tCrud("domains.aftersales")}
        actions={
          <div className='flex flex-wrap items-center gap-2'>
            <Badge variant={PQRS_STATUS_VARIANT[pqrs.status] ?? "outline"}>{tStatus(pqrs.status)}</Badge>
            {pqrs.overdue ? <Badge variant='destructive'>{t("overdue")}</Badge> : null}
            {next.includes("EN_TRAMITE") ? (
              <Buttons type='button' variant='outline' className='rounded-full' disabled={pending} onClick={() => changeStatus("EN_TRAMITE")}>
                {pqrs.status === "RESPONDIDA" ? t("actions.reopen") : t("actions.take")}
              </Buttons>
            ) : null}
            {next.includes("CERRADA") ? (
              <Buttons type='button' variant='outline' className='rounded-full' disabled={pending} onClick={() => changeStatus("CERRADA")}>
                {t("actions.close")}
              </Buttons>
            ) : null}
            {next.includes("RESPONDIDA") ? (
              <Buttons type='button' className='rounded-full' disabled={pending} onClick={() => setRespondOpen(true)}>
                {t("actions.respond")}
              </Buttons>
            ) : null}
          </div>
        }
      />

      <div className='grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]'>
        <div className='grid content-start gap-6'>
          <SectionCard id='pqrs-thread' icon={HiOutlineChatBubbleLeftRight} title={t("conversation")} hint={t("conversationHint")} contentClassName='p-4 sm:p-5'>
            {thread == null ? <p className='mb-3 rounded-lg bg-warning/10 p-3 text-sm text-warning'>{t("threadUnavailable")}</p> : null}
            <ol className='grid gap-3'>
              {entries.map((entry) => {
                if (entry.kind === "request") {
                  return (
                    <Bubble key='request' who={t("who.customer", { name: pqrs.name })} at={formatApiDate(pqrs.created_at)} side='left' label={t("who.request")}>
                      <p className='whitespace-pre-line'>{pqrs.description}</p>
                      <Files pqrsId={pqrs.id} files={thread?.attachments ?? []} label={t("files.download")} />
                    </Bubble>
                  );
                }
                if (entry.kind === "response") {
                  return (
                    <li key='response' className='rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm'>
                      <p className='flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary'>
                        <HiOutlineCheckCircle className='h-4 w-4' aria-hidden='true' />
                        {t("officialResponse")}
                      </p>
                      <p className='mt-2 whitespace-pre-line'>{pqrs.response}</p>
                      <p className='mt-2 text-xs text-muted-foreground'>
                        {[pqrs.responded_by, formatApiDate(entry.at)].filter(Boolean).join(" · ")}
                      </p>
                    </li>
                  );
                }
                const m = thread!.messages[entry.index]!;
                const staff = m.author === "STAFF";
                return (
                  <Bubble
                    key={m.id}
                    side={staff ? "right" : "left"}
                    who={staff ? (m.author_name ?? t("who.staff")) : t("who.customer", { name: pqrs.name })}
                    label={staff ? t("who.staffLabel") : undefined}
                    at={formatApiDate(m.created_at)}>
                    {m.body ? <p className='whitespace-pre-line'>{m.body}</p> : null}
                    <Files pqrsId={pqrs.id} files={m.attachments} label={t("files.download")} />
                  </Bubble>
                );
              })}
            </ol>

            {thread?.can_write ? (
              <div className='mt-5 grid gap-3 rounded-xl border border-dashed border-border p-4'>
                <label htmlFor='pqrs-message' className='text-sm font-medium'>
                  {t("compose.title")}
                </label>
                <p className='-mt-2 text-xs text-muted-foreground'>{t("compose.hint")}</p>
                <textarea
                  id='pqrs-message'
                  rows={3}
                  maxLength={2000}
                  value={text}
                  disabled={pending}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={t("compose.placeholder")}
                  className={INPUT}
                />
                <div className='flex flex-wrap items-center gap-2'>
                  <input
                    ref={fileInput}
                    id='pqrs-files'
                    type='file'
                    multiple
                    accept={PQRS_FILES.accept}
                    className='peer sr-only'
                    disabled={pending || files.length >= PQRS_FILES.max}
                    onChange={(e) => addFiles(e.target.files)}
                  />
                  <label
                    htmlFor='pqrs-files'
                    className='inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-border px-3 text-sm hover:bg-muted peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-50'>
                    <HiOutlinePaperClip className='h-4 w-4' aria-hidden='true' />
                    {t("files.attach")}
                  </label>
                  <span className='text-xs text-muted-foreground'>{t("files.hint", { max: PQRS_FILES.max })}</span>
                </div>
                {files.length ? (
                  <ul className='flex flex-wrap gap-2'>
                    {files.map((f, i) => (
                      <li key={`${f.name}-${i}`} className='inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs'>
                        <span className='max-w-[14rem] truncate'>{f.name}</span>
                        <span className='text-muted-foreground'>{size(f.size)}</span>
                        <button
                          type='button'
                          aria-label={t("files.remove", { name: f.name })}
                          onClick={() => setFiles(files.filter((_, j) => j !== i))}
                          className='rounded-full p-0.5 hover:bg-background'>
                          <HiOutlineXMark className='h-3.5 w-3.5' aria-hidden='true' />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className='flex items-center justify-between gap-3'>
                  <span className='text-xs tabular-nums text-muted-foreground'>{text.length}/2000</span>
                  <Buttons type='button' className='rounded-full' loading={pending} disabled={!text.trim() && files.length === 0} onClick={sendMessage}>
                    {t("compose.send")}
                  </Buttons>
                </div>
              </div>
            ) : thread && !thread.can_write ? (
              <p className='mt-4 text-sm text-muted-foreground'>{t("compose.closed")}</p>
            ) : null}
          </SectionCard>
        </div>

        <aside className='grid content-start gap-6'>
          <SectionCard id='pqrs-deadline' icon={HiOutlineClock} title={t("deadline.title")} hint={t("deadline.hint")} contentClassName='grid gap-3 p-4'>
            <ol className='grid grid-cols-4 gap-1' aria-label={t("deadline.progress")}>
              {PQRS_STATUSES.map((s, i) => (
                <li key={s} className='grid gap-1 text-center'>
                  <span aria-hidden='true' className={`h-1 rounded-full ${i <= step ? "bg-primary" : "bg-muted"}`} />
                  <span className={`text-[11px] ${i === step ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{tStatus(s)}</span>
                </li>
              ))}
            </ol>
            <div className='flex items-baseline justify-between gap-3 rounded-lg bg-muted/30 px-3 py-2 text-sm'>
              <span className='text-muted-foreground'>{t("fields.dueDate")}</span>
              <span className='font-medium tabular-nums'>{formatLocalDate(pqrs.due_date)}</span>
            </div>
            <p
              className={`text-sm font-medium ${
                !open ? "text-muted-foreground" : pqrs.overdue ? "text-destructive" : daysLeft <= 3 ? "text-warning" : "text-foreground"
              }`}>
              {pqrs.closed_at
                ? t("deadline.closed", { date: formatApiDate(pqrs.closed_at) })
                : !open && pqrs.responded_at
                  ? t("deadline.answered", { date: formatApiDate(pqrs.responded_at) })
                  : pqrs.overdue
                    ? t("deadline.overdue")
                    : t("deadline.left", { days: Math.max(0, daysLeft) })}
            </p>
          </SectionCard>

          <SectionCard id='pqrs-info' icon={HiOutlineIdentification} title={t("data")} contentClassName='p-4'>
            <dl className='grid gap-2 text-sm'>
              {info.map(([label, value]) => (
                <div key={label} className='flex justify-between gap-3 rounded-lg bg-muted/30 px-3 py-2'>
                  <dt className='shrink-0 text-muted-foreground'>{label}</dt>
                  <dd className='min-w-0 break-words text-right font-medium'>{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <p className='mt-3 text-xs text-muted-foreground'>{t("privacy")}</p>
          </SectionCard>
        </aside>
      </div>

      <Modal size='md' title={t("actions.respond")} description={t("respond.description")} open={respondOpen}
        onOpenChange={(value) => !value && setRespondOpen(false)} hideDefaultFooter={true}>
        <form className='grid gap-4' onSubmit={(event) => { event.preventDefault(); respond(); }}>
          <label className='grid gap-1.5 text-sm'>
            <span className='font-medium'>{t("respond.label")}</span>
            <textarea required minLength={10} maxLength={4000} rows={8} value={response} autoFocus
              onChange={(event) => setResponse(event.target.value)} className={INPUT} />
            <span className='text-xs text-muted-foreground'>{t("respond.hint")}</span>
          </label>
          <div className='flex justify-end gap-2'>
            <Buttons type='button' variant='outline' className='rounded-full' onClick={() => setRespondOpen(false)}>{tCommon("cancel")}</Buttons>
            <Buttons type='submit' className='rounded-full' loading={pending}>{t("respond.submit")}</Buttons>
          </div>
        </form>
      </Modal>
    </section>
  );
};

function Bubble({ side, who, label, at, children }: { side: "left" | "right"; who: string; label?: string; at: string; children: React.ReactNode }) {
  return (
    <li className={`flex ${side === "right" ? "justify-end" : "justify-start"}`}>
      <div className={`grid w-full max-w-[36rem] gap-2 rounded-xl border p-3 text-sm ${side === "right" ? "border-primary/20 bg-primary/5" : "border-border bg-muted/30"}`}>
        <p className='flex flex-wrap items-baseline justify-between gap-2 text-xs'>
          <span className='font-semibold text-foreground'>
            {who}
            {label ? <span className='ml-2 font-normal text-muted-foreground'>{label}</span> : null}
          </span>
          <span className='text-muted-foreground'>{at}</span>
        </p>
        {children}
      </div>
    </li>
  );
}

function Files({ pqrsId, files, label }: { pqrsId: number; files: IPqrsAttachment[]; label: string }) {
  if (!files.length) return null;
  return (
    <ul className='flex flex-wrap gap-2'>
      {files.map((f) => (
        <li key={f.id}>
          <a
            href={`/api/pqrs/${pqrsId}/files/${f.id}`}
            aria-label={`${label}: ${f.file_name}`}
            className='inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>
            <HiOutlineArrowDownTray className='h-3.5 w-3.5 shrink-0' aria-hidden='true' />
            <span className='max-w-[14rem] truncate'>{f.file_name}</span>
            <span className='text-muted-foreground'>{size(f.size)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
