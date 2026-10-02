// components/biblioteca/BuscadorArticulos.tsx

'use client';

import { useState, useMemo } from 'react';
import { Search, X, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import type { NodoAplanado } from '@/lib/normas/tipos';
import { buscarEnArbol } from '@/lib/normas/utils';
import type { NodoContenido } from '@/lib/normas/tipos';

interface Props {
  contenido: NodoContenido[];
  onResultadoClick: (id: string) => void;
}

export function BuscadorArticulos({ contenido, onResultadoClick }: Props) {
  const [termino, setTermino] = useState('');
  const [abierto, setAbierto] = useState(false);

  const resultados: NodoAplanado[] = useMemo(() => {
    if (termino.trim().length < 2) return [];
    return buscarEnArbol(contenido, termino).slice(0, 20);
  }, [contenido, termino]);

  const handleClick = (id: string) => {
    onResultadoClick(id);
    setTermino('');
    setAbierto(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a4a4a]" size={16} />
        <Input
          type="text"
          placeholder="Buscar artículo o palabra clave..."
          value={termino}
          onChange={(e) => {
            setTermino(e.target.value);
            setAbierto(e.target.value.trim().length >= 2);
          }}
          onFocus={() => setAbierto(termino.trim().length >= 2)}
          className="w-full pl-9 pr-8 bg-white border-[#d4c9bc]/50 focus:border-[#cfa36f] focus:ring-[#cfa36f]/30 text-sm"
        />
        {termino && (
          <button
            onClick={() => { setTermino(''); setAbierto(false); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[#aaaebc] hover:text-[#cfa36f] transition-colors"
            aria-label="Limpiar búsqueda"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {abierto && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#d4c9bc]/40 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          {resultados.length > 0 ? (
            <ul className="py-2">
              {resultados.map((r) => (
                <li key={r.id}>
                  <button
                    onClick={() => handleClick(r.id)}
                    className="w-full text-left px-4 py-3 hover:bg-[#f5f2ed] transition-colors flex items-start gap-3"
                  >
                    <FileText className="text-[#cfa36f] flex-shrink-0 mt-0.5" size={14} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-[#cfa36f]">
                          {r.etiqueta}
                        </span>
                        {r.ruta.length > 1 && (
                          <span className="text-[10px] text-[#aaaebc] truncate">
                            {r.ruta.slice(0, -1).join(' · ')}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#1a1a1a] font-medium line-clamp-1">
                        {r.sumilla || r.titulo}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-6 text-center text-sm text-[#4a4a4a]">
              No se encontraron coincidencias
            </div>
          )}
        </div>
      )}
    </div>
  );
}