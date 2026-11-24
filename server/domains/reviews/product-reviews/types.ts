import 'server-only';

import type { components } from '@/server/lib/essenza-openapi-types';

/** `store_response`: respuesta pública de la tienda (aún no está en los tipos generados de OpenAPI). */
export type ProductReviewDto = components['schemas']['ProductReviewDto'] & {
  store_response?: string | null;
  store_response_at?: string | null;
};
export type CreateProductReviewDto = components['schemas']['CreateProductReviewDto'];
export type UpdateProductReviewDto = components['schemas']['UpdateProductReviewDto'];
export type VoteProductReviewHelpfulDto = components['schemas']['VoteProductReviewHelpfulDto'];
/** `store_response`: undefined no la toca; vacía la quita. */
export type ModerateProductReviewDto = components['schemas']['ModerateProductReviewDto'] & { store_response?: string };

export type UpdateProductReviewPayload = UpdateProductReviewDto & { id: number };
export type VoteReviewPayload = VoteProductReviewHelpfulDto & { id: number };
export type ModerateReviewPayload = ModerateProductReviewDto & { id: number };
