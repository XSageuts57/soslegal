// app/cursos/seminarios/page.tsx

import { Layout } from '@/components/layout/Layout';
import { PromocionCard } from '@/components/cursos/PromocionCard';
import { SubseccionesNav } from '@/components/cursos/SubseccionesNav';
import { getProductosPorTipo } from '@/lib/cursos/catalogo';

export const metadata = {
  title: 'Seminarios | SOSLEGAL',
  description: 'Seminarios especializados en derecho y gestión pública.',
};

export default function SeminariosPage() {
  const seminarios = getProductosPorTipo('seminario');

  return (
    <Layout>
      <section className="py-16 bg-white border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">
              Seminarios
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2 mb-4">
              Encuentros temáticos con especialistas
            </h1>
            <p className="text-lg text-[#4a4a4a]">
              Seminarios de actualización y análisis sobre temas clave del derecho público.
            </p>
          </div>
        </div>
      </section>

      <SubseccionesNav />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {seminarios.map((s) => (
              <PromocionCard key={s.slug} producto={s} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}