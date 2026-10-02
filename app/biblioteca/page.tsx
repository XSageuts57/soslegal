// app/biblioteca/page.tsx

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { ArrowRight, BookOpen, Library, Search, Compass } from 'lucide-react';
import { NormaCard } from '@/components/biblioteca/NormaCard';
import { getNormasDisponibles } from '@/lib/normas/catalogo';

export const metadata = {
  title: 'Biblioteca de Normas Legales | SOSLEGAL',
  description:
    'Consulta códigos, leyes y normas legales peruanas en un entorno de lectura diseñado para el trabajo jurídico.',
};

export default function BibliotecaPage() {
  const normas = getNormasDisponibles();

  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className="relative py-28 bg-[#0f0f0f] overflow-hidden">
        {/* Patrón decorativo de fondo */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-biblioteca" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cfa36f" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-biblioteca)" />
          </svg>
        </div>

        {/* Blurs decorativos */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#cfa36f] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#aaaebc] rounded-full blur-[100px]" />
        </div>

        {/* Línea superior */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent" />

        <div className="relative container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Breadcrumb elegante */}
            <nav className="flex items-center gap-2 text-xs text-[#aaaebc] mb-12 justify-center">
              <Link href="/" className="hover:text-[#cfa36f] transition-colors">
                Inicio
              </Link>
              <span className="text-[#4a4a4a]">/</span>
              <span className="text-white">Biblioteca</span>
            </nav>

            {/* Badge superior */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-3 bg-white/[0.04] backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/10">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cfa36f] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#cfa36f]" />
                </div>
                <span className="text-xs font-medium text-white tracking-wide uppercase">
                  Biblioteca jurídica digital
                </span>
              </div>
            </div>

            {/* Título principal */}
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold text-white text-center leading-[0.95] mb-8 tracking-tight">
              Normas{' '}
              <span className="relative inline-block">
                <span className="text-[#cfa36f]">Legales</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="8"
                  viewBox="0 0 200 8"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,4 Q50,0 100,4 T200,4"
                    fill="none"
                    stroke="#cfa36f"
                    strokeWidth="2"
                    opacity="0.5"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#aaaebc] text-center leading-relaxed max-w-2xl mx-auto mb-14">
              Consulta códigos, leyes y normas peruanas en un entorno diseñado para el
              trabajo jurídico: índice navegable, búsqueda precisa y lectura ordenada.
            </p>

            {/* Stats tipo dashboard */}
            <div className="grid grid-cols-3 gap-px bg-white/[0.06] backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 max-w-2xl mx-auto">
              <div className="bg-[#0f0f0f]/60 p-6 text-center">
                <p className="font-serif text-4xl md:text-5xl font-bold text-[#cfa36f] mb-1">
                  {normas.length}
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#aaaebc] font-medium">
                  {normas.length === 1 ? 'Norma' : 'Normas'}
                </p>
              </div>
              <div className="bg-[#0f0f0f]/60 p-6 text-center">
                <p className="font-serif text-4xl md:text-5xl font-bold text-[#cfa36f] mb-1">
                  {normas.reduce((acc, n) => acc + n.totalArticulos, 0).toLocaleString('es-PE')}
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#aaaebc] font-medium">
                  Artículos
                </p>
              </div>
              <div className="bg-[#0f0f0f]/60 p-6 text-center">
                <p className="font-serif text-4xl md:text-5xl font-bold text-[#cfa36f] mb-1">
                  2024
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#aaaebc] font-medium">
                  Actualizado
                </p>
              </div>
            </div>

            {/* CTA scroll */}
            <div className="flex justify-center mt-16">
              <div className="inline-flex flex-col items-center gap-2 text-[#aaaebc] animate-bounce">
                <span className="text-[10px] uppercase tracking-widest">Explorar</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUÉ ENCONTRARÁS ===== */}
      <section className="py-16 bg-white border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icono: BookOpen,
                titulo: 'Lectura ordenada',
                descripcion:
                  'Estructura jerárquica fiel al documento original: secciones, títulos y artículos.',
              },
              {
                icono: Search,
                titulo: 'Búsqueda interna',
                descripcion:
                  'Encuentra rápidamente un artículo por número, sumilla o palabra clave.',
              },
              {
                icono: Compass,
                titulo: 'Navegación ágil',
                descripcion:
                  'Índice lateral colapsable y saltos directos a cada artículo mediante anclas.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl bg-[#f5f2ed] border border-[#d4c9bc]/30 hover:border-[#cfa36f]/30 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icono className="text-[#cfa36f]" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-[#1a1a1a] text-sm mb-1">{item.titulo}</p>
                  <p className="text-xs text-[#4a4a4a] leading-relaxed">{item.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATÁLOGO ===== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">
              Catálogo
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Normas disponibles
            </h2>
            <div className="divider-line mx-auto" />
            <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
              Consulta el contenido estructurado de cada norma con índice navegable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {normas.map((norma) => (
              <NormaCard key={norma.slug} norma={norma} />
            ))}

            <div className="rounded-2xl border border-dashed border-[#d4c9bc] p-8 flex flex-col items-center justify-center text-center min-h-[280px] hover:border-[#cfa36f]/40 transition-colors">
              <div className="w-12 h-12 bg-[#f5f2ed] rounded-full flex items-center justify-center mb-4">
                <Library className="text-[#aaaebc]" size={22} />
              </div>
              <p className="text-sm font-medium text-[#4a4a4a] mb-1">Más normas en camino</p>
              <p className="text-xs text-[#aaaebc] max-w-xs">
                Estamos incorporando progresivamente otros códigos, leyes y reglamentos a
                la biblioteca.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-[#f5f2ed]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-4">
            ¿Buscas una norma específica?
          </h2>
          <p className="text-lg text-[#4a4a4a] mb-8 max-w-2xl mx-auto">
            Escríbenos y te ayudamos a encontrarla o incorporarla a la biblioteca.
          </p>
          <Link
            href="/contacto"
            className="group inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-8 py-3.5 rounded-md transition-all hover:scale-105 font-medium"
          >
            Contactar al equipo
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}