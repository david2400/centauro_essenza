/** @format */

import type { ComponentType, ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  /** Texto pequeño sobre el título (dominio o sección). */
  eyebrow?: string;
  /** Botones de acción alineados a la derecha. */
  actions?: ReactNode;
}

/**
 * Encabezado estándar de los módulos: icono, título (h2), descripción y
 * acciones. Mantiene la misma jerarquía visual en todas las pantallas.
 */
export const PageHeader = ({ title, description, icon: Icon, eyebrow, actions }: PageHeaderProps) => (
  <header className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
    <div className='flex min-w-0 items-start gap-3.5'>
      {Icon ? (
        <div className='mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary shadow-[0_1px_2px_hsl(var(--foreground)/0.05)]'>
          <Icon className='h-5 w-5' aria-hidden='true' />
        </div>
      ) : null}
      <div className='min-w-0'>
        {eyebrow ? (
          <p className='mb-0.5 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground'>{eyebrow}</p>
        ) : null}
        <h2 className='truncate text-xl font-semibold tracking-tight text-foreground sm:text-[1.625rem] sm:leading-8'>{title}</h2>
        {description ? <p className='mt-1 max-w-3xl text-sm text-muted-foreground'>{description}</p> : null}
      </div>
    </div>
    {actions ? <div className='flex shrink-0 flex-wrap items-center gap-2'>{actions}</div> : null}
  </header>
);
