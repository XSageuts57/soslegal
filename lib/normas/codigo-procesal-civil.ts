// lib/normas/codigo-procesal-civil.ts

import type { Norma, NodoContenido } from './tipos';

// ============================================
// CONTENIDO REAL — Título Preliminar
// Fuente: TUO del Código Procesal Civil (R.M. 010-93-JUS)
// ============================================

const tituloPreliminar: NodoContenido = {
  id: 'titulo-preliminar',
  tipo: 'preliminar',
  etiqueta: 'TÍTULO PRELIMINAR',
  titulo: 'Principios y derechos fundamentales del proceso civil',
  hijos: [
    {
      id: 'art-i',
      tipo: 'articulo',
      etiqueta: 'Artículo I',
      titulo: 'Derecho a la tutela jurisdiccional efectiva',
      sumilla: 'Derecho a la tutela jurisdiccional efectiva',
      contenido:
        'Toda persona tiene derecho a la tutela jurisdiccional efectiva para el ejercicio o defensa de sus derechos o intereses, con sujeción a un debido proceso.',
      hijos: [],
    },
    {
      id: 'art-ii',
      tipo: 'articulo',
      etiqueta: 'Artículo II',
      titulo: 'Principios de Dirección e Impulso del proceso',
      sumilla: 'Principios de Dirección e Impulso del proceso',
      contenido:
        'La dirección del proceso está a cargo del Juez, quien la ejerce de acuerdo a lo dispuesto en este Código.\n\nEl Juez debe impulsar el proceso por sí mismo, siendo responsable de cualquier demora ocasionada por su negligencia. Están exceptuados del impulso de oficio los casos expresamente señalados en este Código.',
      hijos: [],
    },
    {
      id: 'art-iii',
      tipo: 'articulo',
      etiqueta: 'Artículo III',
      titulo: 'Fines del proceso e integración de la norma procesal',
      sumilla: 'Fines del proceso e integración de la norma procesal',
      contenido:
        'El Juez deberá atender a que la finalidad concreta del proceso es resolver un conflicto de intereses o eliminar una incertidumbre, ambas con relevancia jurídica, haciendo efectivos los derechos sustanciales, y que su finalidad abstracta es lograr la paz social en justicia.\n\nEn caso de vacío o defecto en las disposiciones de este Código, se deberá recurrir a los principios generales del derecho procesal y a la doctrina y jurisprudencia correspondientes, en atención a las circunstancias del caso.',
      hijos: [],
    },
    {
      id: 'art-iv',
      tipo: 'articulo',
      etiqueta: 'Artículo IV',
      titulo: 'Principios de Iniciativa de Parte y de Conducta Procesal',
      sumilla: 'Principios de Iniciativa de Parte y de Conducta Procesal',
      contenido:
        'El proceso se promueve sólo a iniciativa de parte, la que invocará interés y legitimidad para obrar. No requieren invocarlos el Ministerio Público, el procurador oficioso ni quien defiende intereses difusos.\n\nLas partes, sus representantes, sus Abogados y, en general, todos los partícipes en el proceso, adecúan su conducta a los deberes de veracidad, probidad, lealtad y buena fe.\n\nEl Juez tiene el deber de impedir y sancionar cualquier conducta ilícita o dilatoria.',
      hijos: [],
    },
    {
      id: 'art-v',
      tipo: 'articulo',
      etiqueta: 'Artículo V',
      titulo: 'Principios de Inmediación, Concentración, Economía y Celeridad Procesales',
      sumilla: 'Principios de Inmediación, Concentración, Economía y Celeridad Procesales',
      contenido:
        'Las audiencias y la actuación de medios probatorios se realizan ante el Juez, siendo indelegables bajo sanción de nulidad. Se exceptúan las actuaciones procesales por comisión.\n\nEl proceso se realiza procurando que su desarrollo ocurra en el menor número de actos procesales.\n\nEl Juez dirige el proceso tendiendo a una reducción de los actos procesales, sin afectar el carácter imperativo de las actuaciones que lo requieran.\n\nLa actividad procesal se realiza diligentemente y dentro de los plazos establecidos, debiendo el Juez, a través de los auxiliares bajo su dirección, tomar las medidas necesarias para lograr una pronta y eficaz solución del conflicto de intereses o incertidumbre jurídica.',
      hijos: [],
    },
    {
      id: 'art-vi',
      tipo: 'articulo',
      etiqueta: 'Artículo VI',
      titulo: 'Principio de Socialización del Proceso',
      sumilla: 'Principio de Socialización del Proceso',
      contenido:
        'El Juez debe evitar que la desigualdad entre las personas por razones de sexo, raza, religión, idioma o condición social, política o económica, afecte el desarrollo o resultado del proceso.',
      hijos: [],
    },
    {
      id: 'art-vii',
      tipo: 'articulo',
      etiqueta: 'Artículo VII',
      titulo: 'Juez y Derecho',
      sumilla: 'Juez y Derecho',
      contenido:
        'El Juez debe aplicar el derecho que corresponda al proceso, aunque no haya sido invocado por las partes o lo haya sido erróneamente. Sin embargo, no puede ir más allá del petitorio ni fundar su decisión en hechos diversos de los que han sido alegados por las partes.',
      hijos: [],
    },
    {
      id: 'art-viii',
      tipo: 'articulo',
      etiqueta: 'Artículo VIII',
      titulo: 'Principio de Gratuidad en el acceso a la justicia',
      sumilla: 'Principio de Gratuidad en el acceso a la justicia',
      contenido:
        'El acceso al servicio de justicia es gratuito, sin perjuicio del pago de costas, costos y multas en los casos que establece este Código.\n\n(*) Artículo modificado por el Artículo 2 de la Ley N° 26846, publicada el 27 julio 1997, cuyo texto es el siguiente:\n\n"Artículo VIII.- Principio de Gratuidad en el acceso a la justicia.- El acceso al servicio de justicia es gratuito, sin perjuicio del pago de costos, costas y multas establecida en este Código y disposiciones administrativas del Poder Judicial."',
      hijos: [],
    },
    {
      id: 'art-ix',
      tipo: 'articulo',
      etiqueta: 'Artículo IX',
      titulo: 'Principios de Vinculación y de Formalidad',
      sumilla: 'Principios de Vinculación y de Formalidad',
      contenido:
        'Las normas procesales contenidas en este Código son de carácter imperativo, salvo regulación permisiva en contrario.\n\nLas formalidades previstas en este Código son imperativas.\n\nSin embargo, el Juez adecuará su exigencia al logro de los fines del proceso. Cuando no se señale una formalidad específica para la realización de un acto procesal, éste se reputará válido cualquiera sea la empleada.',
      hijos: [],
    },
    {
      id: 'art-x',
      tipo: 'articulo',
      etiqueta: 'Artículo X',
      titulo: 'Principio de Doble instancia',
      sumilla: 'Principio de Doble instancia',
      contenido:
        'El proceso tiene dos instancias, salvo disposición legal distinta.',
      hijos: [],
    },
  ],
};

