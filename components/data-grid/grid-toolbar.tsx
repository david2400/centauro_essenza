/** @format */

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { Table } from "@tanstack/react-table";
import { Buttons } from "@repo/ui/buttons/scenes";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@repo/ui/menu/scenes/dropdown-menu";
import { cn } from "@repo/ui/utils";
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineArrowDownTray,
  HiOutlineArrowPath,
  HiOutlineFunnel,
  HiOutlineMagnifyingGlass,
  HiOutlineViewColumns,
  HiChevronDown,
  HiXMark,
} from "react-icons/hi2";
import type { GridFilter } from "./types";

export type Density = "comfortable" | "compact";

interface GridToolbarProps<T> {
  table: Table<T>;
  search: string;
  onSearch: (value: string) => void;
  searchPlaceholder?: string;
  /** `false` oculta la búsqueda (el backend del recurso todavía no busca). */
  searchable?: boolean;
  filters: GridFilter<T>[];
  filterValue: (id: string) => string;
  onFilter: (id: string, value: string) => void;
  density: Density;
  onDensity: (value: Density) => void;
  onExport?: () => void;
  exporting?: boolean;
  onRefresh?: () => void;
  hasActiveQuery: boolean;
  onReset: () => void;
  extra?: ReactNode;
}

/** Filtros que se ven siempre; el resto va en "Más filtros" (los que tienen un valor se muestran igual). */
const INLINE_FILTERS = 3;

const chipClass =
  "inline-flex h-9 max-w-[16rem] items-center gap-2 rounded-lg border border-dashed border-input bg-card px-3 text-sm text-muted-foreground outline-none transition-colors hover:border-solid hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 data-[state=open]:border-solid data-[state=open]:text-foreground";
const chipActive = "border-solid border-primary/40 bg-accent text-foreground hover:border-primary/60";

