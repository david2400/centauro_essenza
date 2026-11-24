/** @format */

export type {
  PqrsAttachmentDto as IPqrsAttachment,
  PqrsDetailDto as IPqrsDetail,
  PqrsMessageDto as IPqrsMessage,
  PqrsStatsDto as IPqrsStats,
  PqrsStatus,
  PqrsSummaryDto as IPqrsSummary,
  PqrsThreadDto as IPqrsThread,
  PqrsType,
} from "@/server/domains/customer_care/pqrs/types";

export const PQRS_HREF = "/postventa/pqrs";
export const PQRS_STATUSES = ["RECIBIDA", "EN_TRAMITE", "RESPONDIDA", "CERRADA"] as const;
export const PQRS_TYPES = ["PETICION", "QUEJA", "RECLAMO", "SUGERENCIA", "FELICITACION"] as const;
/** Filtro de estado de la bandeja: abiertas (por defecto en la vista), vencidas o un estado puntual. */
export const PQRS_STATUS_FILTERS = ["OVERDUE", ...PQRS_STATUSES] as const;

export const PQRS_STATUS_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  RECIBIDA: "default",
  EN_TRAMITE: "secondary",
  RESPONDIDA: "outline",
  CERRADA: "outline",
};

/** Reglas de adjuntos (las mismas que valida centauro_cliente). */
export const PQRS_FILES = {
  max: 3,
  maxBytes: 5 * 1024 * 1024,
  accept: "application/pdf,image/jpeg,image/png,image/webp",
  types: ["application/pdf", "image/jpeg", "image/png", "image/webp"],
} as const;