// ============================================
// CONTENIDO REAL — Sección Primera / Título I
// ============================================

const tituloI_jurisdiccion: NodoContenido = {
  id: 'seccion-primera-titulo-i',
  tipo: 'titulo',
  etiqueta: 'TÍTULO I',
  titulo: 'Jurisdicción y acción',
  hijos: [
    {
      id: 'art-1',
      tipo: 'articulo',
      etiqueta: 'Artículo 1',
      titulo: 'Órganos y alcances de la potestad jurisdiccional civil',
      sumilla: 'Órganos y alcances de la potestad jurisdiccional civil',
      contenido:
        'La potestad jurisdiccional del Estado en materia civil, la ejerce el Poder Judicial con exclusividad. La función jurisdiccional es indelegable y su ámbito abarca todo el territorio de la República.',
      hijos: [],
    },
    {
      id: 'art-2',
      tipo: 'articulo',
      etiqueta: 'Artículo 2',
      titulo: 'Ejercicio y alcances',
      sumilla: 'Ejercicio y alcances',
      contenido:
        'Por el derecho de acción todo sujeto, en ejercicio de su derecho a la tutela jurisdiccional efectiva y en forma directa o a través de representante legal o apoderado, puede recurrir al órgano jurisdiccional pidiendo la solución a un conflicto de intereses intersubjetivo o a una incertidumbre jurídica.\n\nPor ser titular del derecho a la tutela jurisdiccional efectiva, el emplazado en un proceso civil tiene derecho de contradicción.',
      hijos: [],
    },
    {
      id: 'art-3',
      tipo: 'articulo',
      etiqueta: 'Artículo 3',
      titulo: 'Regulación de los derechos de acción y contradicción',
      sumilla: 'Regulación de los derechos de acción y contradicción',
      contenido:
        'Los derechos de acción y contradicción en materia procesal civil no admiten limitación ni restricción para su ejercicio, sin perjuicio de los requisitos procesales previstos en este Código.',
      hijos: [],
    },
    {
      id: 'art-4',
      tipo: 'articulo',
      etiqueta: 'Artículo 4',
      titulo: 'Consecuencias del ejercicio irregular del derecho de acción civil',
      sumilla: 'Consecuencias del ejercicio irregular del derecho de acción civil',
      contenido:
        'Concluido un proceso por resolución que desestima la demanda, si el demandado considera que el ejercicio del derecho de acción fue irregular o arbitrario, puede demandar el resarcimiento por los daños y perjuicios que haya sufrido, sin perjuicio del pago por el litigante malicioso de las costas, costos y multas establecidos en el proceso terminado.',
      hijos: [],
    },
  ],
};

