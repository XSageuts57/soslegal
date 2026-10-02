// lib/cursos/tipos.ts

export type TipoProducto =
  | 'diplomado'
  | 'curso'
  | 'seminario'
  | 'taller'
  | 'conferencia'
  | 'material'
  | 'video';

export type Modalidad = 'online' | 'presencial' | 'mixto' | 'virtual';

/**
 * Diferencia entre:
 * - "promocion": imagen publicitaria de un programa ya realizado (vitrina)
 * - "programa": curso/taller con detalle y posible video
 */
export type Categoria = 'promocion' | 'programa';

export interface ProductoFormativo {
  slug: string;
  tipo: TipoProducto;
  categoria: Categoria;
  titulo: string;
  subtitulo?: string;
  descripcion: string;
  descripcionLarga?: string;
  /** Ruta de imagen: "/images/cursos/promociones/xxx.jpg" o "/images/cursos/programas/xxx.jpg" */
  imagen?: string;
  /** ID de YouTube si tiene video */
  youtubeId?: string;
  duracion?: string;
  modalidad?: Modalidad;
  temario?: string[];
  destacado?: boolean;
  disponible: boolean;
  tags?: string[];
  edicion?: string;
  /** Institución o entidad donde se dictó (para promociones) */
  institucion?: string;
}

export interface Subseccion {
  slug: string;
  titulo: string;
  descripcion: string;
  icono: string;
  disponible: boolean;
}