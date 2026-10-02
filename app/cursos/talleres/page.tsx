// app/cursos/talleres/page.tsx

import { Layout } from '@/components/layout/Layout';
import { CursoCard } from '@/components/cursos/CursoCard';
import { SubseccionesNav } from '@/components/cursos/SubseccionesNav';
import { getProductosPorTipo } from '@/lib/cursos/catalogo';

export const metadata = {
  title: 'Talleres | SOSLEGAL',
  description: 'Sesiones prácticas aplicadas a casos reales.',
};

export default function TalleresPage() {
  const talleres = getProductosPorTipo('taller');

  return (
    <Layout>
      <section className="py-16 bg-white border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">
              Talleres
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2 mb-4">
              Aprendizaje aplicado
            </h1>
            <p className="text-lg text-[#4a4a4a]">
              Talleres prácticos que hemos dictado para fortalecer competencias profesionales.
            </p>
          </div>
        </div>
      </section>

      <SubseccionesNav />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {talleres.map((t) => (
              <CursoCard key={t.slug} producto={t} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}