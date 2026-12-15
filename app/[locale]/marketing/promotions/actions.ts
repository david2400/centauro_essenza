'use server';

import {
  create_promotion_action,
  delete_promotion_action,
  update_promotion_action,
} from '@/server/domains/promotions/campaigns/actions';
import type { PromotionInput } from '@/server/domains/promotions/campaigns/types';

type ActionResult = { success: true } | { success: false; error: string };

const fail = (error: string | undefined, fallback: string): ActionResult => ({ success: false, error: error ?? fallback });

/** Draco valida todo (`Promotion.validated()`) y devuelve el motivo en español si algo no cuadra. */
export async function savePromotionServerAction(id: number | null, payload: PromotionInput): Promise<ActionResult> {
  const result = id == null ? await create_promotion_action(payload) : await update_promotion_action(id, payload);
  return result.success ? { success: true } : fail(result.error, 'No se pudo guardar la promoción');
}

export async function deletePromotionServerAction(id: number): Promise<ActionResult> {
  const result = await delete_promotion_action(id);
  return result.success ? { success: true } : fail(result.error, 'No se pudo eliminar la promoción');
}
