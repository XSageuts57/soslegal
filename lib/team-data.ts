// lib/team-data.ts

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  shortRole: string;
  type: 'socio' | 'asociado' | 'consultor';
  image: string;
  registration?: string;
  email: string;
  phone?: string;
  linkedin: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  bio?: string;
  description?: string;
  tags: string[];
  featured?: boolean;
  
  profile?: {
    highlights?: {
      icon: string;
      label: string;
      value: string;
    }[];
    specializations?: {
      number: string;
      title: string;
      description: string;
    }[];
    practiceAreas?: string[];
    experience?: {
      title: string;
      items: string[];
    };
    education?: {
      title: string;
      items: string[];
    };
    publications?: {
      title: string;
      items: string[];
    };
    quote?: string;
    stats?: {
      label: string;
      value: string;
    }[];
  };
}

export const teamData: TeamMember[] = [
  // ============================================
  // DIRECCIÓN Y SOCIOS
  // ============================================
  {
    id: 'juan-arana',
    slug: 'juan-francisco-arana-chalco',
    name: 'Juan Francisco Arana Chalco',
    role: 'Socio Director / Responsable del Área de Derecho Público',
    shortRole: 'Socio Director',
    type: 'socio',
    image: '/images/team/juan-arana.jpg',
    registration: 'Reg. CAL N.° 32195',
    email: 'juan.arama@soslegal.com.pe',
    phone: '+51 971 427 166',
    linkedin: 'https://www.linkedin.com/in/juan-francisco-arana-chalco',
    facebook: 'https://www.facebook.com/soslegalabogadosperu/',
    instagram: 'https://www.instagram.com/soslegalabogadosperu',
    youtube: 'https://www.youtube.com/@soslegalabogados',
    tiktok: 'https://www.tiktok.com/@soslegalabogados007',
    tags: ['Derecho público', 'Relaciones gubernamentales', 'Gestión pública', 'Investigación aplicada'],
    featured: true,
    bio: 'Abogado, candidato a Magíster en Ciencia Política y Gobierno, con más de 25 años de experiencia en derecho público, técnica legislativa, gestión parlamentaria, asuntos empresariales e investigación jurídica aplicada.',
    description: 'Socio Director de SOSLEGAL Abogados y responsable del Área de Derecho Público. Cuenta con más de 25 años de experiencia en el sector público, habiendo desempeñado roles clave en el Congreso de la República, el Poder Judicial y el Poder Ejecutivo.',
    profile: {
      highlights: [
        { icon: 'award', label: 'Colegio de Abogados', value: 'Miembro del Colegio de Abogados de Lima' },
        { icon: 'clock', label: 'Experiencia', value: '25+ años de trayectoria' },
        { icon: 'file-text', label: 'Ley 27705', value: 'Autor de la iniciativa legislativa' },
      ],
      stats: [
        { label: 'Años de experiencia', value: '25+' },
        { label: 'Publicaciones', value: '10+' },
        { label: 'Áreas de práctica', value: '6' },
        { label: 'Reg. CAL', value: '32195' },
      ],
      practiceAreas: [
        'Derecho público',
        'Técnica legislativa',
        'Relaciones gubernamentales',
        'Gestión y políticas públicas',
        'Litigios y función jurisdiccional',
        'Investigación y LegalTech',
      ],
      specializations: [
        {
          number: '01',
          title: 'Derecho público',
          description: 'Derecho administrativo, procedimientos, regulación y defensa frente a entidades públicas.',
        },
        {
          number: '02',
          title: 'Técnica legislativa',
          description: 'Diseño normativo, proyectos de ley, dictámenes, instrumentos de control y gestión parlamentaria.',
        },
        {
          number: '03',
          title: 'Relaciones gubernamentales',
          description: 'Seguimiento legislativo, coordinación parlamentaria, articulación institucional y análisis político-jurídico.',
        },
        {
          number: '04',
          title: 'Gestión y políticas públicas',
          description: 'Modernización institucional, simplificación administrativa y diseño de soluciones que generen valor público.',
        },
        {
          number: '05',
          title: 'Litigios y función jurisdiccional',
          description: 'Experiencia en procesos civiles, contencioso-administrativos y procedimientos sancionadores.',
        },
        {
          number: '06',
          title: 'Investigación y LegalTech',
          description: 'Investigación comparada, inteligencia normativa y transformación digital de servicios jurídicos.',
        },
      ],
      experience: {
        title: 'Trayectoria seleccionada',
        items: [
          'Socio Director y responsable del Área de Derecho Público de SOSLEGAL Abogados.',
          'Juez Civil del 26.º Juzgado Civil Permanente de la Corte Superior de Justicia de Lima (2025).',
          'Consultor de la Oficina de Coordinación Parlamentaria del Ministerio de Defensa (2025).',
          'Asesor, especialista e investigador parlamentario en el Congreso de la República entre 2000 y 2023.',
          'Consultor FAG-MEF y coordinador parlamentario de la Municipalidad Metropolitana de Lima.',
          'Autor de la iniciativa que dio origen a la Ley N.° 27705.',
        ],
      },
      education: {
        title: 'Formación académica',
        items: [
          'Abogado por la Universidad de San Martín de Porres.',
          'Candidato a Magíster en Ciencia Política y Gobierno por la Pontificia Universidad Católica del Perú.',
          'Estudios de Maestría en Derecho Empresarial en la Universidad de Lima.',
          'Posgrado en Derecho Público en la Pontificia Universidad Católica del Perú.',
          'Becario de la OEA en el XXIX Curso de Derecho Internacional del Comité Jurídico Interamericano.',
          'Estudios de postgrado en la Universidad de los Andes y la Universidad de Castilla-La Mancha.',
        ],
      },
      publications: {
        title: 'Investigación y publicaciones',
        items: [
          'Autor de "El Derecho del Mañana" y de estudios sobre derecho informático, técnica legislativa, seguridad ciudadana y simplificación administrativa.',
          'XXIX Curso de Derecho Internacional · Organización de los Estados Americanos',
          'Modelos comparados de los sistemas de seguridad ciudadana en Perú, Colombia y México',
          'Simplificación administrativa, barreras burocráticas, tasas y arbitrios municipales',
          'Artículos académicos indexados en Dialnet',
          'Artículos jurídicos publicados en SOSLEGAL',
        ],
      },
      quote: 'El derecho no solo se interpreta: se diseña para generar valor público y resolver problemas reales.',
    },
  },
  {
    id: 'jenner-calderon',
    slug: 'jenner-calderon-arteaga',
    name: 'Jenner Calderón Arteaga',
    role: 'Socio Fundador',
    shortRole: 'Socio Fundador',
    type: 'socio',
    image: '/images/team/jenner-calderon.jpg',
    email: 'jenner.calderon@soslegal.com.pe',
    phone: '+51 971 427 166',
    linkedin: '#',
    facebook: 'https://www.facebook.com/soslegalabogadosperu/',
    instagram: 'https://www.instagram.com/soslegalabogadosperu',
    tags: ['Derecho Público', 'Asesoría Estratégica', 'Gestión Legal'],
    featured: true,
    bio: 'Fundador de SOSLEGAL con amplia experiencia en derecho público y asesoría legal estratégica. Lidera la visión institucional de la firma.',
    description: 'Fundador y líder estratégico de SOSLEGAL Abogados. Su visión ha permitido consolidar una firma que combina rigor técnico con compromiso por el desarrollo del país.',
    profile: {
      highlights: [
        { icon: 'award', label: 'Fundador', value: 'Fundador de SOSLEGAL' },
        { icon: 'briefcase', label: 'Especialidad', value: 'Derecho Público y Estratégico' },
      ],
      stats: [
        { label: 'Años de experiencia', value: '20+' },
        { label: 'Áreas de práctica', value: '5' },
      ],
      practiceAreas: [
        'Derecho Público',
        'Asesoría Estratégica',
        'Gestión Legal',
      ],
      specializations: [
        {
          number: '01',
          title: 'Derecho Público',
          description: 'Asesoría en derecho administrativo, regulatorio y constitucional.',
        },
        {
          number: '02',
          title: 'Asesoría Estratégica',
          description: 'Diseño de estrategias legales para la toma de decisiones complejas.',
        },
        {
          number: '03',
          title: 'Gestión Legal',
          description: 'Optimización de procesos legales y gestión de riesgos institucionales.',
        },
      ],
    },
  },
  {
    id: 'oscar-jimenez',
    slug: 'oscar-antonio-jimenez-gonzales',
    name: 'Oscar Antonio Jiménez Gonzáles',
    role: 'Gerente Administrativo',
    shortRole: 'Gerente Administrativo',
    type: 'socio',
    image: '/images/team/oscar-jimenez.jpg',
    email: 'oscar.jimenez@soslegal.com.pe',
    phone: '+51 971 427 166',
    linkedin: '#',
    facebook: 'https://www.facebook.com/soslegalabogadosperu/',
    instagram: 'https://www.instagram.com/soslegalabogadosperu',
    tags: ['Gestión administrativa', 'Investigación parlamentaria', 'Gestión pública', 'Documentación legislativa'],
    featured: true,
    bio: 'Licenciado en Educación - Especialista parlamentario. Profesional con amplia experiencia en gestión administrativa, documentación legislativa, investigación parlamentaria y organización de equipos, con trayectoria en el Congreso de la República desde 1988.',
    description: 'Gerente Administrativo de SOSLEGAL, responsable de la gestión operativa y administrativa de la firma. Cuenta con más de 35 años de experiencia en el sector público, especialmente en el Congreso de la República.',
    profile: {
      highlights: [
        { icon: 'award', label: 'Especialista', value: 'Especialista parlamentario' },
        { icon: 'clock', label: 'Experiencia', value: '35+ años en el Congreso' },
      ],
      stats: [
        { label: 'Años de experiencia', value: '35+' },
        { label: 'Áreas de práctica', value: '4' },
      ],
      practiceAreas: [
        'Gestión administrativa',
        'Investigación parlamentaria',
        'Gestión pública',
        'Documentación legislativa',
      ],
      specializations: [
        {
          number: '01',
          title: 'Gestión administrativa',
          description: 'Organización y optimización de procesos administrativos institucionales.',
        },
        {
          number: '02',
          title: 'Investigación parlamentaria',
          description: 'Análisis y sistematización de información legislativa y parlamentaria.',
        },
        {
          number: '03',
          title: 'Gestión pública',
          description: 'Diseño e implementación de políticas y procedimientos en el sector público.',
        },
        {
          number: '04',
          title: 'Documentación legislativa',
          description: 'Gestión de archivos, dictámenes y documentación oficial del Congreso.',
        },
      ],
    },
  },
  // ============================================
  // ABOGADOS ASOCIADOS
  // ============================================
  {
    id: 'silvestre-saavedra',
    slug: 'silvestre-saavedra-mejia',
    name: 'Silvestre Saavedra Mejía',
    role: 'Socio - Asuntos Públicos y Derecho Empresarial',
    shortRole: 'Socio - Asuntos Públicos',
    type: 'asociado',
    image: '/images/team/silvestre-saavedra.jpg',
    email: 'silvestre.saavedra@soslegal.com.pe',
    linkedin: '#',
    tags: ['Asuntos Públicos', 'Derecho Empresarial', 'Gestión Pública'],
  },
  {
    id: 'javier-villegas',
    slug: 'javier-villegas-guerrero',
    name: 'Javier Villegas Guerrero',
    role: 'Abogado Asociado - Derecho Empresarial y Gestión Pública',
    shortRole: 'Abogado Asociado',
    type: 'asociado',
    image: '/images/team/javier-villegas.jpg',
    email: 'javier.villegas@soslegal.com.pe',
    linkedin: '#',
    tags: ['Derecho Empresarial', 'Gestión Pública', 'Asesoría Corporativa'],
  },
  {
    id: 'eduardo-mejia',
    slug: 'eduardo-mejia-garcia',
    name: 'Eduardo Mejía García',
    role: 'Abogado Asociado - Conciliador Extrajudicial',
    shortRole: 'Abogado Asociado',
    type: 'asociado',
    image: '/images/team/eduardo-mejia.jpg',
    email: 'eduardo.mejia@soslegal.com.pe',
    linkedin: '#',
    tags: ['Conciliación Extrajudicial', 'Mediación', 'Derecho Civil'],
  },
  {
    id: 'maria-morosini',
    slug: 'maria-isabel-morosini',
    name: 'María Isabel Morosini',
    role: 'Abogada Asociada - Derecho de Familia y Conciliaciones',
    shortRole: 'Abogada Asociada',
    type: 'asociado',
    image: '/images/team/maria-morosini.jpg',
    email: 'maria.morosini@soslegal.com.pe',
    linkedin: '#',
    tags: ['Derecho de Familia', 'Conciliaciones', 'Derecho Civil'],
  },
  {
    id: 'carlos-chisan',
    slug: 'carlos-chisan-orihuela',
    name: 'Carlos Chisan Orihuela',
    role: 'Abogado Penalista - Investigación Criminal',
    shortRole: 'Abogado Penalista',
    type: 'asociado',
    image: '/images/team/carlos-chisan.jpg',
    email: 'carlos.chisan@soslegal.com.pe',
    linkedin: '#',
    tags: ['Derecho Penal', 'Investigación Criminal', 'Litigación Penal'],
  },
  {
    id: 'milton-ampudia',
    slug: 'milton-ampudia-barrera',
    name: 'Milton Ampudia Barrera',
    role: 'Abogado Asociado - Asesoría Empresarial',
    shortRole: 'Abogado Asociado',
    type: 'asociado',
    image: '/images/team/milton-ampudia.jpg',
    email: 'milton.ampudia@soslegal.com.pe',
    linkedin: '#',
    tags: ['Asesoría Empresarial', 'Derecho Corporativo', 'Gestión Legal'],
  },
  {
    id: 'adelita-bernardo',
    slug: 'adelita-luz-bernardo-manrique',
    name: 'Adelita Luz Bernardo Manrique',
    role: 'Abogada Asociada - Derecho Tributario y Aduanero',
    shortRole: 'Abogada Asociada',
    type: 'asociado',
    image: '/images/team/adelita-bernardo.jpg',
    email: 'adelita.bernardo@soslegal.com.pe',
    linkedin: '#',
    tags: ['Derecho Tributario', 'Derecho Aduanero', 'Planificación Fiscal'],
  },
  {
    id: 'ruben-orellana',
    slug: 'ruben-orellana-torpoco',
    name: 'Rubén Orellana Torpoco',
    role: 'Abogado Asociado - Derecho de la Salud y Arbitraje',
    shortRole: 'Abogado Asociado',
    type: 'asociado',
    image: '/images/team/ruben-orellana.jpg',
    email: 'ruben.orellana@soslegal.com.pe',
    linkedin: '#',
    tags: ['Derecho de la Salud', 'Arbitraje', 'Derecho Administrativo'],
  },
  // ============================================
  // CONSULTORES
  // ============================================
  {
    id: 'steed-carbajal',
    slug: 'steed-carbajal-gonzales',
    name: 'Steed Carbajal Gonzales',
    role: 'Consultor - Gestión de Proyectos, Tecnología y Calidad',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/steed-carbajal.jpg',
    email: 'steed.carbajal@soslegal.com.pe',
    linkedin: '#',
    tags: ['Gestión de Proyectos', 'Tecnología', 'Calidad'],
  },
  {
    id: 'ricardo-corcuera',
    slug: 'ricardo-cesar-corcuera-rodriguez',
    name: 'Ricardo César Corcuera Rodríguez',
    role: 'Consultor - Administración y Gestión de Salud',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/ricardo-corcuera.jpg',
    email: 'ricardo.corcuera@soslegal.com.pe',
    linkedin: '#',
    tags: ['Administración de Salud', 'Gestión de Salud', 'Políticas Sanitarias'],
  },
  {
    id: 'paul-concha',
    slug: 'paul-concha-revilla',
    name: 'Paul Concha Revilla',
    role: 'Consultor - Regulación, Transporte y Seguridad Vial',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/paul-concha.jpg',
    email: 'paul.concha@soslegal.com.pe',
    linkedin: '#',
    tags: ['Regulación', 'Transporte', 'Seguridad Vial'],
  },
  {
    id: 'boris-mendoza',
    slug: 'boris-mauricio-mendoza',
    name: 'Boris Mauricio Mendoza',
    role: 'Consultor - Ciencia Política y Participación Ciudadana',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/boris-mendoza.jpg',
    email: 'boris.mendoza@soslegal.com.pe',
    linkedin: '#',
    tags: ['Ciencia Política', 'Participación Ciudadana', 'Democracia'],
  },
  {
    id: 'andres-quispe',
    slug: 'andres-quispe-martinez',
    name: 'Andrés Quispe Martínez',
    role: 'Consultor - Desarrollo Social, Saneamiento y Políticas Públicas',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/andres-quispe.jpg',
    email: 'andres.quispe@soslegal.com.pe',
    linkedin: '#',
    tags: ['Desarrollo Social', 'Saneamiento', 'Políticas Públicas'],
  },
  {
    id: 'roberto-elguera',
    slug: 'roberto-elguera-yznaga',
    name: 'Roberto Elguera Yznaga',
    role: 'Consultor - Gestión Pública y Políticas Sociales',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/roberto-elguera.jpg',
    email: 'roberto.elguera@soslegal.com.pe',
    linkedin: '#',
    tags: ['Gestión Pública', 'Políticas Sociales', 'Desarrollo Social'],
  },
  {
    id: 'juan-velasco',
    slug: 'juan-velasco-barahona',
    name: 'Juan Velasco Barahona',
    role: 'Consultor - Derecho Penal y Litigación Oral',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/juan-velasco.jpg',
    email: 'juan.velasco@soslegal.com.pe',
    linkedin: '#',
    tags: ['Derecho Penal', 'Litigación Oral', 'Procedimiento Penal'],
  },
  {
    id: 'victor-martinez',
    slug: 'victor-martinez-alfaro',
    name: 'Víctor Martínez Alfaro',
    role: 'Consultor - Internacional, Inmobiliario, Sucesiones y Migración',
    shortRole: 'Consultor',
    type: 'consultor',
    image: '/images/team/victor-martinez.jpg',
    email: 'victor.martinez@soslegal.com.pe',
    linkedin: '#',
    tags: ['Internacional', 'Inmobiliario', 'Sucesiones', 'Migración'],
  },
];

// ============================================
// FUNCIONES AUXILIARES
// ============================================

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamData.find(member => member.slug === slug);
}

export function getTeamMembersByType(type: TeamMember['type']): TeamMember[] {
  return teamData.filter(member => member.type === type);
}

export function getFeaturedMembers(): TeamMember[] {
  return teamData.filter(member => member.featured);
}

export const getTeamByCategory = {
  direccion: teamData.filter(m => m.type === 'socio'),
  asociados: teamData.filter(m => m.type === 'asociado'),
  consultores: teamData.filter(m => m.type === 'consultor'),
};