// lib/normas-data.ts
export interface Norma {
  slug: string;
  titulo: string;
  tituloCorto: string;
  descripcion: string;
  tipo: 'codigo' | 'ley' | 'decreto' | 'reglamento';
  fecha: string;
  ultimaActualizacion: string;
  estado: 'vigente' | 'derogado' | 'modificado';
  articulos: number;
  libros: number;
  tags: string[];
  disponible: boolean;   // ← Si el contenido ya está cargado
}