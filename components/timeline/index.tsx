/** @format */

import type { Key, ReactNode } from "react";
import type { IconType } from "react-icons";
import { HiOutlineArrowPath } from "react-icons/hi2";
import { cn } from "@/lib/utils";

export type TimelineTone = "default" | "primary" | "success" | "warning" | "danger" | "info";

export interface TimelineEntry {
  id: Key;
  /** Ícono del evento; sin él se usa una flecha de cambio de estado. */
  icon?: IconType;
  tone?: TimelineTone;
  /** Qué pasó (texto principal). */
  title: ReactNode;
  /** Detalle opcional: nota, monto, motivo… */
  detail?: ReactNode;
  /** Cuándo y quién, en texto pequeño. */
  meta?: ReactNode;
  /** Acciones del evento (por ejemplo, borrar), alineadas a la derecha. */
  actions?: ReactNode;
}

const TONES: Record<TimelineTone, string> = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/12 text-warning",
  danger: "bg-destructive/10 text-destructive",
  info: "bg-accent text-primary",
};

/**
 * Tono sugerido a partir del código de una acción o estado (APPROVED, CANCELLED, RECEIVE…). Sirve para historiales
 * genéricos de documentos (compras, disputas, pagos) sin repetir el mapeo en cada módulo.
 */
export const toneFromCode = (code?: string | null): TimelineTone => {
  const value = (code ?? "").toUpperCase();
  if (!value) return "default";
  if (/(CANCEL|REJECT|VOID|DECLIN|FAIL|ANUL|DELET|EXPIR)/.test(value)) return "danger";
  if (/(APPROV|PAID|RECEIV|RESOLV|CLOS|COMPLET|DELIVER|CONFIRM|ACCEPT|SETTL)/.test(value)) return "success";
  if (/(PENDING|HOLD|REVIEW|ESCALAT|PARTIAL|DISPUT)/.test(value)) return "warning";
  if (/(CREAT|OPEN|NEW|SUBMIT)/.test(value)) return "primary";
  return "default";
};

/**
 * Línea de tiempo de eventos: un círculo con ícono por evento unido por una línea vertical, título, detalle y
 * meta (fecha · responsable). El orden lo decide quien la usa.
 */
export const Timeline = ({ items, label, className }: { items: TimelineEntry[]; label?: string; className?: string }) => (
  <ol aria-label={label} className={cn("grid", className)}>
    {items.map((item, index) => {
      const Icon = item.icon ?? HiOutlineArrowPath;
      return (
        <li key={item.id} className='relative flex gap-3 pb-4 last:pb-0'>
          {index < items.length - 1 ? (
            <span className='absolute left-4 top-9 h-[calc(100%-2.25rem)] w-px bg-border' aria-hidden='true' />
          ) : null}
          <span
            className={cn(
              "relative flex size-8 shrink-0 items-center justify-center rounded-full ring-4 ring-card",
              TONES[item.tone ?? "default"],
            )}>
            <Icon className='size-4' aria-hidden='true' />
          </span>
          <div className='min-w-0 flex-1 pt-1'>
            <div className='flex items-start justify-between gap-2'>
              <div className='min-w-0 text-sm text-foreground'>{item.title}</div>
              {item.actions ? <div className='-mt-1 shrink-0'>{item.actions}</div> : null}
            </div>
            {item.detail ? <div className='mt-0.5 text-sm text-muted-foreground'>{item.detail}</div> : null}
            {item.meta ? <p className='mt-0.5 text-xs text-muted-foreground'>{item.meta}</p> : null}
          </div>
        </li>
      );
    })}
  </ol>
);
