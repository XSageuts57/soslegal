// app/cursos/videos/page.tsx

import { Layout } from '@/components/layout/Layout';
import { CursoCard } from '@/components/cursos/CursoCard';
import { SubseccionesNav } from '@/components/cursos/SubseccionesNav';
import { getConVideo } from '@/lib/cursos/catalogo';

export const metadata = {
  title: 'Videos | SOSLEGAL',
  description: 'Grabaciones de nuestras sesiones, cursos y conferencias.',
};

export default function VideosPage() {
  const videos = getConVideo();

  return (
    <Layout>
      <section className="py-16 bg-white border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">
              Videos
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2 mb-4">
              Grabaciones de nuestras sesiones
            </h1>
            <p className="text-lg text-[#4a4a4a]">
              Revive nuestros cursos, seminarios y conferencias desde cualquier lugar.
            </p>
          </div>
        </div>
      </section>

      <SubseccionesNav />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((v) => (
                <CursoCard key={v.slug} producto={v} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[#4a4a4a]">Próximamente más videos.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}