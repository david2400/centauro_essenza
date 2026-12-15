import 'server-only';

import { cache } from 'react';

import { promotions_repository } from './repository';

export const list_promotions = cache(async () => promotions_repository.list_promotions());

export const get_promotion = cache(async ({ id }: { id: number }) => promotions_repository.get_promotion(id));
