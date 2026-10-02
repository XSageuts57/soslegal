// app/cursos/cursos/page.tsx

import { Layout } from '@/components/layout/Layout';
import { CursoCard } from '@/components/cursos/CursoCard';
import { SubseccionesNav } from '@/components/cursos/SubseccionesNav';
import { getProductosPorTipo } from '@/lib/cursos/catalogo';

export const metadata = {
  title: 'Cursos Virtuales | SOSLEGAL',
  description: 'Cursos en línea sobre derecho público y gestión parlamentaria.',
};

export default function CursosSubPage() {
  const cursos = getProductosPorTipo('curso');

  return (
    <Layout>
      <section className="py-16 bg-white border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">
              Cursos
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2 mb-4">
              Cursos virtuales especializados
            </h1>
            <p className="text-lg text-[#4a4a4a]">
              Formación flexible en línea para profesionales del sector público y privado.
            </p>
          </div>
        </div>
      </section>

      <SubseccionesNav />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {cursos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cursos.map((c) => (
                <CursoCard key={c.slug} producto={c} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[#4a4a4a]">Próximamente más cursos virtuales.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}