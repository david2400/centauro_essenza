/** Estado de la tienda en línea y sus pagos, tal como lo entrega draco (sin llaves ni secretos). */
export type SetupCheckStatus = "OK" | "WARN" | "ERROR";

export interface ISetupCheck {
  code: string;
  status: SetupCheckStatus;
  detail?: string | null;
}

export interface ISetupGateway {
  provider: string;
  configured: boolean;
  environment?: string | null;
  webhook_url?: string | null;
}

export interface ISetupMethod {
  id: number;
  name: string;
  provider: string;
  usable: boolean;
}

export interface IStorefrontSetup {
  ready: boolean;
  store_name: string;
  currency: string;
  company_id?: number | null;
  return_url?: string | null;
  visible_products: number;
  gateways: ISetupGateway[];
  methods: ISetupMethod[];
  checks: ISetupCheck[];
}

export interface IGatewayConnectionTest {
  provider: string;
  supported: boolean;
  ok: boolean;
  message: string;
  merchant?: string | null;
}

/** Códigos de revisión que tienen texto propio en i18n (`Administre.storefrontSetup.checks`). */
export const SETUP_CHECK_CODES = [
  "STORE_ENABLED",
  "RETURN_URL_TOKEN",
  "OTHER_COMPANY",
  "NO_PAYMENT_METHOD",
  "PAYMENT_METHOD",
  "METHOD_WITHOUT_KEYS",
  "SANDBOX_ACTIVE",
  "WOMPI_TEST",
  "WOMPI_PRODUCTION",
  "WEBHOOK_LOCAL",
  "WEBHOOK_PUBLIC",
  "CATALOG",
  "CATALOG_EMPTY",
  "CUSTOMER_NOTICES",
  "CUSTOMER_NOTICES_OFF",
] as const;

export type SetupCheckCode = (typeof SETUP_CHECK_CODES)[number];

export const isSetupCheckCode = (value: string): value is SetupCheckCode =>
  (SETUP_CHECK_CODES as readonly string[]).includes(value);

/** Pasarelas con nombre propio en i18n (`Administre.storefrontSetup.providers`). */
export const isKnownProvider = (value: string): value is "WOMPI" | "MERCADO_PAGO" | "SANDBOX" =>
  value === "WOMPI" || value === "MERCADO_PAGO" || value === "SANDBOX";

/** Origen de la tienda a partir de la URL de regreso del pago (p. ej. http://localhost:3000). */
export const storeOrigin = (returnUrl?: string | null): string | null => {
  if (!returnUrl) return null;
  try {
    return new URL(returnUrl.replace("{token}", "x")).origin;
  } catch {
    return null;
  }
};
