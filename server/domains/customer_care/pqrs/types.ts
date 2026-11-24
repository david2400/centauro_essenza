/** Contratos de PQRS de centauro_cliente (JSON en snake_case). */

export type PqrsStatus = 'RECIBIDA' | 'EN_TRAMITE' | 'RESPONDIDA' | 'CERRADA';
export type PqrsType = 'PETICION' | 'QUEJA' | 'RECLAMO' | 'SUGERENCIA' | 'FELICITACION';

export interface PqrsSummaryDto {
  id: number;
  radicado: string;
  type: PqrsType;
  status: PqrsStatus;
  subject: string;
  name: string;
  email: string;
  order_number: string | null;
  created_at: string;
  due_date: string;
  overdue: boolean;
  assigned_to: string | null;
}

export interface PqrsDetailDto extends Omit<PqrsSummaryDto, 'overdue'> {
  description: string;
  doc_type: string;
  doc_number: string;
  phone: string | null;
  overdue: boolean;
  response: string | null;
  responded_at: string | null;
  responded_by: string | null;
  closed_at: string | null;
  next_statuses: PqrsStatus[];
}

export interface PqrsAttachmentDto {
  id: number;
  file_name: string;
  content_type: string;
  size: number;
  created_at: string;
}

export interface PqrsMessageDto {
  id: number;
  author: 'CUSTOMER' | 'STAFF';
  author_name: string | null;
  body: string | null;
  created_at: string;
  attachments: PqrsAttachmentDto[];
}

export interface PqrsThreadDto {
  attachments: PqrsAttachmentDto[];
  messages: PqrsMessageDto[];
  linked_account: boolean;
  can_write: boolean;
}

export interface PqrsStatsDto {
  open: number;
  overdue: number;
  received: number;
  answered30: number;
}

/** Filtros de la bandeja (centauro_cliente: status, type, overdue=true). */
export interface PqrsSearchQuery {
  q: string;
  page: number;
  size: number;
  status?: string;
  type?: string;
  overdue?: boolean;
}
