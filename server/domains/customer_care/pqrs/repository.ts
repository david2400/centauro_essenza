import 'server-only';

import { cliente_fetch } from '@/server/lib/server-fetch';
import type { PageResult } from '@/shared/models/pagination';
import type { PqrsDetailDto, PqrsSearchQuery, PqrsStatsDto, PqrsSummaryDto, PqrsThreadDto } from './types';

const BASE = '/pqrs';
/** Sin caché: depende de la empresa y los permisos del token, y cambia con cada respuesta. */
const NO_CACHE = { revalidate: 0 } as const;

interface PageDto<T> {
  items: T[];
  page: number;
  size: number;
  total: number;
}

export const pqrs_repository = {
  async search(query: PqrsSearchQuery): Promise<PageResult<PqrsSummaryDto>> {
    const response = await cliente_fetch.get<PageDto<PqrsSummaryDto>>(BASE, {
      ...NO_CACHE,
      params: { q: query.q || undefined, page: query.page, size: query.size, status: query.status, type: query.type,
        overdue: query.overdue ? 'true' : undefined },
    });
    const size = response.size || query.size;
    return { items: response.items ?? [], page: response.page ?? 0, size, total: response.total ?? 0,
      totalPages: Math.ceil((response.total ?? 0) / size) };
  },
  stats: () => cliente_fetch.get<PqrsStatsDto>(`${BASE}/stats`, NO_CACHE),
  get: (id: number) => cliente_fetch.get<PqrsDetailDto>(`${BASE}/${id}`, NO_CACHE),
  thread: (id: number) => cliente_fetch.get<PqrsThreadDto>(`${BASE}/${id}/thread`, NO_CACHE),
  change_status: (id: number, status: string) => cliente_fetch.post<PqrsDetailDto>(`${BASE}/${id}/status`, { status }, NO_CACHE),
  respond: (id: number, response: string) => cliente_fetch.post<PqrsDetailDto>(`${BASE}/${id}/respond`, { response }, NO_CACHE),
  message: (id: number, form: FormData) => cliente_fetch.upload<PqrsThreadDto>(`${BASE}/${id}/messages`, form),
  file: (id: number, fileId: number, signal?: AbortSignal) => cliente_fetch.raw(`${BASE}/${id}/files/${fileId}`, signal),
};
