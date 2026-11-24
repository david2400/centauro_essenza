'use server';

import {
  moderate_product_review_action,
  delete_product_review_action,
} from '@/server/domains/reviews/product-reviews/actions';

type ActionResult = { success: true } | { success: false; error: string };

export type ModerationDecision = 'APPROVED' | 'REJECTED' | 'PENDING';

export async function moderateReviewServerAction(
  id: number,
  decision: ModerationDecision,
  notes?: string,
  storeResponse?: string,
): Promise<ActionResult> {
  if (storeResponse !== undefined && storeResponse.trim().length > 1000) {
    return { success: false, error: 'La respuesta puede tener hasta 1000 caracteres.' };
  }
  const result = await moderate_product_review_action({
    id,
    moderation_status: decision,
    is_approved: decision === 'APPROVED',
    moderation_notes: notes || undefined,
    store_response: storeResponse === undefined ? undefined : storeResponse.trim(),
  });
  return result.success ? { success: true } : { success: false, error: result.error ?? 'No se pudo moderar la reseña' };
}

export async function deleteReviewServerAction(id: number): Promise<ActionResult> {
  const result = await delete_product_review_action(id);
  return result.success ? { success: true } : { success: false, error: result.error ?? 'No se pudo eliminar la reseña' };
}
