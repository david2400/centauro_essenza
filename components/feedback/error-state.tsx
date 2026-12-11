"use client";

import { useEffect } from "react";
import { Buttons } from "@repo/ui/buttons/scenes";
import { HiOutlineArrowPath, HiOutlineExclamationTriangle } from "react-icons/hi2";

interface ErrorStateProps {
  /** Título en lenguaje del usuario, no el mensaje técnico. */
  title?: string;
  description?: string;
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Cuerpo compartido de los `error.tsx` de cada sección.
 *
 * Muestra un mensaje comprensible y un botón para reintentar. El detalle
 * técnico se registra en consola y sólo se despliega en desarrollo, para no
 * exponer trazas del servidor al usuario final.
 */
export function ErrorState({
  title = "No pudimos cargar esta sección",
  description = "Ocurrió un problema al obtener la información. Puedes reintentar; si persiste, avisa al equipo de soporte.",
  error,
  reset,
}: ErrorStateProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      role='alert'
      className='mx-auto flex w-full max-w-xl flex-col items-center gap-4 rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-[0_1px_2px_hsl(var(--foreground)/0.04)]'>
      <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive'>
        <HiOutlineExclamationTriangle className='h-5 w-5' aria-hidden='true' />
      </span>
      <div className='space-y-1.5'>
        <h2 className='text-base font-semibold text-foreground'>{title}</h2>
        <p className='mx-auto max-w-md text-sm text-muted-foreground'>{description}</p>
      </div>

      {/* NODE_ENV lo fija Next.js en el build; no es una variable de entorno del pipeline de Turborepo. */}
      {/* eslint-disable-next-line turbo/no-undeclared-env-vars */}
      {process.env.NODE_ENV !== "production" ? (
        <pre className='max-w-full overflow-x-auto rounded-lg bg-muted px-4 py-3 text-left text-xs text-muted-foreground'>
          {error.message}
        </pre>
      ) : null}

      {error.digest ? (
        <p className='text-xs text-muted-foreground'>
          Código de referencia: {error.digest}
        </p>
      ) : null}

      <Buttons onClick={reset} leftIcon={<HiOutlineArrowPath className='h-4 w-4' aria-hidden='true' />}>
        Reintentar
      </Buttons>
    </div>
  );
}
