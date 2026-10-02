'use client';

// components/cursos/PromocionCard.tsx

import { useState } from 'react';
import {
  Clock,
  GraduationCap,
  Users,
  MapPin,
  ArrowRight,
  Award,
  Sparkles,
  Calendar,
  Maximize2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Lightbox } from './Lightbox';
import type { ProductoFormativo, TipoProducto, Modalidad } from '@/lib/cursos/tipos';

const iconoPorTipo: Record<
  TipoProducto,
  React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>
> = {
  diplomado: GraduationCap,
  curso: GraduationCap,
  seminario: Users,
  taller: GraduationCap,
  conferencia: Users,
  material: GraduationCap,
  video: GraduationCap,
};

const etiquetaPorTipo: Record<TipoProducto, string> = {
  diplomado: 'Diplomado',
  curso: 'Curso Virtual',
  seminario: 'Seminario',
  taller: 'Taller',
  conferencia: 'Conferencia',
  material: 'Material',
  video: 'Video',
};

const etiquetaModalidad: Record<Modalidad, string> = {
  online: 'Online',
  presencial: 'Presencial',
  mixto: 'Mixto',
  virtual: 'Virtual',
};

export function PromocionCard({ producto }: { producto: ProductoFormativo }) {
  const [lightboxAbierto, setLightboxAbierto] = useState(false);
  const Icono = iconoPorTipo[producto.tipo];
  const tieneImagen = !!producto.imagen;

  const abrirLightbox = () => {
    if (tieneImagen) setLightboxAbierto(true);
  };

  return (
    <>
      <article className="group relative bg-white rounded-3xl overflow-hidden border border-[#d4c9bc]/40 hover:border-[#cfa36f]/50 transition-all duration-500 shadow-md hover:shadow-2xl hover:shadow-[#cfa36f]/15 hover:-translate-y-1">
        {/* ===== IMAGEN GRANDE ===== */}
        <button
          type="button"
          onClick={abrirLightbox}
          className="relative w-full aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/40 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#cfa36f] focus:ring-offset-2"
          aria-label={`Ampliar imagen: ${producto.titulo}`}
        >
          {tieneImagen && (
            <img
              src={producto.imagen}
              alt={producto.titulo}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[900ms] ease-out"
              loading="lazy"
            />
          )}

          {/* Overlay degradado permanente */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/40 to-transparent opacity-90" />
          {/* Overlay hover dorado sutil */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#cfa36f]/0 via-[#cfa36f]/0 to-[#cfa36f]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Icono de maximizar (aparece al hover) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 z-10">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
              <Maximize2 size={24} className="text-white" />
            </div>
          </div>

          {/* Badge superior izquierda */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            <Badge className="bg-[#cfa36f] text-white border-0 text-[10px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1.5 px-3 py-1.5">
              <Icono size={12} />
              {etiquetaPorTipo[producto.tipo]}
            </Badge>
            {producto.edicion && (
              <Badge className="bg-white/95 backdrop-blur-md text-[#1a1a1a] border-0 text-[10px] font-semibold shadow-lg flex items-center gap-1 px-3 py-1.5">
                <Calendar size={11} />
                {producto.edicion}
              </Badge>
            )}
          </div>

          {/* Badge superior derecha */}
          {producto.destacado && (
            <div className="absolute top-4 right-4 z-10">
              <div className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-[#cfa36f] px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">
                <Sparkles size={11} />
                Destacado
              </div>
            </div>
          )}

          {/* Badge "Realizado" inferior izquierda */}
          <div className="absolute bottom-4 left-4 z-10">
            <div className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-[#1a1a1a] px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">
              <Award size={11} className="text-[#cfa36f]" />
              Programa realizado
            </div>
          </div>

          {/* Modalidad inferior derecha */}
          {producto.modalidad && (
            <div className="absolute bottom-4 right-4 z-10">
              <div className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] font-medium">
                <MapPin size={10} />
                {etiquetaModalidad[producto.modalidad]}
              </div>
            </div>
          )}
        </button>

        {/* ===== CONTENIDO ===== */}
        <div className="p-6 md:p-7">
          {producto.subtitulo && (
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#cfa36f] font-bold mb-2">
              {producto.subtitulo}
            </p>
          )}

          <h3 className="font-serif text-xl md:text-2xl font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors mb-3 leading-tight">
            {producto.titulo}
          </h3>

          <p className="text-sm text-[#4a4a4a] leading-relaxed mb-5 line-clamp-3">
            {producto.descripcion}
          </p>

          {producto.tags && producto.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {producto.tags.slice(0, 3).map((tag) => (
                <Badge
                  key={tag}
                  className="bg-[#f5f2ed] text-[#4a4a4a] border border-[#d4c9bc]/40 text-[10px] font-medium"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[#f5f2ed]">
            {producto.duracion && (
              <div className="flex items-center gap-1.5">
                <Clock size={13} className="text-[#cfa36f]" />
                <span className="text-xs text-[#4a4a4a]">{producto.duracion}</span>
              </div>
            )}

            <button
              type="button"
              onClick={abrirLightbox}
              className="inline-flex items-center gap-1.5 text-[#cfa36f] hover:text-[#b8925e] font-semibold text-sm transition-all group/btn"
            >
              Ver imagen
              <Maximize2
                size={14}
                className="group-hover/btn:scale-110 transition-transform"
              />
            </button>
          </div>
        </div>
      </article>

      {/* ===== LIGHTBOX ===== */}
      {lightboxAbierto && producto.imagen && (
        <Lightbox
          imagen={producto.imagen}
          titulo={producto.titulo}
          onClose={() => setLightboxAbierto(false)}
        />
      )}
    </>
  );
}