// app/biblioteca/[slug]/page.tsx

import { Suspense } from 'react';
import { Layout } from '@/components/layout/Layout';
import NormaClient from './NormaClient';

export default async function NormaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Layout>
      <Suspense
        fallback={
          <div className="container mx-auto px-4 py-24 text-center">
            <div className="w-16 h-16 border-4 border-[#cfa36f] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[#4a4a4a]">Cargando norma...</p>
          </div>
        }
      >
        <NormaClient slug={slug} />
      </Suspense>
    </Layout>
  );
}