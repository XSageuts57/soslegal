// components/biblioteca/NavegacionArticulos.tsx

'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { NodoAplanado } from '@/lib/normas/tipos';

interface Props {
  anterior: NodoAplanado | null;
  siguiente: NodoAplanado | null;
  onNavegar: (id: string) => void;
}

export function NavegacionArticulos({ anterior, siguiente, onNavegar }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 pt-8 border-t border-[#d4c9bc]/30">
      {/* Anterior */}
      {anterior ? (
        <button
          onClick={() => onNavegar(anterior.id)}
          className="group text-left p-4 rounded-xl border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all hover:shadow-md bg-white"
        >
          <div className="flex items-center gap-2 text-xs text-[#aaaebc] uppercase tracking-wider mb-1">
            <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Anterior
          </div>
          <p className="text-sm font-semibold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
            {anterior.etiqueta}
          </p>
          <p className="text-xs text-[#4a4a4a] truncate mt-0.5">
            {anterior.sumilla || anterior.titulo}
          </p>
        </button>
      ) : (
        <div />
      )}

      {/* Siguiente */}
      {siguiente ? (
        <button
          onClick={() => onNavegar(siguiente.id)}
          className="group text-right p-4 rounded-xl border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all hover:shadow-md bg-white"
        >
          <div className="flex items-center justify-end gap-2 text-xs text-[#aaaebc] uppercase tracking-wider mb-1">
            Siguiente
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-sm font-semibold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
            {siguiente.etiqueta}
          </p>
          <p className="text-xs text-[#4a4a4a] truncate mt-0.5">
            {siguiente.sumilla || siguiente.titulo}
          </p>
        </button>
      ) : (
        <div />
      )}
    </div>
  );
}