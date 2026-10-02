// lib/cursos/catalogo.ts

import type { ProductoFormativo, Subseccion } from './tipos';

// ============================================
// SUBSECCIONES
// ============================================

export const subsecciones: Subseccion[] = [
  {
    slug: 'diplomados',
    titulo: 'Diplomados',
    descripcion: 'Programas intensivos con certificación para especializarte.',
    icono: 'GraduationCap',
    disponible: true,
  },
  {
    slug: 'cursos',
    titulo: 'Cursos',
    descripcion: 'Formación técnica en derecho público y gestión.',
    icono: 'BookOpen',
    disponible: true,
  },
  {
    slug: 'seminarios',
    titulo: 'Seminarios',
    descripcion: 'Encuentros temáticos con especialistas del sector público.',
    icono: 'Users',
    disponible: true,
  },
  {
    slug: 'talleres',
    titulo: 'Talleres',
    descripcion: 'Sesiones prácticas aplicadas a casos reales.',
    icono: 'Wrench',
    disponible: true,
  },
  {
    slug: 'conferencias',
    titulo: 'Conferencias',
    descripcion: 'Charlas magistrales con especialistas invitados.',
    icono: 'Mic',
    disponible: false,
  },
  {
    slug: 'materiales',
    titulo: 'Materiales',
    descripcion: 'PDFs, guías y documentos descargables.',
    icono: 'FileText',
    disponible: false,
  },
  {
    slug: 'videos',
    titulo: 'Videos',
    descripcion: 'Grabaciones de nuestras sesiones y eventos.',
    icono: 'Video',
    disponible: true,
  },
];

// ============================================
// PRODUCTOS FORMATIVOS
// ============================================

