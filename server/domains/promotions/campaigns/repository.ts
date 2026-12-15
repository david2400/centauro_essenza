import 'server-only';

import { server_fetch } from '@/server/lib/server-fetch';
import { to_list } from '@/server/lib/list-response';
import { promotions_tags } from '@/server/lib/cache-tags';
import type { PromotionDto, PromotionInput } from './types';

const base_path = '/api/shop/promotions/campaigns';
const by_id_path = (id: number) => `${base_path}/${id}`;

export const promotions_repository = {
  async list_promotions(): Promise<PromotionDto[]> {
    const response = await server_fetch.get<unknown>(base_path, { revalidate: 0, tags: [promotions_tags.list()] });
    return to_list<PromotionDto>(response);
  },

  async get_promotion(id: number): Promise<PromotionDto> {
    return server_fetch.get<PromotionDto>(by_id_path(id), { revalidate: 0, tags: [promotions_tags.promotion(id)] });
  },

  async create_promotion(payload: PromotionInput): Promise<PromotionDto> {
    return server_fetch.post<PromotionDto>(base_path, payload, { revalidate: false });
  },

  async update_promotion(id: number, payload: PromotionInput): Promise<PromotionDto> {
    return server_fetch.put<PromotionDto>(by_id_path(id), payload, { revalidate: false });
  },

  /** Borrado lógico en draco. */
  async delete_promotion(id: number): Promise<void> {
    return server_fetch.delete<void>(by_id_path(id), { revalidate: false });
  },
} as const;
