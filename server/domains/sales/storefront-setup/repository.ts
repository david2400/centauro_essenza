import 'server-only';

import { server_fetch } from '@/server/lib/server-fetch';
import type { GatewayConnectionTestDto, StorefrontSetupDto } from './types';

const base_path = '/api/shop/sales/storefront/setup';

export const storefront_setup_repository = {
  /** Estado de la tienda en línea y sus pagos (siempre fresco: depende de la configuración del servidor). */
  async get_setup(): Promise<StorefrontSetupDto> {
    return server_fetch.get<StorefrontSetupDto>(base_path, { revalidate: 0 });
  },

  /** Prueba de solo lectura con la pasarela (no crea cobros). */
  async test_gateway(provider: string): Promise<GatewayConnectionTestDto> {
    return server_fetch.post<GatewayConnectionTestDto>(`${base_path}/gateways/${encodeURIComponent(provider)}/test`, undefined, {
      revalidate: false,
    });
  },
} as const;
