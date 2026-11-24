'use server';

import { unstable_rethrow } from 'next/navigation';

import { storefront_setup_repository } from './repository';
import type { GatewayConnectionTestDto } from './types';
import { ServerApiError } from '@/server/lib/types';

type ActionResult<T> = { success: true; data: T } | { success: false; error: string; status?: number };

const PROVIDERS = new Set(['WOMPI', 'MERCADO_PAGO', 'SANDBOX']);

export async function test_gateway_connection_action(provider: string): Promise<ActionResult<GatewayConnectionTestDto>> {
  const code = provider.trim().toUpperCase();
  if (!PROVIDERS.has(code)) {
    return { success: false, error: 'Pasarela desconocida' };
  }
  try {
    return { success: true, data: await storefront_setup_repository.test_gateway(code) };
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ServerApiError) {
      return { success: false, error: error.message, status: error.status };
    }
    return { success: false, error: error instanceof Error ? error.message : 'Unexpected error' };
  }
}
