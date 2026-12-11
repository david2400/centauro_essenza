import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

import { auth } from '@/auth';
import { pqrs_repository } from '@/server/domains/customer_care/pqrs/repository';
import { ServerApiError } from '@/server/lib/types';

/**
 * Descarga de un adjunto de PQRS. Exige sesión y reenvía a centauro_cliente con el token del usuario, que valida
 * empresa y permiso (PQRS.VER). Siempre como descarga: nunca se abre como página.
 */
const ALLOWED_TYPES = new Set(['application/pdf', 'image/png', 'image/jpeg', 'image/webp']);

/**
 * Solo desarrollo local (DEV_SKIP_AUTH=1 en .env.local). En producción nunca omite la sesión, aunque la variable
 * quede puesta por error. La variable no se declara en turbo.json porque no debe existir fuera del equipo de desarrollo.
 */
// eslint-disable-next-line turbo/no-undeclared-env-vars
const DEV_SKIP_AUTH = process.env.DEV_SKIP_AUTH === '1' && process.env.NODE_ENV !== 'production';

export async function GET(request: Request, { params }: { params: Promise<{ id: string; fileId: string }> }) {
  const session = await auth();
  if (!session?.accessToken && !DEV_SKIP_AUTH) {
    return NextResponse.json({ message: 'Sesión requerida' }, { status: 401 });
  }
  const { id, fileId } = await params;
  const pqrsId = Number(id);
  const attachmentId = Number(fileId);
  if (!Number.isInteger(pqrsId) || pqrsId <= 0 || !Number.isInteger(attachmentId) || attachmentId <= 0) {
    return NextResponse.json({ message: 'Archivo inválido' }, { status: 400 });
  }
  try {
    const upstream = await pqrs_repository.file(pqrsId, attachmentId, request.signal);
    const type = (upstream.headers.get('Content-Type') ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
    const headers = new Headers({
      'Content-Type': ALLOWED_TYPES.has(type) ? type : 'application/octet-stream',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "sandbox; default-src 'none'",
      'Content-Disposition': upstream.headers.get('Content-Disposition') ?? 'attachment',
    });
    const length = upstream.headers.get('Content-Length');
    if (length) headers.set('Content-Length', length);
    return new NextResponse(upstream.body, { status: 200, headers });
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ServerApiError) {
      const status = error.status && error.status >= 400 ? error.status : 500;
      return NextResponse.json({ message: status === 403 ? 'Sin permiso' : status === 404 ? 'No encontrado' : 'No se pudo descargar' }, { status });
    }
    return NextResponse.json({ message: 'No se pudo descargar' }, { status: 500 });
  }
}
