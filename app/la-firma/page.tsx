import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Award, 
  Users, 
  Scale, 
  Target, 
  Eye, 
  BookOpen,
  Mail,
  Phone,
  MapPin,
  User,
  Briefcase,
  GraduationCap,
  BadgeCheck,
  Star,
  Building2,
  TrendingUp,
  Shield,
  FileText,
  Gavel,
  Landmark,
  Heart
} from 'lucide-react';
import { 
  FaFacebook, 
  FaXTwitter, 
  FaInstagram, 
  FaTiktok,
  FaLinkedin 
} from 'react-icons/fa6';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CONTACT_INFO } from '@/lib/constants';

// Datos del equipo
const teamData = {
  // A. Dirección y Socios
  direccion: [
    {
      name: 'Jenner Calderón Arteaga',
      role: 'Socio Fundador',
      type: 'socio',
      image: '',
      description: 'Fundador de SOSLEGAL con amplia experiencia en derecho público y asesoría legal estratégica.',
      tags: ['Derecho Público', 'Asesoría Estratégica', 'Gestión Legal']
    },
    {
      name: 'Juan Francisco Arana Chalco',
      role: 'Socio Director / Responsable del Área de Derecho Público',
      type: 'socio',
      image: '',
      registration: 'Reg. CAL N.° 32195',
      description: 'Abogado, candidato a Magíster en Ciencia Política y Gobierno, con más de 25 años de experiencia en derecho público, técnica legislativa, gestión parlamentaria, asuntos empresariales e investigación jurídica aplicada.',
      tags: ['Derecho público', 'Relaciones gubernamentales', 'Gestión pública', 'Investigación aplicada']
    },
    {
      name: 'Oscar Antonio Jiménez Gonzáles',
      role: 'Gerente Administrativo',
      type: 'socio',
      image: '',
      description: 'Licenciado en Educación - Especialista parlamentario. Profesional con amplia experiencia en gestión administrativa, documentación legislativa, investigación parlamentaria y organización de equipos, con trayectoria en el Congreso de la República desde 1988.',
      tags: ['Gestión administrativa', 'Investigación parlamentaria', 'Gestión pública', 'Documentación legislativa']
    }
  ],
  // B. Abogados Asociados
  asociados: [
    {
      name: 'Silvestre Saavedra Mejía',
      role: 'Socio - Asuntos Públicos y Derecho Empresarial',
      type: 'asociado',
      image: '',
      tags: ['Asuntos Públicos', 'Derecho Empresarial', 'Gestión Pública']
    },
    {
      name: 'Javier Villegas Guerrero',
      role: 'Abogado Asociado - Derecho Empresarial y Gestión Pública',
      type: 'asociado',
      image: '',
      tags: ['Derecho Empresarial', 'Gestión Pública', 'Asesoría Corporativa']
    },
    {
      name: 'Eduardo Mejía García',
      role: 'Abogado Asociado - Conciliador Extrajudicial',
      type: 'asociado',
      image: '',
      tags: ['Conciliación Extrajudicial', 'Mediación', 'Derecho Civil']
    },
    {
      name: 'María Isabel Morosini',
      role: 'Abogada Asociada - Derecho de Familia y Conciliaciones',
      type: 'asociado',
      image: '',
      tags: ['Derecho de Familia', 'Conciliaciones', 'Derecho Civil']
    },
    {
      name: 'Carlos Chisan Orihuela',
      role: 'Abogado Penalista - Investigación Criminal',
      type: 'asociado',
      image: '',
      tags: ['Derecho Penal', 'Investigación Criminal', 'Litigación Penal']
    },
    {
      name: 'Milton Ampudia Barrera',
      role: 'Abogado Asociado - Asesoría Empresarial',
      type: 'asociado',
      image: '',
      tags: ['Asesoría Empresarial', 'Derecho Corporativo', 'Gestión Legal']
    },
    {
      name: 'Adelita Luz Bernardo Manrique',
      role: 'Abogada Asociada - Derecho Tributario y Aduanero',
      type: 'asociado',
      image: '',
      tags: ['Derecho Tributario', 'Derecho Aduanero', 'Planificación Fiscal']
    },
    {
      name: 'Rubén Orellana Torpoco',
      role: 'Abogado Asociado - Derecho de la Salud y Arbitraje',
      type: 'asociado',
      image: '',
      tags: ['Derecho de la Salud', 'Arbitraje', 'Derecho Administrativo']
    }
  ],
  // C. Consultores
  consultores: [
    {
      name: 'Steed Carbajal Gonzales',
      role: 'Consultor - Gestión de Proyectos, Tecnología y Calidad',
      type: 'consultor',
      image: '',
      tags: ['Gestión de Proyectos', 'Tecnología', 'Calidad']
    },
    {
      name: 'Ricardo César Corcuera Rodríguez',
      role: 'Consultor - Administración y Gestión de Salud',
      type: 'consultor',
      image: '',
      tags: ['Administración de Salud', 'Gestión de Salud', 'Políticas Sanitarias']
    },
    {
      name: 'Paul Concha Revilla',
      role: 'Consultor - Regulación, Transporte y Seguridad Vial',
      type: 'consultor',
      image: '',
      tags: ['Regulación', 'Transporte', 'Seguridad Vial']
    },
    {
      name: 'Boris Mauricio Mendoza',
      role: 'Consultor - Ciencia Política y Participación Ciudadana',
      type: 'consultor',
      image: '',
      tags: ['Ciencia Política', 'Participación Ciudadana', 'Democracia']
    },
    {
      name: 'Andrés Quispe Martínez',
      role: 'Consultor - Desarrollo Social, Saneamiento y Políticas Públicas',
      type: 'consultor',
      image: '',
      tags: ['Desarrollo Social', 'Saneamiento', 'Políticas Públicas']
    },
    {
      name: 'Roberto Elguera Yznaga',
      role: 'Consultor - Gestión Pública y Políticas Sociales',
      type: 'consultor',
      image: '',
      tags: ['Gestión Pública', 'Políticas Sociales', 'Desarrollo Social']
    },
    {
      name: 'Juan Velasco Barahona',
      role: 'Consultor - Derecho Penal y Litigación Oral',
      type: 'consultor',
      image: '',
      tags: ['Derecho Penal', 'Litigación Oral', 'Procedimiento Penal']
    },
    {
      name: 'Víctor Martínez Alfaro',
      role: 'Consultor - Internacional, Inmobiliario, Sucesiones y Migración',
      type: 'consultor',
      image: '',
      tags: ['Internacional', 'Inmobiliario', 'Sucesiones', 'Migración']
    }
  ]
};