// ============================================
// CONTENIDO REAL — Sección Primera / Título II / Capítulo I
// ============================================

const capituloI_competencia: NodoContenido = {
  id: 'seccion-primera-titulo-ii-capitulo-i',
  tipo: 'capitulo',
  etiqueta: 'Capítulo I',
  titulo: 'Disposiciones Generales',
  hijos: [
    {
      id: 'art-5',
      tipo: 'articulo',
      etiqueta: 'Artículo 5',
      titulo: 'Competencia civil',
      sumilla: 'Competencia civil',
      contenido:
        'Corresponde a los órganos jurisdiccionales civiles el conocimiento de todo aquello que no esté atribuido por la ley a otros órganos jurisdiccionales.',
      hijos: [],
    },
    {
      id: 'art-6',
      tipo: 'articulo',
      etiqueta: 'Artículo 6',
      titulo: 'Principio de legalidad e irrenunciabilidad de la competencia',
      sumilla: 'Principio de legalidad e irrenunciabilidad de la competencia',
      contenido:
        'La competencia sólo puede ser establecida por la ley.\n\nLa competencia civil no puede renunciarse ni modificarse, salvo en aquellos casos expresamente previstos en la ley o en los convenios internacionales respectivos.',
      hijos: [],
    },
    {
      id: 'art-7',
      tipo: 'articulo',
      etiqueta: 'Artículo 7',
      titulo: 'Indelegabilidad de la competencia',
      sumilla: 'Indelegabilidad de la competencia',
      contenido:
        'Ningún Juez Civil puede delegar en otro la competencia que la ley le atribuye. Sin embargo, puede comisionar a otro la realización de actuaciones judiciales fuera de su ámbito de competencia territorial.',
      hijos: [],
    },
    {
      id: 'art-8',
      tipo: 'articulo',
      etiqueta: 'Artículo 8',
      titulo: 'Determinación de la competencia',
      sumilla: 'Determinación de la competencia',
      contenido:
        'La competencia se determina por la situación de hecho existente al momento de la interposición de la demanda o solicitud y no podrá ser modificada por los cambios de hecho o de derecho que ocurran posteriormente, salvo que la ley disponga expresamente lo contrario.',
      hijos: [],
    },
  ],
};

