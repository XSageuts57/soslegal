// lib/normas/tipos.ts

/**
 * Tipos compartidos para la sección Biblioteca / Normas legales.
 * 
 * El modelo es un ÁRBOL GENÉRICO de nodos para no asumir una
 * estructura jurídica rígida (Sección → Título → Capítulo → Artículo).
 * Cualquier norma futura puede tener más o menos niveles.
 */

export type TipoNodo =
  | 'preliminar'
  | 'seccion'
  | 'titulo'
  | 'capitulo'
  | 'subcapitulo'
  | 'articulo';

export interface NodoContenido {
  /** Identificador único para anclas (#id) */
  id: string;
  /** Tipo de nodo en la jerarquía */
  tipo: TipoNodo;
  /** Etiqueta visible: "TÍTULO PRELIMINAR", "SECCIÓN PRIMERA", "Artículo 1" */
  etiqueta: string;
  /** Título o sumilla corta */
  titulo: string;
  /** Sumilla referencial del artículo (opcional) */
  sumilla?: string;
  /** Contenido del artículo (solo tipo 'articulo'). Puede ser texto plano o HTML ligero. */
  contenido?: string;
  /** Hijos en la jerarquía */
  hijos: NodoContenido[];
  /** Si el contenido real aún no ha sido cargado */
  pendiente?: boolean;
}

export type TipoNorma =
  | 'codigo'
  | 'ley'
  | 'decreto-legislativo'
  | 'decreto-supremo'
  | 'reglamento'
  | 'constitucion';

export type EstadoNorma = 'vigente' | 'derogado' | 'modificado';

export interface Norma {
  /** Slug URL: "codigo-procesal-civil" */
  slug: string;
  /** Título completo: "Texto Único Ordenado del Código Procesal Civil" */
  titulo: string;
  /** Título corto para tarjetas: "Código Procesal Civil" */
  tituloCorto: string;
  /** Descripción breve para tarjetas */
  descripcion: string;
  /** Tipo de norma */
  tipo: TipoNorma;
  /** Estado legal actual */
  estado: EstadoNorma;
  /** Fecha de promulgación original */
  fechaPromulgacion: string;
  /** Última actualización conocida */
  ultimaActualizacion: string;
  /** Norma de origen: "Decreto Legislativo N.º 768" */
  normaOrigen: string;
  /** Cantidad de artículos (para stats) */
  totalArticulos: number;
  /** Etiquetas temáticas */
  tags: string[];
  /** Si ya está disponible para consultar */
  disponible: boolean;
  /** Árbol de contenido */
  contenido: NodoContenido[];
}

/** Aplanado del árbol — útil para buscador y navegación anterior/siguiente */
export interface NodoAplanado {
  id: string;
  tipo: TipoNodo;
  etiqueta: string;
  titulo: string;
  sumilla?: string;
  contenido?: string;
  pendiente?: boolean;
  /** Ruta de ancestros para breadcrumb interno: ["Título Preliminar", "Sección Primera", ...] */
  ruta: string[];
  /** Índice en el array aplanado, para prev/next */
  index: number;
}