// Función para obtener el ícono según el rol
const getRoleIcon = (type: string) => {
  switch (type) {
    case 'socio':
      return <Star className="text-[#cfa36f]" size={20} />;
    case 'asociado':
      return <Briefcase className="text-[#aaaebc]" size={20} />;
    case 'consultor':
      return <TrendingUp className="text-[#cebba7]" size={20} />;
    default:
      return <User className="text-[#4a4a4a]" size={20} />;
  }
};

// Función para obtener el color del badge según el tipo
const getTagColor = (type: string) => {
  switch (type) {
    case 'socio':
      return 'bg-[#cfa36f]/10 text-[#cfa36f] border-[#cfa36f]/20';
    case 'asociado':
      return 'bg-[#aaaebc]/10 text-[#aaaebc] border-[#aaaebc]/20';
    case 'consultor':
      return 'bg-[#cebba7]/10 text-[#cebba7] border-[#cebba7]/20';
    default:
      return 'bg-gray-100 text-gray-600 border-gray-200';
  }
};

export default function LaFirmaPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-[#f5f2ed] border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a]">
              <span className="text-[#cfa36f]">SOSLEGAL</span> Think Tank
            </h1>
            <p className="text-lg text-[#4a4a4a] mt-4">
              Plataforma de conocimiento técnico sobre gestión pública, regulación, economía y transformación digital en el Perú
            </p>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 border border-[#d4c9bc]/30 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center mb-4">
                <Target className="text-[#cfa36f]" size={24} />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-3">Misión</h2>
              <p className="text-[#4a4a4a] leading-relaxed">
                Generar conocimiento técnico independiente y propuestas de política pública basadas en evidencia, 
                contribuyendo a la modernización del Estado y al desarrollo del Perú.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-[#d4c9bc]/30 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center mb-4">
                <Eye className="text-[#cfa36f]" size={24} />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-3">Visión</h2>
              <p className="text-[#4a4a4a] leading-relaxed">
                Ser el referente en análisis técnico y propositivo para la transformación del Estado peruano, 
                incidiendo en políticas públicas basadas en datos y evidencia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dirección y Socios */}
      <section className="py-16 bg-[#f5f2ed]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">Dirección y Socios</h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {teamData.direccion.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-[#d4c9bc]/30 shadow-sm hover:shadow-md transition-all card-hover">
                <div className="flex items-start gap-4">
                  <Avatar className="w-16 h-16 ring-4 ring-[#f5f2ed] flex-shrink-0">
                    <AvatarImage src={member.image || ''} alt={member.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-xl font-bold">
                      {member.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-bold text-[#1a1a1a]">{member.name}</h3>
                    <p className="text-sm text-[#cfa36f] font-medium">{member.role}</p>
                    {member.registration && (
                      <p className="text-xs text-[#aaaebc] mt-0.5">{member.registration}</p>
                    )}
                    <div className="flex items-center gap-1 mt-1">
                      {getRoleIcon('socio')}
                      <span className="text-xs text-[#4a4a4a]">Socio</span>
                    </div>
                  </div>
                </div>
                {member.description && (
                  <p className="text-sm text-[#4a4a4a] mt-4 leading-relaxed">
                    {member.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 mt-3">
                  {member.tags.map((tag, i) => (
                    <Badge key={i} className={`${getTagColor('socio')} border text-xs`}>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Abogados Asociados */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">Abogados Asociados</h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {teamData.asociados.map((member, index) => (
              <div key={index} className="bg-[#f5f2ed] rounded-lg p-4 border border-[#d4c9bc]/20 hover:border-[#cfa36f]/30 transition-all card-hover">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 ring-2 ring-white flex-shrink-0">
                    <AvatarImage src={member.image || ''} alt={member.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#aaaebc] to-[#8e92a0] text-white text-sm font-bold">
                      {member.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-[#1a1a1a] truncate">{member.name}</h3>
                    <p className="text-xs text-[#4a4a4a] truncate">{member.role}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {member.tags.map((tag, i) => (
                    <Badge key={i} className={`${getTagColor('asociado')} border text-[10px]`}>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultores */}
      <section className="py-16 bg-[#f5f2ed]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">Consultores</h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {teamData.consultores.map((member, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-[#d4c9bc]/20 hover:border-[#cfa36f]/30 transition-all card-hover">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 ring-2 ring-[#f5f2ed] flex-shrink-0">
                    <AvatarImage src={member.image || ''} alt={member.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#cebba7] to-[#b8a08a] text-white text-sm font-bold">
                      {member.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-[#1a1a1a] truncate">{member.name}</h3>
                    <p className="text-xs text-[#4a4a4a] truncate">{member.role}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {member.tags.map((tag, i) => (
                    <Badge key={i} className={`${getTagColor('consultor')} border text-[10px]`}>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">Nuestros Valores</h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Award,
                title: "Excelencia Técnica",
                description: "Rigor académico y técnico en todos nuestros análisis y publicaciones."
              },
              {
                icon: Scale,
                title: "Independencia",
                description: "Análisis libre de sesgos políticos o ideológicos, basado en evidencia."
              },
              {
                icon: Users,
                title: "Compromiso con el Perú",
                description: "Nuestro trabajo contribuye al desarrollo y modernización del país."
              }
            ].map((value, index) => (
              <div key={index} className="bg-[#f5f2ed] rounded-xl p-8 border border-[#d4c9bc]/30 shadow-sm hover:shadow-md transition-all text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#cfa36f]/10 to-[#b8925e]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-[#cfa36f]" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#1a1a1a]">{value.title}</h3>
                <p className="text-[#4a4a4a]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-16 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold mb-6">Contacto</h2>
            <div className="w-16 h-1 bg-[#cfa36f] mx-auto mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a 
                href={`https://wa.me/${CONTACT_INFO.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:border-[#cfa36f]/30 transition-all hover:scale-105"
              >
                <Phone className="text-[#cfa36f] mx-auto mb-2" size={24} />
                <p className="text-sm">{CONTACT_INFO.phone}</p>
              </a>
              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:border-[#cfa36f]/30 transition-all hover:scale-105"
              >
                <Mail className="text-[#cfa36f] mx-auto mb-2" size={24} />
                <p className="text-sm">{CONTACT_INFO.email}</p>
              </a>
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:border-[#cfa36f]/30 transition-all hover:scale-105">
                <MapPin className="text-[#cfa36f] mx-auto mb-2" size={24} />
                <p className="text-sm">{CONTACT_INFO.address}</p>
              </div>
            </div>

            {/* Redes sociales */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-sm text-[#aaaebc] mb-4">Síguenos en redes sociales</p>
              <div className="flex justify-center gap-4">
                <Link 
                  href={CONTACT_INFO.social.facebook} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#aaaebc] hover:text-[#cfa36f] transition-all hover:scale-110"
                >
                  <FaFacebook size={24} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.twitter} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#aaaebc] hover:text-[#cfa36f] transition-all hover:scale-110"
                >
                  <FaXTwitter size={24} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.instagram} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#aaaebc] hover:text-[#cfa36f] transition-all hover:scale-110"
                >
                  <FaInstagram size={24} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.tiktok} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#aaaebc] hover:text-[#cfa36f] transition-all hover:scale-110"
                >
                  <FaTiktok size={24} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.linkedin} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#aaaebc] hover:text-[#cfa36f] transition-all hover:scale-110"
                >
                  <FaLinkedin size={24} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}