// ============================================
// ESTRUCTURA PENDIENTE — Sección Primera / Título II (capítulos II y III)
// ============================================

const tituloII_competencia: NodoContenido = {
  id: 'seccion-primera-titulo-ii',
  tipo: 'titulo',
  etiqueta: 'TÍTULO II',
  titulo: 'Competencia',
  hijos: [
    capituloI_competencia,
    {
      id: 'seccion-primera-titulo-ii-capitulo-ii',
      tipo: 'capitulo',
      etiqueta: 'Capítulo II',
      titulo: 'Cuestionamiento de la competencia',
      pendiente: true,
      hijos: [],
    },
    {
      id: 'seccion-primera-titulo-ii-capitulo-iii',
      tipo: 'capitulo',
      etiqueta: 'Capítulo III',
      titulo: 'Competencia internacional',
      pendiente: true,
      hijos: [],
    },
  ],
};

// ============================================
// ESTRUCTURA PENDIENTE — Resto de secciones
// ============================================

const seccionPrimera: NodoContenido = {
  id: 'seccion-primera',
  tipo: 'seccion',
  etiqueta: 'SECCIÓN PRIMERA',
  titulo: 'Jurisdicción, acción y competencia',
  hijos: [tituloI_jurisdiccion, tituloII_competencia],
};

const seccionSegunda: NodoContenido = {
  id: 'seccion-segunda',
  tipo: 'seccion',
  etiqueta: 'SECCIÓN SEGUNDA',
  titulo: 'Sujetos del proceso',
  pendiente: true,
  hijos: [],
};

const seccionTercera: NodoContenido = {
  id: 'seccion-tercera',
  tipo: 'seccion',
  etiqueta: 'SECCIÓN TERCERA',
  titulo: 'Actividad procesal',
  pendiente: true,
  hijos: [],
};

const seccionCuarta: NodoContenido = {
  id: 'seccion-cuarta',
  tipo: 'seccion',
  etiqueta: 'SECCIÓN CUARTA',
  titulo: 'Postulación del proceso',
  pendiente: true,
  hijos: [],
};

const seccionQuinta: NodoContenido = {
  id: 'seccion-quinta',
  tipo: 'seccion',
  etiqueta: 'SECCIÓN QUINTA',
  titulo: 'Procesos contenciosos',
  pendiente: true,
  hijos: [],
};

const seccionSexta: NodoContenido = {
  id: 'seccion-sexta',
  tipo: 'seccion',
  etiqueta: 'SECCIÓN SEXTA',
  titulo: 'Procesos no contenciosos',
  pendiente: true,
  hijos: [],
};

// ============================================
// EXPORT — La norma completa
// ============================================

export const codigoProcesalCivil: Norma = {
  slug: 'codigo-procesal-civil',
  titulo: 'Texto Único Ordenado del Código Procesal Civil',
  tituloCorto: 'Código Procesal Civil',
  descripcion:
    'Norma procesal civil peruana que regula la actividad jurisdiccional, los sujetos del proceso, los actos procesales, los medios probatorios, los procesos contenciosos y no contenciosos, y las medidas cautelares.',
  tipo: 'codigo',
  estado: 'vigente',
  fechaPromulgacion: '08 de enero de 1993',
  ultimaActualizacion: 'Actualizado según última modificación publicada',
  normaOrigen: 'Decreto Legislativo N.º 768 · TUO aprobado por R.M. N.º 010-93-JUS',
  totalArticulos: 840,
  tags: ['Derecho Procesal Civil', 'Código', 'Perú', 'TUO'],
  disponible: true,
  contenido: [
    tituloPreliminar,
    seccionPrimera,
    seccionSegunda,
    seccionTercera,
    seccionCuarta,
    seccionQuinta,
    seccionSexta,
  ],
};