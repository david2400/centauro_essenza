"use client";

import { useTranslations } from "next-intl";
import { BiChevronRight, BiHome } from "react-icons/bi";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@repo/ui/breadcrumbs/scenes/breadcrumb";
import { Link, usePathname } from "@/shared/i18n/routing";
import { NAV_SECTIONS } from "../config/nav-items";
import { isActive, leafIsActive } from "../utils/nav.utils";

const separator = (
  <BreadcrumbSeparator>
    <BiChevronRight className='text-muted-foreground/60' />
  </BreadcrumbSeparator>
);

/**
 * Migas de pan del panel (primitivas de `@repo/ui`): Inicio › grupo › página, sacadas del mismo menú (una sola
 * fuente). En un detalle (`/ventas/orders/123`) la página queda como enlace para volver al listado.
 */
export function NavBreadcrumbs() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();

  let group: string | null = null;
  let leaf: { label: string; href: string; exact: boolean } | null = null;
  for (const section of NAV_SECTIONS) {
    for (const entry of section.entries) {
      if (entry.href && entry.href !== "/" && isActive(pathname, entry.href)) {
        leaf = { label: t(`groups.${entry.key}`), href: entry.href, exact: pathname === entry.href };
      }
      for (const item of entry.items ?? []) {
        if (leafIsActive(pathname, item)) {
          group = t(`groups.${entry.key}`);
          leaf = { label: t(`items.${entry.key}.${item.key}`), href: item.href, exact: pathname === item.href };
        }
      }
    }
  }
  const home = pathname === "/";

  return (
    <Breadcrumb aria-label={t("breadcrumb")} className='hidden min-w-0 lg:block'>
      <BreadcrumbList className='flex-nowrap gap-1.5 sm:gap-1.5'>
        <BreadcrumbItem>
          {home ? (
            <BreadcrumbPage className='flex items-center gap-1.5 font-medium'>
              <BiHome className='h-4 w-4' aria-hidden='true' />
              {t("groups.home")}
            </BreadcrumbPage>
          ) : (
            <BreadcrumbLink asChild>
              <Link
                href='/'
                aria-label={t("groups.home")}
                className='flex h-7 items-center rounded-md px-1 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/40'>
                <BiHome className='h-4 w-4' aria-hidden='true' />
              </Link>
            </BreadcrumbLink>
          )}
        </BreadcrumbItem>
        {group ? (
          <>
            {separator}
            <BreadcrumbItem className='min-w-0'>
              <span className='truncate'>{group}</span>
            </BreadcrumbItem>
          </>
        ) : null}
        {leaf ? (
          <>
            {separator}
            <BreadcrumbItem className='min-w-0'>
              {leaf.exact ? (
                <BreadcrumbPage className='truncate font-medium'>{leaf.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link
                    href={leaf.href}
                    className='truncate rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/40'>
                    {leaf.label}
                  </Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </>
        ) : null}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
