// app/publicaciones/page.tsx
import { Suspense } from 'react';
import { Layout } from '@/components/layout/Layout';
import PublicacionesClient from './PublicacionesClient';

export default function PublicacionesPage() {
  return (
    <Layout>
      <Suspense fallback={
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 border-4 border-[#cfa36f] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[#4a4a4a]">Cargando publicaciones...</p>
          </div>
        </div>
      }>
        <PublicacionesClient />
      </Suspense>
    </Layout>
  );
}