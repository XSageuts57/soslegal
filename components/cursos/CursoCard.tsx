'use client';

// components/cursos/CursoCard.tsx

import {
  Clock,
  GraduationCap,
  Wrench,
  Users,
  ArrowRight,
  PlayCircle,
  MapPin,
  Sparkles,
  Award,
  Mic,
  FileText,
  Video as VideoIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { VideoPreview } from './VideoPreview';
import type { ProductoFormativo, TipoProducto, Modalidad } from '@/lib/cursos/tipos';

// ============================================
// MAPAS DE ICONOS Y ETIQUETAS
// ============================================

const iconoPorTipo: Record<
  TipoProducto,
  React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>
> = {
  diplomado: GraduationCap,
  curso: GraduationCap,
  seminario: Users,
  taller: Wrench,
  conferencia: Mic,
  material: FileText,
  video: VideoIcon,
};

const etiquetaPorTipo: Record<TipoProducto, string> = {
  diplomado: 'Diplomado',
  curso: 'Curso',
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

// ============================================
// COMPONENTE
// ============================================

export function CursoCard({ producto }: { producto: ProductoFormativo }) {
  const Icono = iconoPorTipo[producto.tipo];
  const tieneVideo = !!producto.youtubeId;
  const tieneImagen = !!producto.imagen;
  const esPromocion = producto.categoria === 'promocion';

  return (
    <article
      className={`
        group relative bg-white rounded-2xl border transition-all duration-500 overflow-hidden flex flex-col
        ${
          esPromocion
            ? 'border-[#cfa36f]/40 hover:border-[#cfa36f]/70 shadow-md hover:shadow-2xl hover:shadow-[#cfa36f]/20'
            : 'border-[#d4c9bc]/40 hover:border-[#cfa36f]/50 shadow-sm hover:shadow-2xl hover:shadow-[#cfa36f]/10'
        }
        hover:-translate-y-1
      `}
    >
      {/* Barra superior con gradiente animado */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#cfa36f] via-[#b8925e] to-[#cfa36f] bg-[length:200%_100%] group-hover:bg-[position:100%_0] transition-all duration-700 z-10" />

      {/* ===== PREVIEW: video > imagen > placeholder ===== */}
      <div className="relative">
        {tieneVideo ? (
          <VideoPreview youtubeId={producto.youtubeId!} titulo={producto.titulo} />
        ) : tieneImagen ? (
          <div className="relative aspect-video overflow-hidden bg-[#0f0f0f]">
            <img
              src={producto.imagen}
              alt={producto.titulo}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            {/* Overlay degradado */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/80 via-[#0f0f0f]/20 to-transparent" />

            {/* Indicador de "Promoción realizada" (solo para promociones) */}
            {esPromocion && (
              <div className="absolute bottom-3 left-3 z-20">
                <div className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#cfa36f] px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                  <Award size={11} />
                  Realizado
                </div>
              </div>
            )}
          </div>
        ) : (
          // Placeholder elegante cuando no hay imagen ni video
          <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/40">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icono size={36} className="text-[#cfa36f]" strokeWidth={1.6} />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/20 via-transparent to-transparent" />
          </div>
        )}

        {/* ===== Badges superiores izquierda ===== */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2 z-20">
          <Badge className="bg-white/95 backdrop-blur-sm text-[#cfa36f] border-0 text-[10px] font-bold uppercase tracking-wider shadow-sm">
            {etiquetaPorTipo[producto.tipo]}
          </Badge>
          {producto.destacado && (
            <Badge className="bg-[#cfa36f] text-white border-0 text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
              <Sparkles size={10} />
              Destacado
            </Badge>
          )}
        </div>

        {/* ===== Badges superiores derecha ===== */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5 z-20">
          {producto.modalidad && (
            <Badge className="bg-black/70 backdrop-blur-sm text-white border-0 text-[10px] font-medium flex items-center gap-1">
              <MapPin size={10} />
              {etiquetaModalidad[producto.modalidad]}
            </Badge>
          )}
          {producto.edicion && (
            <Badge className="bg-white/90 backdrop-blur-sm text-[#4a4a4a] border-0 text-[10px] font-semibold">
              {producto.edicion}
            </Badge>
          )}
        </div>
      </div>

      {/* ===== CONTENIDO ===== */}
      <div className="p-6 flex flex-col flex-1">
        {/* Subtítulo (si existe) */}
        {producto.subtitulo && (
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#cfa36f] font-bold mb-2">
            {producto.subtitulo}
          </p>
        )}

        <h3 className="font-serif text-xl md:text-2xl font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors mb-3 leading-tight">
          {producto.titulo}
        </h3>

        <p className="text-sm text-[#4a4a4a] leading-relaxed mb-5 line-clamp-3 flex-1">
          {producto.descripcion}
        </p>

        {/* Tags */}
        {producto.tags && producto.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {producto.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                className="bg-[#f5f2ed] text-[#4a4a4a] border border-[#d4c9bc]/40 text-[10px] font-medium hover:bg-[#cfa36f]/10 hover:text-[#cfa36f] hover:border-[#cfa36f]/30 transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* ===== FOOTER ===== */}
        <div className="flex items-center justify-between pt-4 border-t border-[#f5f2ed] mt-auto">
          <div className="flex items-center gap-4">
            {producto.duracion && (
              <div className="flex items-center gap-1.5">
                <Clock size={13} className="text-[#cfa36f]" />
                <span className="text-xs text-[#4a4a4a]">{producto.duracion}</span>
              </div>
            )}
          </div>

          {tieneVideo ? (
            <span className="inline-flex items-center gap-1.5 text-[#cfa36f] group-hover:text-[#b8925e] font-semibold text-sm transition-all">
              <PlayCircle size={15} />
              Ver video
            </span>
          ) : esPromocion ? (
            <span className="inline-flex items-center gap-1.5 text-[#cfa36f] group-hover:text-[#b8925e] font-semibold text-sm transition-all">
              Conocer más
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#aaaebc] text-sm font-medium">
              Información
              <ArrowRight size={14} />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}