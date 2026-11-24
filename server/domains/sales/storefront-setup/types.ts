import 'server-only';

/** Respuesta de GET /api/shop/sales/storefront/setup (snake_case). Nunca trae llaves ni secretos. */
export interface StorefrontSetupCheckDto {
  code: string;
  status: 'OK' | 'WARN' | 'ERROR';
  detail?: string | null;
}

export interface StorefrontSetupGatewayDto {
  provider: string;
  configured: boolean;
  environment?: string | null;
  webhook_url?: string | null;
}

export interface StorefrontSetupMethodDto {
  id: number;
  name: string;
  provider: string;
  usable: boolean;
}

export interface StorefrontSetupDto {
  ready: boolean;
  store_name: string;
  currency: string;
  company_id?: number | null;
  return_url?: string | null;
  visible_products: number;
  gateways: StorefrontSetupGatewayDto[];
  methods: StorefrontSetupMethodDto[];
  checks: StorefrontSetupCheckDto[];
}

export interface GatewayConnectionTestDto {
  provider: string;
  supported: boolean;
  ok: boolean;
  message: string;
  merchant?: string | null;
}
