// components/biblioteca/SidebarIndice.tsx

'use client';

import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  FileText,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import type { NodoContenido } from '@/lib/normas/tipos';
import { BuscadorArticulos } from './BuscadorArticulos';

interface Props {
  contenido: NodoContenido[];
  onNavegar: (id: string) => void;
  idActivo: string;
}

const estilosPorNivel: Record<string, string> = {
  preliminar: 'text-[#cfa36f] font-bold text-[11px] uppercase tracking-[0.12em]',
  seccion: 'text-[#cfa36f] font-bold text-[11px] uppercase tracking-[0.12em]',
  titulo: 'text-[#1a1a1a] font-semibold text-[13px]',
  capitulo: 'text-[#4a4a4a] font-medium text-[13px]',
  subcapitulo: 'text-[#4a4a4a] text-[13px]',
  articulo: 'text-[#4a4a4a] text-[13px]',
};

function NodoItem({
  nodo,
  nivel,
  onNavegar,
  idActivo,
}: {
  nodo: NodoContenido;
  nivel: number;
  onNavegar: (id: string) => void;
  idActivo: string;
}) {
  const [abierto, setAbierto] = useState(nivel < 1);
  const tieneHijos = nodo.hijos.length > 0;
  const esActivo = nodo.id === idActivo;
  const esEncabezado = nodo.tipo !== 'articulo';

  const handleClick = () => {
    if (nodo.tipo === 'articulo') {
      onNavegar(nodo.id);
    } else if (tieneHijos) {
      setAbierto(!abierto);
    }
  };

  return (
    <li className="relative">
      {/* Línea vertical guía */}
      {nivel > 0 && (
        <span
          className="absolute top-0 bottom-0 w-px bg-[#d4c9bc]/40"
          style={{ left: `${8 + (nivel - 1) * 12 + 6}px` }}
        />
      )}

      <button
        onClick={handleClick}
        className={`
          relative w-full text-left flex items-start gap-2 py-1.5 pr-2 rounded-md transition-all duration-200
          ${esActivo ? 'bg-[#cfa36f]/12 text-[#cfa36f] font-semibold' : 'hover:bg-[#f5f2ed]'}
          ${estilosPorNivel[nodo.tipo] ?? ''}
        `}
        style={{ paddingLeft: `${8 + nivel * 12}px` }}
      >
        {/* Indicador activo */}
        {esActivo && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#cfa36f] rounded-r-full" />
        )}

        {tieneHijos && esEncabezado ? (
          abierto ? (
            <ChevronDown size={13} className="flex-shrink-0 mt-0.5 text-[#aaaebc]" />
          ) : (
            <ChevronRight size={13} className="flex-shrink-0 mt-0.5 text-[#aaaebc]" />
          )
        ) : nodo.tipo === 'articulo' ? (
          <FileText size={11} className="flex-shrink-0 mt-1 text-[#cfa36f]" />
        ) : (
          <span className="w-3.5 flex-shrink-0" />
        )}

        <span className="flex-1 min-w-0">
          {nodo.tipo === 'articulo' ? (
            <>
              <span className="font-medium">{nodo.etiqueta}</span>
              {nodo.sumilla && (
                <span className="block text-[11px] text-[#aaaebc] truncate mt-0.5 font-normal">
                  {nodo.sumilla}
                </span>
              )}
            </>
          ) : (
            <>
              <span className="block">{nodo.etiqueta}</span>
              <span className="block text-[11px] text-[#4a4a4a] font-normal truncate mt-0.5">
                {nodo.titulo}
              </span>
            </>
          )}
          {nodo.pendiente && (
            <span className="inline-flex items-center gap-1 text-[9px] text-[#aaaebc] mt-1 uppercase tracking-wider">
              <AlertCircle size={9} />
              Pendiente
            </span>
          )}
        </span>
      </button>

      {tieneHijos && abierto && (
        <ul className="mt-0.5">
          {nodo.hijos.map((hijo) => (
            <NodoItem
              key={hijo.id}
              nodo={hijo}
              nivel={nivel + 1}
              onNavegar={onNavegar}
              idActivo={idActivo}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export function SidebarIndice({ contenido, onNavegar, idActivo }: Props) {
  return (
    <nav className="space-y-4">
      <BuscadorArticulos contenido={contenido} onResultadoClick={onNavegar} />

      <div className="bg-white rounded-2xl border border-[#d4c9bc]/40 shadow-sm overflow-hidden">
        {/* Header del índice */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#d4c9bc]/30 bg-gradient-to-r from-[#f5f2ed] to-white">
          <BookOpen size={14} className="text-[#cfa36f]" />
          <p className="text-[10px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em]">
            Índice
          </p>
        </div>

        {/* Lista */}
        <div className="p-3">
          <ul className="space-y-0.5 max-h-[60vh] overflow-y-auto pr-1">
            {contenido.map((nodo) => (
              <NodoItem
                key={nodo.id}
                nodo={nodo}
                nivel={0}
                onNavegar={onNavegar}
                idActivo={idActivo}
              />
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}