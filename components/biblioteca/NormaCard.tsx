// components/biblioteca/NormaCard.tsx

import Link from 'next/link';
import {
  ArrowRight,
  FileText,
  BookOpen,
  Scale,
  Landmark,
  Scroll,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Norma, TipoNorma } from '@/lib/normas/tipos';

const iconoPorTipo: Record<
  TipoNorma,
  React.ComponentType<{ className?: string; size?: number; strokeWidth?: number }>
> = {
  codigo: BookOpen,
  ley: FileText,
  'decreto-legislativo': Scroll,
  'decreto-supremo': FileText,
  reglamento: FileText,
  constitucion: Landmark,
};

const etiquetaPorTipo: Record<TipoNorma, string> = {
  codigo: 'Código',
  ley: 'Ley',
  'decreto-legislativo': 'Decreto Legislativo',
  'decreto-supremo': 'Decreto Supremo',
  reglamento: 'Reglamento',
  constitucion: 'Constitución',
};

export function NormaCard({ norma }: { norma: Norma }) {
  const Icono = iconoPorTipo[norma.tipo] ?? Scale;

  return (
    <Link
      href={`/biblioteca/${norma.slug}`}
      className="group relative block bg-white rounded-2xl border border-[#d4c9bc]/40 hover:border-[#cfa36f]/50 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#cfa36f]/10 hover:-translate-y-1"
    >
      {/* Barra superior con gradiente animado */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#cfa36f] via-[#b8925e] to-[#cfa36f] bg-[length:200%_100%] group-hover:bg-[position:100%_0] transition-all duration-700" />

      <div className="p-7 md:p-9">
        {/* Header con icono y estado */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/40 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-[-4deg] transition-transform duration-500">
              <Icono className="text-[#cfa36f]" size={30} strokeWidth={1.8} />
            </div>
            {/* Punto indicador de estado */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
          </div>

          <div className="flex flex-col items-end gap-2">
            <Badge className="bg-[#cfa36f]/10 text-[#cfa36f] border border-[#cfa36f]/30 text-[10px] font-semibold uppercase tracking-wider">
              {etiquetaPorTipo[norma.tipo]}
            </Badge>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-medium uppercase tracking-wider">
              <CheckCircle2 size={11} />
              Vigente
            </div>
          </div>
        </div>

        {/* Título */}
        <h3 className="font-serif text-2xl md:text-[28px] font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors mb-2 leading-tight">
          {norma.tituloCorto}
        </h3>

        {/* Norma origen */}
        <p className="text-xs text-[#aaaebc] mb-4 font-medium">
          {norma.normaOrigen}
        </p>

        {/* Descripción */}
        <p className="text-[#4a4a4a] leading-relaxed text-sm mb-6 line-clamp-3">
          {norma.descripcion}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {norma.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              className="bg-[#f5f2ed] text-[#4a4a4a] border border-[#d4c9bc]/40 text-[10px] font-medium hover:bg-[#cfa36f]/10 hover:text-[#cfa36f] hover:border-[#cfa36f]/30 transition-colors"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Footer con métricas */}
        <div className="flex items-center justify-between pt-5 border-t border-[#f5f2ed]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <FileText size={13} className="text-[#cfa36f]" />
              <span className="text-xs text-[#4a4a4a]">
                <span className="font-semibold text-[#1a1a1a]">{norma.totalArticulos}</span> art.
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={13} className="text-[#cfa36f]" />
              <span className="text-xs text-[#4a4a4a]">Actualizado</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[#cfa36f] group-hover:text-[#b8925e] font-semibold text-sm transition-all">
            Consultar
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}