/** @format */

import type { ComponentType, ReactNode } from "react";
import { cn } from "@repo/ui/utils";

export interface StatCardItem {
  label: string;
  value: ReactNode;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  /** Texto de apoyo bajo el valor (contexto, comparación…). */
  hint?: ReactNode;
  tone?: "default" | "success" | "warning" | "danger";
}

const TONE: Record<NonNullable<StatCardItem["tone"]>, string> = {
  default: "text-primary bg-primary/10",
  success: "text-success bg-success/10",
  warning: "text-warning bg-warning/15",
  danger: "text-destructive bg-destructive/10",
};

/**
 * Fila de indicadores (KPI) en una sola superficie, separados por líneas finas (no una tarjeta por cifra). Es
 * una lista de definiciones (`dl`) para que los lectores de pantalla asocien cada valor con su etiqueta.
 */
export const StatCards = ({ items, className }: { items: StatCardItem[]; className?: string }) => (
  <div
    className={cn(
      "overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_2px_hsl(var(--foreground)/0.04)]",
      className,
    )}>
    {/* Líneas por celda (izquierda y arriba) y la rejilla corrida 1px: el borde exterior oculta las de los bordes. */}
    <dl
      className={cn(
        "-ml-px -mt-px grid",
        items.length >= 4 ? "sm:grid-cols-2 xl:grid-cols-4" : items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
      )}>
    {items.map(({ label, value, icon: Icon, hint, tone = "default" }) => (
      <div key={label} className='min-w-0 border-l border-t border-border px-5 py-4'>
        <div className='flex items-center gap-2'>
          {Icon ? (
            <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md", TONE[tone])}>
              <Icon className='h-3.5 w-3.5' aria-hidden='true' />
            </span>
          ) : null}
          <dt className='truncate text-[13px] font-medium text-muted-foreground'>{label}</dt>
        </div>
        <dd className='mt-2 truncate text-2xl font-semibold tabular-nums tracking-tight text-foreground'>{value}</dd>
        {hint ? <dd className='mt-0.5 line-clamp-2 text-xs text-muted-foreground'>{hint}</dd> : null}
      </div>
    ))}
    </dl>
  </div>
);
