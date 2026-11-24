import path from 'node:path';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./shared/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // swcMinify: true,
  // Standalone output creates symlinks, which requires admin/Developer Mode on
  // Windows. Enable it explicitly for deploys: BUILD_STANDALONE=true pnpm build
  output: process.env.BUILD_STANDALONE === 'true' ? 'standalone' : undefined,
  outputFileTracingRoot: path.join(__dirname, '../../'),
  // Adjuntos (PQRS, documentos de vendedores): hasta 3 archivos de 5 MB por envío; el límite por defecto es 1 MB.
  experimental: { serverActions: { bodySizeLimit: '16mb' } },
};

export default withNextIntl(nextConfig);
