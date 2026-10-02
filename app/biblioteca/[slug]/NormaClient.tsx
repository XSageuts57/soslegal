// app/biblioteca/[slug]/NormaClient.tsx

'use client';

import { useMemo, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Menu,
  X,
  Info,
  AlertCircle,
  FileText,
  Calendar,
  ArrowUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { SidebarIndice } from '@/components/biblioteca/SidebarIndice';
import { NavegacionArticulos } from '@/components/biblioteca/NavegacionArticulos';
import { BarraProgreso } from '@/components/biblioteca/BarraProgreso';
import { getNormaBySlug } from '@/lib/normas/catalogo';
import { aplanarArbol, extraerArticulos } from '@/lib/normas/utils';
import type { NodoAplanado, NodoContenido } from '@/lib/normas/tipos';

const estilosEncabezado: Record<string, string> = {
  preliminar: 'text-[#cfa36f] text-sm md:text-base uppercase tracking-wider font-bold',
  seccion: 'text-[#cfa36f] text-lg md:text-xl uppercase tracking-wider font-bold',
  titulo: 'text-[#1a1a1a] text-base md:text-lg font-semibold',
  capitulo: 'text-[#1a1a1a] text-sm md:text-base font-semibold',
  subcapitulo: 'text-[#4a4a4a] text-sm md:text-base font-medium',
};

const margenesEncabezado: Record<string, string> = {
  preliminar: 'mt-12 mb-6',
  seccion: 'mt-16 mb-8 pt-8 border-t border-[#d4c9bc]/40',
  titulo: 'mt-10 mb-5',
  capitulo: 'mt-8 mb-4',
  subcapitulo: 'mt-6 mb-3',
};

export default function NormaClient({ slug }: { slug: string }) {
  const norma = getNormaBySlug(slug);
  const [idActivo, setIdActivo] = useState('');
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const contenidoRef = useRef<HTMLDivElement>(null);

  const aplanado = useMemo(() => {
    if (!norma) return [];
    return aplanarArbol(norma.contenido);
  }, [norma]);

  const articulos = useMemo(() => {
    if (!norma) return [];
    return extraerArticulos(norma.contenido);
  }, [norma]);

  // Scroll suave + resaltado al hacer clic en el índice
  const navegarA = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const yOffset = -100;
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setIdActivo(id);
    setSidebarAbierto(false);
  };

  // Al montar, si hay un hash en la URL, navegar a él
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.replace('#', '');
      setTimeout(() => navegarA(id), 100);
    }
  }, []);

  if (!norma) {
    notFound();
  }

  const articuloActivo = articulos.find((a: NodoAplanado) => a.id === idActivo);
  const indexActivo = articuloActivo ? articulos.indexOf(articuloActivo) : -1;
  const anterior = indexActivo > 0 ? articulos[indexActivo - 1] : null;
  const siguiente =
    indexActivo >= 0 && indexActivo < articulos.length - 1
      ? articulos[indexActivo + 1]
      : null;

  return (
    <>
      <BarraProgreso />

      {/* ===== HERO DE LA NORMA ===== */}
      <section className="relative bg-[#0f0f0f] overflow-hidden">
        {/* Patrón de grid sutil */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-norma" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cfa36f" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-norma)" />
          </svg>
        </div>

        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-10 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-[100px]" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent" />

        <div className="relative container mx-auto px-4 py-16">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-[#aaaebc] mb-8 flex-wrap">
            <Link href="/" className="hover:text-[#cfa36f] transition-colors">
              Inicio
            </Link>
            <span className="text-[#4a4a4a]">/</span>
            <Link href="/biblioteca" className="hover:text-[#cfa36f] transition-colors">
              Biblioteca
            </Link>
            <span className="text-[#4a4a4a]">/</span>
            <span className="text-white">{norma.tituloCorto}</span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <Badge className="bg-[#cfa36f]/20 text-[#cfa36f] border-[#cfa36f]/30">
                {norma.tipo === 'codigo' ? 'Código' : norma.tipo}
              </Badge>
              <Badge
                variant="outline"
                className="border-emerald-500/40 text-emerald-400 bg-emerald-500/5"
              >
                ● {norma.estado === 'vigente' ? 'Vigente' : norma.estado}
              </Badge>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              {norma.tituloCorto}
            </h1>

            <p className="text-lg text-[#aaaebc] leading-relaxed mb-6 max-w-3xl">
              {norma.descripcion}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#aaaebc]">
              <div className="flex items-center gap-2">
                <FileText size={14} className="text-[#cfa36f]" />
                <span>{norma.normaOrigen}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-[#cfa36f]" />
                <span>Promulgado: {norma.fechaPromulgacion}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== AVISO MVP ===== */}
      <div className="bg-[#f5f2ed] border-b border-[#d4c9bc]/40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-start gap-3 max-w-4xl mx-auto">
            <Info className="text-[#cfa36f] flex-shrink-0 mt-0.5" size={16} />
            <p className="text-xs text-[#4a4a4a] leading-relaxed">
              <strong className="font-semibold">Versión MVP.</strong> Estamos migrando el
              contenido completo del TUO del Código Procesal Civil. Por ahora están
              disponibles el Título Preliminar y los primeros artículos de la Sección
              Primera. Los demás apartados se muestran con su estructura oficial y
              serán completados progresivamente.
            </p>
          </div>
        </div>
      </div>

      {/* ===== CONTENIDO PRINCIPAL ===== */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-12 lg:gap-16">
            {/* ===== SIDEBAR DESKTOP ===== */}
            <aside className="hidden lg:block">
              <div className="sticky top-32 max-h-[calc(100vh-9rem)]">
                <SidebarIndice
                  contenido={norma.contenido}
                  onNavegar={navegarA}
                  idActivo={idActivo}
                />
              </div>
            </aside>

            {/* ===== CONTENIDO ===== */}
            <div ref={contenidoRef} className="min-w-0">
              {/* Header del contenido - solo mobile */}
              <div className="lg:hidden flex items-center justify-between gap-3 mb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#aaaebc] font-semibold">
                    Contenido
                  </p>
                  <p className="text-sm text-[#1a1a1a] font-medium">
                    {articulos.length} artículos
                  </p>
                </div>
                <button
                  onClick={() => setSidebarAbierto(true)}
                  className="inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-4 py-2.5 rounded-lg transition-all text-sm font-medium shadow-md"
                >
                  <Menu size={16} />
                  Índice
                </button>
              </div>

              {norma.contenido.map((nodo) => (
                <RenderNodo
                  key={nodo.id}
                  nodo={nodo}
                  nivel={0}
                  idActivo={idActivo}
                />
              ))}

              {/* Navegación prev/next */}
              {(anterior || siguiente) && (
                <NavegacionArticulos
                  anterior={anterior}
                  siguiente={siguiente}
                  onNavegar={navegarA}
                />
              )}

              {/* Nota final */}
              <div className="mt-12 p-5 rounded-xl bg-[#f5f2ed] border border-[#d4c9bc]/30">
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-[#cfa36f] flex-shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a] mb-1">
                      Sobre esta versión
                    </p>
                    <p className="text-xs text-[#4a4a4a] leading-relaxed">
                      El contenido mostrado corresponde al Texto Único Ordenado del
                      Código Procesal Civil aprobado por R.M. N.º 010-93-JUS. Pueden
                      existir modificaciones posteriores. Para efectos legales,
                      verifique siempre el texto oficial publicado en el Diario Oficial
                      El Peruano.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SIDEBAR MOBILE (drawer) ===== */}
      {sidebarAbierto && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarAbierto(false)}
          />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#d4c9bc]/30">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#aaaebc] font-semibold">
                  Navegación
                </p>
                <p className="font-semibold text-[#1a1a1a]">Índice de la norma</p>
              </div>
              <button
                onClick={() => setSidebarAbierto(false)}
                className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors p-1"
                aria-label="Cerrar índice"
              >
                <X size={20} />
              </button>
            </div>
            <SidebarIndice
              contenido={norma.contenido}
              onNavegar={navegarA}
              idActivo={idActivo}
            />
          </div>
        </div>
      )}

      {/* ===== BARRA FLOTANTE MOBILE ===== */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-[#d4c9bc]/40 p-2 flex items-center justify-between gap-2">
          <button
            onClick={() => setSidebarAbierto(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[#1a1a1a] hover:bg-[#f5f2ed] transition-colors text-sm font-medium"
          >
            <Menu size={16} />
            Índice
          </button>

          <div className="flex items-center gap-1 text-xs text-[#4a4a4a] px-2">
            <span className="font-semibold text-[#cfa36f]">{articulos.length}</span>
            <span>art.</span>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[#1a1a1a] hover:bg-[#f5f2ed] transition-colors text-sm font-medium"
            aria-label="Volver arriba"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </>
  );
}

// ============================================
// Render recursivo de nodos
// ============================================

function RenderNodo({
  nodo,
  nivel,
  idActivo,
}: {
  nodo: NodoContenido;
  nivel: number;
  idActivo: string;
}) {
  const esActivo = nodo.id === idActivo;

  // Artículo
  if (nodo.tipo === 'articulo') {
    return (
      <article
        id={nodo.id}
        className={`
          group scroll-mt-32 mb-12 pb-12 border-b border-[#d4c9bc]/30 last:border-b-0
          transition-all duration-500 relative
          ${esActivo ? 'bg-gradient-to-r from-[#cfa36f]/[0.04] to-transparent -mx-6 px-6 rounded-2xl' : ''}
        `}
      >
        {/* Indicador lateral al activo */}
        {esActivo && (
          <span className="absolute left-0 top-6 bottom-6 w-[3px] bg-gradient-to-b from-[#cfa36f] to-[#b8925e] rounded-full" />
        )}

        <header className="mb-5">
          <div className="flex items-baseline gap-3 mb-3">
            {/* Número del artículo destacado */}
            <span
              className={`
                font-serif text-3xl md:text-4xl font-bold leading-none
                ${esActivo ? 'text-[#cfa36f]' : 'text-[#cfa36f]/70 group-hover:text-[#cfa36f]'}
                transition-colors
              `}
            >
              {nodo.etiqueta.replace('Artículo ', '')}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#aaaebc] font-semibold">
              Artículo
            </span>
          </div>

          {nodo.sumilla && (
            <p className="text-sm md:text-base text-[#cfa36f] font-medium italic border-l-2 border-[#cfa36f]/40 pl-4">
              {nodo.sumilla}
            </p>
          )}
        </header>

        {nodo.pendiente ? (
          <div className="border border-dashed border-[#d4c9bc] rounded-xl p-6 bg-[#f5f2ed]/40">
            <p className="text-[10px] text-[#aaaebc] uppercase tracking-wider mb-2 font-semibold">
              Contenido pendiente
            </p>
            <p className="text-sm text-[#4a4a4a]">
              El texto de este artículo será incorporado en la siguiente etapa de
              migración.
            </p>
          </div>
        ) : (
          <div className="prose prose-sm md:prose-base max-w-none">
            {nodo.contenido?.split('\n\n').map((parrafo, i) => (
              <p
                key={i}
                className="text-[#1a1a1a] leading-[1.75] mb-4 text-[15px] md:text-[16px]"
              >
                {parrafo}
              </p>
            ))}
          </div>
        )}
      </article>
    );
  }

  // Encabezados jerárquicos
  return (
    <section id={nodo.id} className="scroll-mt-32">
      <header className={`${margenesEncabezado[nodo.tipo] ?? 'mt-6 mb-4'}`}>
        <h2 className={`${estilosEncabezado[nodo.tipo] ?? ''}`}>
          {nodo.etiqueta}
        </h2>
        <p className="font-serif text-2xl md:text-3xl font-bold text-[#1a1a1a] mt-1">
          {nodo.titulo}
        </p>

        {nodo.pendiente && (
          <div className="mt-4 inline-flex items-center gap-2 bg-[#f5f2ed] border border-dashed border-[#d4c9bc] px-3 py-1.5 rounded-md">
            <AlertCircle className="text-[#aaaebc]" size={12} />
            <span className="text-xs text-[#4a4a4a]">
              Estructura oficial · Contenido pendiente de incorporación
            </span>
          </div>
        )}
      </header>

      {nodo.hijos.length > 0 && (
        <div>
          {nodo.hijos.map((hijo) => (
            <RenderNodo
              key={hijo.id}
              nodo={hijo}
              nivel={nivel + 1}
              idActivo={idActivo}
            />
          ))}
        </div>
      )}
    </section>
  );
}