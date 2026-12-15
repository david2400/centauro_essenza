'use server';

import { unstable_rethrow } from 'next/navigation';
import { revalidateTag } from 'next/cache';

import { promotions_repository } from './repository';
import type { PromotionDto, PromotionInput } from './types';
import { promotions_tags } from '@/server/lib/cache-tags';
import { ServerApiError } from '@/server/lib/types';

type ActionResult<T = void> = { success: true; data: T } | { success: false; error: string; status?: number };

function handle_error(error: unknown): ActionResult<never> {
  if (error instanceof ServerApiError) {
    return { success: false, error: error.message, status: error.status };
  }
  return { success: false, error: error instanceof Error ? error.message : 'Unexpected error' };
}

export async function create_promotion_action(payload: PromotionInput): Promise<ActionResult<PromotionDto>> {
  try {
    const result = await promotions_repository.create_promotion(payload);
    revalidateTag(promotions_tags.list());
    return { success: true, data: result };
  } catch (error) {
    unstable_rethrow(error);
    return handle_error(error);
  }
}

export async function update_promotion_action(id: number, payload: PromotionInput): Promise<ActionResult<PromotionDto>> {
  try {
    const result = await promotions_repository.update_promotion(id, payload);
    revalidateTag(promotions_tags.list());
    revalidateTag(promotions_tags.promotion(id));
    return { success: true, data: result };
  } catch (error) {
    unstable_rethrow(error);
    return handle_error(error);
  }
}

export async function delete_promotion_action(id: number): Promise<ActionResult> {
  try {
    await promotions_repository.delete_promotion(id);
    revalidateTag(promotions_tags.list());
    revalidateTag(promotions_tags.promotion(id));
    return { success: true, data: undefined };
  } catch (error) {
    unstable_rethrow(error);
    return handle_error(error);
  }
}
