/** @format */

import type { ReactNode } from "react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@repo/ui/empties/scenes/empty";

interface EmptyStateProps {
  /** Icono opcional; se marca como decorativo. */
  icon?: ReactNode;
  title: string;
  description?: string;
  /** Acción primaria sugerida, p. ej. "Crear el primero". */
  action?: ReactNode;
}

/**
 * Estado vacío común para tablas y listados, sobre las primitivas `Empty` de `@repo/ui`.
 *
 * Antes, cuando el backend devolvía cero registros, las pantallas mostraban
 * una tabla con sólo la fila de encabezados, sin explicar qué pasaba ni qué
 * podía hacer el usuario.
 */
export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <Empty className='gap-4 rounded-xl border border-dashed border-input bg-muted/40 px-6 py-12 md:p-12'>
      <EmptyHeader>
        {icon ? (
          <EmptyMedia variant='icon' aria-hidden='true' className='border border-border bg-card text-muted-foreground'>
            {icon}
          </EmptyMedia>
        ) : null}
        <EmptyTitle className='text-sm font-semibold text-foreground'>{title}</EmptyTitle>
        {description ? <EmptyDescription className='max-w-md'>{description}</EmptyDescription> : null}
      </EmptyHeader>
      {action ? <EmptyContent>{action}</EmptyContent> : null}
    </Empty>
  );
}
