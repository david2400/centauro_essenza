import type { ParseGridQueryOptions } from '@/server/lib/pagination';

/** Filtros de la bandeja de PQRS (centauro_cliente ordena por radicación, la más reciente primero). */
export const PQRS_GRID: ParseGridQueryOptions = {
  sortable: [],
  filters: ['status', 'type'],
  default_sort: null,
};
