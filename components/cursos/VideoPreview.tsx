// components/cursos/VideoPreview.tsx

'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

interface Props {
  youtubeId: string;
  titulo: string;
  className?: string;
}

export function VideoPreview({ youtubeId, titulo, className = '' }: Props) {
  const [reproduciendo, setReproduciendo] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;

  if (reproduciendo) {
    return (
      <div className={`relative w-full aspect-video rounded-xl overflow-hidden bg-black ${className}`}>
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setReproduciendo(true)}
      className={`group relative w-full aspect-video rounded-xl overflow-hidden bg-[#1a1a1a] ${className}`}
      aria-label={`Reproducir video: ${titulo}`}
    >
      {/* Thumbnail */}
      <img
        src={thumbnailUrl}
        alt={titulo}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/90 via-[#0f0f0f]/20 to-transparent" />

      {/* Overlay al hover */}
      <div className="absolute inset-0 bg-[#cfa36f]/0 group-hover:bg-[#cfa36f]/10 transition-colors duration-300" />

      {/* Botón play central */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Anillo pulsante */}
          <span className="absolute inset-0 rounded-full bg-[#cfa36f]/40 animate-ping" />
          {/* Botón */}
          <div className="relative w-16 h-16 md:w-20 md:h-20 bg-[#cfa36f] group-hover:bg-[#b8925e] rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
            <Play
              size={28}
              className="text-white ml-1 group-hover:scale-110 transition-transform"
              fill="white"
            />
          </div>
        </div>
      </div>

      {/* Etiqueta "Ver video" */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
        <span className="text-white text-xs font-medium bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
          ▶ Video del curso
        </span>
        <span className="text-white text-xs font-medium bg-[#cfa36f]/90 backdrop-blur-sm px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          Reproducir
        </span>
      </div>
    </button>
  );
}