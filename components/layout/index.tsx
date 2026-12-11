/** @format */

import type { ReactNode } from "react";
import { Nav, SideNav } from "@components/navbar/scenes";
import { Toaster } from "@repo/ui/toasts/scenes/toaster";
import { Footer } from "../footer";
import { NotificationHost } from "../notifications";
import { PageFrame } from "./page-frame";
import { SinAuth } from "./sin-auth";

/**
 * Estructura común de la aplicación: menú lateral a toda la altura (desde `lg`) y, a su derecha, barra
 * superior con migas de pan, contenido con márgenes comunes y pie.
 *
 * Es un Server Component: sólo compone. `Nav` y `Toaster` declaran por su
 * cuenta el límite de cliente, así que no hace falta enviar este archivo al
 * navegador.
 */
export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className='flex min-h-screen'>
      <SideNav />
      <div className='flex min-w-0 flex-1 flex-col'>
        <Nav />
        <Toaster />
        <NotificationHost />
        <main id='main-content' className='main-content flex-1'>
          <PageFrame>{children}</PageFrame>
        </main>
        <SinAuth>
          <Footer />
        </SinAuth>
      </div>
    </div>
  );
};