/** Un filtro como "pastilla": muestra el nombre y, si hay, el valor elegido; abre un menú de opciones. */
function FilterChip<T>({
  filter,
  value,
  onChange,
  allLabel,
}: {
  filter: GridFilter<T>;
  value: string;
  onChange: (value: string) => void;
  allLabel: string;
}) {
  const selected = filter.options.find((option) => option.value === value);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type='button' className={cn(chipClass, selected && chipActive)}>
          <span className='shrink-0'>{filter.label}</span>
          {selected ? (
            <>
              <span className='h-4 w-px shrink-0 bg-border' aria-hidden='true' />
              <span className='truncate font-medium text-foreground'>{selected.label}</span>
            </>
          ) : null}
          <HiChevronDown className='h-3.5 w-3.5 shrink-0 opacity-60' aria-hidden='true' />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='start' className='max-h-80 min-w-52 overflow-y-auto'>
        <DropdownMenuLabel className='text-xs text-muted-foreground'>{filter.label}</DropdownMenuLabel>
        <FilterOptions filter={filter} value={value} onChange={onChange} allLabel={allLabel} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function FilterOptions<T>({
  filter,
  value,
  onChange,
  allLabel,
}: {
  filter: GridFilter<T>;
  value: string;
  onChange: (value: string) => void;
  allLabel: string;
}) {
  return (
    <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
      <DropdownMenuRadioItem value=''>{allLabel}</DropdownMenuRadioItem>
      {filter.options.map((option) => (
        <DropdownMenuRadioItem key={option.value} value={option.value}>
          {option.label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  );
}

export function GridToolbar<T>({
  table,
  search,
  onSearch,
  searchPlaceholder,
  searchable = true,
  filters,
  filterValue,
  onFilter,
  density,
  onDensity,
  onExport,
  exporting,
  onRefresh,
  hasActiveQuery,
  onReset,
  extra,
}: GridToolbarProps<T>) {
  const t = useTranslations("Grid");
  const [draft, setDraft] = useState(search);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sincroniza cuando la URL cambia desde fuera (atrás/adelante, limpiar).
  useEffect(() => setDraft(search), [search]);

  // Búsqueda con espera: no dispara una petición por cada tecla.
  useEffect(() => {
    if (draft === search) return;
    const timer = window.setTimeout(() => onSearch(draft.trim()), 350);
    return () => window.clearTimeout(timer);
  }, [draft, search, onSearch]);

  // Atajo "/" para enfocar la búsqueda (como en GitHub o Linear).
  useEffect(() => {
    if (!searchable) return;
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [searchable]);

  const hideable = table.getAllLeafColumns().filter((column) => column.getCanHide());
  const inlineFilters = filters.filter((filter, index) => index < INLINE_FILTERS || filterValue(filter.id));
  const moreFilters = filters.filter((filter) => !inlineFilters.includes(filter));

  return (
    <div className='flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between'>
      <div className='flex flex-1 flex-wrap items-center gap-2'>
        {searchable ? (
          <label className='relative w-full sm:max-w-[17rem]'>
            <span className='sr-only'>{t("search")}</span>
            <HiOutlineMagnifyingGlass
              className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground'
              aria-hidden='true'
            />
            <input
              ref={inputRef}
              type='search'
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") onSearch(draft.trim());
                if (event.key === "Escape") setDraft("");
              }}
              placeholder={searchPlaceholder ?? t("searchPlaceholder")}
              className='h-9 w-full rounded-lg border border-input bg-card pl-9 pr-10 text-sm text-foreground shadow-[0_1px_2px_hsl(var(--foreground)/0.04)] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25'
            />
            <kbd className='pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground sm:block'>
              /
            </kbd>
          </label>
        ) : null}

        {inlineFilters.map((filter) => (
          <FilterChip
            key={filter.id}
            filter={filter}
            value={filterValue(filter.id)}
            onChange={(value) => onFilter(filter.id, value)}
            allLabel={t("all")}
          />
        ))}

        {moreFilters.length > 0 ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type='button' className={chipClass}>
                <HiOutlineFunnel className='h-4 w-4' aria-hidden='true' />
                {t("moreFilters", { count: moreFilters.length })}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='start' className='min-w-52'>
              {moreFilters.map((filter) => (
                <DropdownMenuSub key={filter.id}>
                  <DropdownMenuSubTrigger>{filter.label}</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className='max-h-80 min-w-48 overflow-y-auto'>
                    <FilterOptions
                      filter={filter}
                      value={filterValue(filter.id)}
                      onChange={(value) => onFilter(filter.id, value)}
                      allLabel={t("all")}
                    />
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}

        {hasActiveQuery ? (
          <Buttons variant='link' size='sm' onClick={onReset} className='px-2'>
            <HiXMark className='h-4 w-4' aria-hidden='true' />
            {t("clearFilters")}
          </Buttons>
        ) : null}
      </div>

      <div className='flex flex-wrap items-center gap-2'>
        {extra}

        {onRefresh ? (
          <Buttons
            variant='outline'
            size='icon-sm'
            onClick={onRefresh}
            aria-label={t("refresh")}
            title={t("refresh")}
           >
            <HiOutlineArrowPath className='h-4 w-4' aria-hidden='true' />
          </Buttons>
        ) : null}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Buttons variant='outline' size='sm' aria-label={t("view")}>
              <HiOutlineViewColumns className='h-4 w-4' aria-hidden='true' />
              <span className='hidden sm:inline'>{t("view")}</span>
            </Buttons>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end' className='w-56'>
            <DropdownMenuLabel>{t("columns")}</DropdownMenuLabel>
            {hideable.map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(Boolean(value))}
                onSelect={(event) => event.preventDefault()}>
                {column.columnDef.meta?.label ?? column.id}
              </DropdownMenuCheckboxItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuLabel className='flex items-center gap-2'>
              <HiOutlineAdjustmentsHorizontal className='h-4 w-4' aria-hidden='true' />
              {t("density")}
            </DropdownMenuLabel>
            {(["comfortable", "compact"] as const).map((value) => (
              <DropdownMenuCheckboxItem
                key={value}
                checked={density === value}
                onCheckedChange={() => onDensity(value)}>
                {t(`densities.${value}`)}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {onExport ? (
          <Buttons variant='outline' size='sm' onClick={onExport} loading={exporting}>
            <HiOutlineArrowDownTray className='h-4 w-4' aria-hidden='true' />
            <span className='hidden sm:inline'>{t("export")}</span>
          </Buttons>
        ) : null}
      </div>
    </div>
  );
}