export const productosFormativos: ProductoFormativo[] = [
  // ============================================
  // GRUPO A — PROMOCIONES (imágenes reales)
  // Programas dictados en años anteriores
  // 3 Diplomados + 2 Seminarios + 1 Curso Virtual
  // ============================================

  // -------- DIPLOMADOS --------
  {
    slug: 'promocion-diplomado-derecho-legislativo',
    tipo: 'diplomado',
    categoria: 'promocion',
    titulo: 'Diplomado en Derecho Legislativo y Gestión Parlamentaria',
    subtitulo: 'Formación especializada',
    descripcion:
      'Programa intensivo orientado al dominio del proceso legislativo, la técnica normativa y la gestión parlamentaria moderna en el Estado peruano.',
    imagen: '/images/cursos/promociones/diplomado1.jpg',
    duracion: '120 horas académicas',
    modalidad: 'online',
    destacado: true,
    disponible: true,
    edicion: 'Edición 2024',
    tags: ['Derecho Legislativo', 'Gestión Parlamentaria', 'Congreso'],
  },
  {
    slug: 'promocion-diplomado-ciencias-parlamentarias',
    tipo: 'diplomado',
    categoria: 'promocion',
    titulo:
      'Diplomado Especializado en Ciencias Parlamentarias y Desarrollo Legislativo',
    subtitulo: 'Análisis y práctica legislativa',
    descripcion:
      'Formación avanzada sobre las ciencias parlamentarias, el análisis del proceso legislativo y las herramientas para el desarrollo normativo eficiente.',
    imagen: '/images/cursos/promociones/diplomado2.jpg',
    duracion: '100 horas académicas',
    modalidad: 'mixto',
    disponible: true,
    edicion: 'Edición 2024',
    tags: ['Ciencias Parlamentarias', 'Desarrollo Legislativo'],
  },
  {
    slug: 'promocion-diplomado-derecho-parlamentario',
    tipo: 'diplomado',
    categoria: 'promocion',
    titulo:
      'Diplomado Especializado en Derecho Parlamentario, Control Político y Función de Representación',
    subtitulo: 'Control político y representación',
    descripcion:
      'Programa integral sobre el derecho parlamentario, los mecanismos de control político, la fiscalización y la función de representación del congresista.',
    imagen: '/images/cursos/promociones/diplomado3.jpg',
    duracion: '120 horas académicas',
    modalidad: 'online',
    destacado: true,
    disponible: true,
    edicion: 'Edición 2024',
    tags: ['Derecho Parlamentario', 'Control Político', 'Representación'],
  },

  // -------- SEMINARIOS --------
  {
    slug: 'promocion-seminario-derecho-penal',
    tipo: 'seminario',
    categoria: 'promocion',
    titulo: 'Seminario de Derecho Penal y Procesal Penal',
    subtitulo: 'Actualización jurídica',
    descripcion:
      'Encuentro técnico sobre las últimas reformas en materia penal y procesal penal, con análisis de jurisprudencia y casos prácticos.',
    imagen: '/images/cursos/promociones/seminario1.jpg',
    duracion: '16 horas',
    modalidad: 'online',
    disponible: true,
    edicion: 'Edición 2024',
    tags: ['Derecho Penal', 'Procesal Penal'],
  },
  {
    slug: 'promocion-seminario-derecho-parlamentario',
    tipo: 'seminario',
    categoria: 'promocion',
    titulo: 'Seminario de Derecho Parlamentario',
    subtitulo: 'Análisis de coyuntura',
    descripcion:
      'Seminario especializado en el marco jurídico del Parlamento, sus procedimientos y los desafíos actuales del sistema legislativo peruano.',
    imagen: '/images/cursos/promociones/seminario2.jpg',
    duracion: '16 horas',
    modalidad: 'online',
    destacado: true,
    disponible: true,
    edicion: 'Edición 2024',
    tags: ['Derecho Parlamentario', 'Congreso'],
  },

  // -------- CURSO VIRTUAL --------
  {
    slug: 'promocion-curso-virtual-tecnicas-legislativas',
    tipo: 'curso',
    categoria: 'promocion',
    titulo: 'Curso Virtual: Técnicas Legislativas',
    subtitulo: 'Formación en línea',
    descripcion:
      'Curso virtual especializado en las técnicas de redacción normativa, análisis de impacto regulatorio y buenas prácticas en la elaboración de leyes.',
    imagen: '/images/cursos/promociones/cursovirtual1.jpg',
    duracion: '40 horas',
    modalidad: 'virtual',
    destacado: true,
    disponible: true,
    edicion: 'Edición 2024',
    tags: ['Técnicas Legislativas', 'Redacción Normativa'],
  },

  // ============================================
  // GRUPO B — PROGRAMAS DICTADOS
  // Cursos y talleres con posibles videos
  // ============================================

  // -------- CURSOS CON VIDEO --------
  {
    slug: 'curso-tecnica-legislativa',
    tipo: 'curso',
    categoria: 'programa',
    titulo: 'Técnica Legislativa',
    descripcion:
      'Curso técnico sobre el diseño, formulación y evaluación de normas jurídicas.',
    imagen: '/images/cursos/programas/tecnica-legislativa.jpg',
    youtubeId: 'kDQ2ZsBv4GY',
    duracion: '20 horas académicas',
    modalidad: 'online',
    disponible: true,
    tags: ['Derecho Público', 'Técnica Legislativa', 'Congreso'],
  },
  {
    slug: 'curso-control-politico',
    tipo: 'curso',
    categoria: 'programa',
    titulo: 'Control Político',
    descripcion:
      'Análisis de los mecanismos de fiscalización y control en el Estado peruano.',
    imagen: '/images/cursos/programas/control-politico.jpg',
    youtubeId: 'R--FWdJzvuU',
    duracion: '16 horas académicas',
    modalidad: 'online',
    disponible: true,
    tags: ['Fiscalización', 'Contraloría'],
  },
  {
    slug: 'curso-representacion-parlamentaria',
    tipo: 'curso',
    categoria: 'programa',
    titulo: 'Representación Parlamentaria',
    descripcion:
      'Análisis del rol del congresista y técnicas de gestión parlamentaria.',
    imagen: '/images/cursos/programas/representacion-parlamentaria.jpg',
    youtubeId: 'oZxL78Qc-zk',
    duracion: '20 horas académicas',
    modalidad: 'online',
    disponible: true,
    tags: ['Congreso', 'Representación'],
  },
  {
    slug: 'curso-coaching-politico',
    tipo: 'curso',
    categoria: 'programa',
    titulo: 'Coaching Político',
    descripcion:
      'Desarrolla habilidades de liderazgo y comunicación estratégica.',
    imagen: '/images/cursos/programas/coaching-politico.jpg',
    duracion: '16 horas académicas',
    modalidad: 'mixto',
    disponible: true,
    tags: ['Liderazgo', 'Comunicación'],
  },
  {
    slug: 'curso-teoria-legislativa',
    tipo: 'curso',
    categoria: 'programa',
    titulo: 'Teoría Legislativa y Proyectos de Ley',
    descripcion:
      'Metodología para la construcción de proyectos de ley.',
    imagen: '/images/cursos/programas/teoria-legislativa.jpg',
    duracion: '24 horas académicas',
    modalidad: 'online',
    disponible: true,
    tags: ['Proyectos de Ley', 'Técnica Normativa'],
  },
  {
    slug: 'curso-incidencia-politica',
    tipo: 'curso',
    categoria: 'programa',
    titulo: 'Incidencia Política y Formación de la Ley',
    descripcion:
      'Estrategias de advocacy para influir en el proceso legislativo.',
    imagen: '/images/cursos/programas/incidencia-politica.jpg',
    duracion: '18 horas académicas',
    modalidad: 'online',
    disponible: true,
    tags: ['Incidencia', 'Participación'],
  },

  // -------- TALLERES DICTADOS --------
  {
    slug: 'taller-emprendimiento-constitucion-empresas',
    tipo: 'taller',
    categoria: 'programa',
    titulo: 'Emprendimiento y Constitución de Empresas',
    descripcion:
      'Guía práctica para la formalización de negocios: desde la figura societaria hasta SUNARP.',
    duracion: '8 horas',
    modalidad: 'presencial',
    disponible: true,
    tags: ['Emprendimiento', 'SUNARP'],
  },
  {
    slug: 'taller-competencias-asistentes-legales',
    tipo: 'taller',
    categoria: 'programa',
    titulo: 'Competencias para Asistentes Legales',
    descripcion:
      'Herramientas para optimizar la gestión de despachos y el apoyo legal.',
    duracion: '10 horas',
    modalidad: 'mixto',
    disponible: true,
    tags: ['Gestión Legal', 'Asistentes'],
  },
  {
    slug: 'taller-derechos-fundamentales',
    tipo: 'taller',
    categoria: 'programa',
    titulo: 'Derechos Fundamentales y Respeto a la Constitución',
    descripcion:
      'Análisis práctico de la jurisprudencia del Tribunal Constitucional.',
    duracion: '8 horas',
    modalidad: 'online',
    disponible: true,
    tags: ['Derechos Humanos', 'Tribunal Constitucional'],
  },
  {
    slug: 'taller-mujer-igualdad-oportunidades',
    tipo: 'taller',
    categoria: 'programa',
    titulo: 'Mujer, Igualdad y Oportunidades',
    descripcion:
      'Políticas públicas de género, paridad política y acceso a oportunidades.',
    duracion: '6 horas',
    modalidad: 'presencial',
    disponible: true,
    tags: ['Género', 'Igualdad'],
  },
  {
    slug: 'taller-voluntariado-juridico',
    tipo: 'taller',
    categoria: 'programa',
    titulo: 'Voluntariado Jurídico',
    descripcion:
      'Cómo ejercer el derecho al servicio de la comunidad: consultorios gratuitos y pro bono.',
    duracion: '6 horas',
    modalidad: 'presencial',
    disponible: true,
    tags: ['Pro Bono', 'Acceso a Justicia'],
  },
  {
    slug: 'taller-educacion-financiera',
    tipo: 'taller',
    categoria: 'programa',
    titulo: 'Educación Financiera',
    descripcion:
      'Fundamentos de finanzas personales y empresariales.',
    duracion: '8 horas',
    modalidad: 'online',
    disponible: true,
    tags: ['Finanzas', 'Inversión'],
  },
];

// ============================================
// HELPERS
// ============================================

export function getProductosPorTipo(tipo: string): ProductoFormativo[] {
  return productosFormativos.filter((p) => p.tipo === tipo);
}

export function getProductosPorCategoria(
  categoria: string
): ProductoFormativo[] {
  return productosFormativos.filter((p) => p.categoria === categoria);
}

export function getProductoBySlug(slug: string): ProductoFormativo | undefined {
  return productosFormativos.find((p) => p.slug === slug);
}

export function getSubseccionBySlug(slug: string): Subseccion | undefined {
  return subsecciones.find((s) => s.slug === slug);
}

/** Todas las promociones (diplomados, seminarios, cursos virtuales) */
export function getPromocionados(): ProductoFormativo[] {
  return productosFormativos.filter((p) => p.categoria === 'promocion');
}

/** Todos los programas dictados (cursos y talleres con video/detalle) */
export function getProgramas(): ProductoFormativo[] {
  return productosFormativos.filter((p) => p.categoria === 'programa');
}

/** Todos los que tienen video */
export function getConVideo(): ProductoFormativo[] {
  return productosFormativos.filter((p) => p.youtubeId);
}