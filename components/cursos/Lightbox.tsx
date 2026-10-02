'use client';

// components/cursos/Lightbox.tsx

import { useEffect } from 'react';
import { X, Download } from 'lucide-react';

interface Props {
  imagen: string;
  titulo: string;
  onClose: () => void;
}

export function Lightbox({ imagen, titulo, onClose }: Props) {
  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);

    // Bloquear scroll del body
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Vista ampliada: ${titulo}`}
    >
      {/* Botón cerrar */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
        aria-label="Cerrar"
      >
        <X size={24} />
      </button>

      {/* Contenedor de la imagen */}
      <div
        className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full flex-1 flex items-center justify-center">
          <img
            src={imagen}
            alt={titulo}
            className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300"
          />
        </div>

        {/* Pie con el título */}
        <div className="mt-6 text-center max-w-3xl px-4">
          <p className="font-serif text-xl md:text-2xl font-bold text-white leading-tight">
            {titulo}
          </p>
          <p className="text-xs text-[#aaaebc] mt-2 uppercase tracking-wider">
            Presiona ESC o haz clic fuera para cerrar
          </p>
        </div>
      </div>
    </div>
  );
}