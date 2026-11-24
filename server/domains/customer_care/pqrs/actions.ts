'use server';

import { unstable_rethrow } from 'next/navigation';

import { ServerApiError } from '@/server/lib/types';
import { pqrs_repository } from './repository';
import type { PqrsDetailDto, PqrsThreadDto } from './types';

type ActionResult<T> = { success: true; data: T } | { success: false; error: string; status?: number };

const FILE_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
const MAX_FILES = 3;
const MAX_BYTES = 5 * 1024 * 1024;

function failure(error: unknown): ActionResult<never> {
  if (error instanceof ServerApiError) return { success: false, error: error.message, status: error.status };
  return { success: false, error: error instanceof Error ? error.message : 'Error inesperado' };
}

const valid_id = (id: number) => Number.isInteger(id) && id > 0;

/** Cambia el estado (EN_TRAMITE o CERRADA). centauro_cliente valida el paso, la empresa y PQRS.GESTIONAR. */
export async function change_pqrs_status_action(id: number, status: 'EN_TRAMITE' | 'CERRADA'): Promise<ActionResult<PqrsDetailDto>> {
  if (!valid_id(id) || (status !== 'EN_TRAMITE' && status !== 'CERRADA')) return { success: false, error: 'Solicitud inválida' };
  try {
    return { success: true, data: await pqrs_repository.change_status(id, status) };
  } catch (error) {
    unstable_rethrow(error);
    return failure(error);
  }
}

/** Respuesta oficial: queda RESPONDIDA y le llega al comprador por correo. */
export async function respond_pqrs_action(id: number, response: string): Promise<ActionResult<PqrsDetailDto>> {
  const text = response.trim();
  if (!valid_id(id) || text.length < 10 || text.length > 4000) {
    return { success: false, error: 'La respuesta debe tener entre 10 y 4000 caracteres.' };
  }
  try {
    return { success: true, data: await pqrs_repository.respond(id, text) };
  } catch (error) {
    unstable_rethrow(error);
    return failure(error);
  }
}

/** Mensaje al comprador (texto y/o hasta 3 archivos). No reemplaza la respuesta oficial. */
export async function message_pqrs_action(id: number, form: FormData): Promise<ActionResult<PqrsThreadDto>> {
  if (!valid_id(id)) return { success: false, error: 'Solicitud inválida' };
  const body = String(form.get('body') ?? '').trim();
  const files = form.getAll('files').filter((f): f is File => f instanceof File && f.size > 0);
  if (!body && files.length === 0) return { success: false, error: 'Escribe un mensaje o adjunta un archivo.' };
  if (body.length > 2000) return { success: false, error: 'El mensaje puede tener hasta 2000 caracteres.' };
  if (files.length > MAX_FILES) return { success: false, error: `Puedes adjuntar hasta ${MAX_FILES} archivos.` };
  if (files.some((f) => f.size > MAX_BYTES || !FILE_TYPES.has(f.type))) {
    return { success: false, error: 'Solo PDF, JPG, PNG o WEBP de hasta 5 MB.' };
  }
  const upstream = new FormData();
  if (body) upstream.set('body', body);
  files.forEach((file) => upstream.append('files', file, file.name));
  try {
    return { success: true, data: await pqrs_repository.message(id, upstream) };
  } catch (error) {
    unstable_rethrow(error);
    return failure(error);
  }
}
