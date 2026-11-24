'use server';

import { test_gateway_connection_action } from '@/server/domains/sales/storefront-setup/actions';
import type { GatewayConnectionTestDto } from '@/server/domains/sales/storefront-setup/types';

type ActionResult<T> = { success: true; data: T } | { success: false; error: string };

/** Prueba de conexión de solo lectura con la pasarela (draco exige VENTAS.GESTIONAR). */
export async function testGatewayConnectionServerAction(provider: string): Promise<ActionResult<GatewayConnectionTestDto>> {
  const result = await test_gateway_connection_action(provider);
  return result.success ? { success: true, data: result.data } : { success: false, error: result.error };
}
