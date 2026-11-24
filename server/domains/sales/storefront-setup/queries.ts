import 'server-only';

import { cache } from 'react';

import { storefront_setup_repository } from './repository';

export const get_storefront_setup = cache(async () => storefront_setup_repository.get_setup());
