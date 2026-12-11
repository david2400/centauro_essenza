"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/shared/i18n/routing";

/**
 * Margen y ancho máximo comunes del contenido. Antes cada pantalla lo resolvía por su cuenta y los listados
 * quedaban pegados al menú y al borde derecho. El login va a pantalla completa, sin marco.
 */
export function PageFrame({ children }: { children: ReactNode }) {
  const bare = usePathname().startsWith("/auth");
  if (bare) return <>{children}</>;
  return <div className='mx-auto w-full max-w-[96rem] px-4 py-6 sm:px-6 lg:px-8 lg:py-8'>{children}</div>;
}
