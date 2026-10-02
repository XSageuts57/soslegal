// lib/normas/catalogo.ts

import type { Norma } from './tipos';
import { codigoProcesalCivil } from './codigo-procesal-civil';

/**
 * Catálogo de normas disponibles en la Biblioteca.
 * 
 * Por ahora solo contiene el Código Procesal Civil.
 * Aquí se irán agregando las demás normas siguiendo el mismo patrón.
 */
export const catalogoNormas: Norma[] = [
  codigoProcesalCivil,
];

export function getNormaBySlug(slug: string): Norma | undefined {
  return catalogoNormas.find(n => n.slug === slug);
}

export function getNormasDisponibles(): Norma[] {
  return catalogoNormas.filter(n => n.disponible);
}