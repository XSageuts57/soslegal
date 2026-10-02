// app/cursos/page.tsx

import { Layout } from '@/components/layout/Layout';
import { Award, Users } from 'lucide-react';
import { CursoCard } from '@/components/cursos/CursoCard';
import { PromocionCard } from '@/components/cursos/PromocionCard';
import { SubseccionesNav } from '@/components/cursos/SubseccionesNav';
import Link from 'next/link';
import {
  productosFormativos,
  getPromocionados,
  getProductosPorTipo,
} from '@/lib/cursos/catalogo';

export const metadata = {
  title: 'Cursos y Formación | SOSLEGAL',
  description:
    'Diplomados, seminarios, cursos virtuales y talleres sobre derecho público, técnica legislativa y gestión pública.',
};

export default function CursosPage() {
  const promocionados = getPromocionados();
  const talleres = getProductosPorTipo('taller');
  const conVideo = productosFormativos.filter((p) => p.youtubeId);

  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className="relative py-24 bg-[#0f0f0f] overflow-hidden">
        {/* Grid SVG */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid-cursos"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#cfa36f"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-cursos)" />
          </svg>
        </div>

        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-[#cfa36f] rounded-full blur-[120px]" />
          <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-[#aaaebc] rounded-full blur-[100px]" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent" />

        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-3 bg-white/[0.04] backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/10">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cfa36f] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#cfa36f]" />
                </div>
                <span className="text-xs font-medium text-white tracking-wide uppercase">
                  Formación profesional
                </span>
              </div>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-6 tracking-tight">
              Cursos y <span className="text-[#cfa36f]">Formación</span>
            </h1>

            <p className="text-lg md:text-xl text-[#aaaebc] leading-relaxed max-w-3xl mx-auto mb-12">
              Diplomados, seminarios, cursos virtuales y talleres especializados en
              derecho público, técnica legislativa y gestión pública.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-px bg-white/[0.06] backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 max-w-2xl mx-auto">
              <div className="bg-[#0f0f0f]/60 p-6 text-center">
                <p className="font-serif text-4xl font-bold text-[#cfa36f] mb-1">
                  {productosFormativos.length}
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#aaaebc] font-medium">
                  Programas
                </p>
              </div>
              <div className="bg-[#0f0f0f]/60 p-6 text-center">
                <p className="font-serif text-4xl font-bold text-[#cfa36f] mb-1">
                  {conVideo.length}
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#aaaebc] font-medium">
                  Con video
                </p>
              </div>
              <div className="bg-[#0f0f0f]/60 p-6 text-center">
                <p className="font-serif text-4xl font-bold text-[#cfa36f] mb-1">100%</p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#aaaebc] font-medium">
                  Certificado
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NAVEGACIÓN ENTRE SUBSECCIONES ===== */}
      <SubseccionesNav />

      {/* ===== PROMOCIONES (programas realizados — cards grandes) ===== */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          {/* Header de sección */}
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 bg-[#cfa36f]/10 px-4 py-2 rounded-full mb-4">
              <Award className="text-[#cfa36f]" size={14} />
              <span className="text-xs font-semibold text-[#cfa36f] uppercase tracking-wider">
                Programas realizados
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] mb-4 leading-tight">
              Nuestros <span className="text-[#cfa36f]">diplomados y seminarios</span>
            </h2>

            <p className="text-lg text-[#4a4a4a] leading-relaxed">
              Programas de formación especializada que hemos dictado en años anteriores,
              orientados al fortalecimiento técnico en derecho público, gestión
              parlamentaria y ciencias políticas.
            </p>
          </div>

          {/* Grid de promociones — 2 columnas en desktop para que se vean grandes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {promocionados.map((producto) => (
              <PromocionCard key={producto.slug} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== TALLERES DICTADOS ===== */}
      <section className="py-24 bg-[#f5f2ed] border-t border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 border border-[#d4c9bc]/40">
              <span className="w-2 h-2 rounded-full bg-[#cfa36f]" />
              <span className="text-xs font-semibold text-[#cfa36f] uppercase tracking-wider">
                Talleres dictados
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] mb-4 leading-tight">
              Aprendizaje <span className="text-[#cfa36f]">aplicado</span>
            </h2>

            <p className="text-lg text-[#4a4a4a] leading-relaxed">
              Sesiones prácticas que hemos dictado para fortalecer competencias
              profesionales en el sector público y privado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {talleres.map((taller) => (
              <CursoCard key={taller.slug} producto={taller} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-24 bg-[#0f0f0f] relative overflow-hidden">
        {/* Grid sutil */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid-cta-cursos"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#cfa36f"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-cta-cursos)" />
          </svg>
        </div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#cfa36f] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#aaaebc] rounded-full blur-[100px]" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent" />

        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            {/* Icono circular */}
            <div className="w-20 h-20 bg-[#cfa36f]/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-8 border border-[#cfa36f]/20">
              <Award className="text-[#cfa36f]" size={36} />
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              ¿Quieres que llevemos un curso
              <br />
              <span className="text-[#cfa36f]">a tu institución?</span>
            </h2>

            <p className="text-lg md:text-xl text-[#aaaebc] mb-10 leading-relaxed">
              Diseñamos programas a medida para entidades públicas, empresas y
              organizaciones. Contáctanos y armamos una propuesta a tu necesidad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="group inline-flex items-center justify-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-8 py-4 rounded-md transition-all hover:scale-105 font-medium shadow-lg hover:shadow-[#cfa36f]/30"
              >
                <Users size={18} />
                Contactar al equipo
              </a>
<Link
  href="/publicaciones"
  className="group inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-md transition-all hover:scale-105 border border-white/20 font-medium"
>
  Ver publicaciones
</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}