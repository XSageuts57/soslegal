// lib/normas/utils.ts

import type { NodoContenido, NodoAplanado } from './tipos';

/**
 * Aplana un árbol de nodos en un array lineal, manteniendo
 * la ruta de ancestros para breadcrumbs y navegación prev/next.
 */
export function aplanarArbol(
  nodos: NodoContenido[],
  ruta: string[] = []
): NodoAplanado[] {
  const resultado: NodoAplanado[] = [];

  for (const nodo of nodos) {
    const rutaActual = [...ruta, nodo.etiqueta];

    resultado.push({
      id: nodo.id,
      tipo: nodo.tipo,
      etiqueta: nodo.etiqueta,
      titulo: nodo.titulo,
      sumilla: nodo.sumilla,
      contenido: nodo.contenido,
      pendiente: nodo.pendiente,
      ruta: rutaActual,
      index: resultado.length,
    });

    if (nodo.hijos.length > 0) {
      resultado.push(...aplanarArbol(nodo.hijos, rutaActual));
    }
  }

  return resultado;
}

/**
 * Devuelve solo los artículos aplanados.
 */
export function extraerArticulos(nodos: NodoContenido[]): NodoAplanado[] {
  return aplanarArbol(nodos).filter((n) => n.tipo === 'articulo');
}

/**
 * Filtra nodos por término de búsqueda (búsqueda simple insensible a mayúsculas).
 * Aplica a etiqueta, título, sumilla y contenido.
 */
export function buscarEnArbol(
  nodos: NodoContenido[],
  termino: string
): NodoAplanado[] {
  const terminoNormalizado = termino.toLowerCase().trim();
  if (!terminoNormalizado) return [];

  return aplanarArbol(nodos).filter((nodo) => {
    const texto = [
      nodo.etiqueta,
      nodo.titulo,
      nodo.sumilla ?? '',
      nodo.contenido ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return texto.includes(terminoNormalizado);
  });
}