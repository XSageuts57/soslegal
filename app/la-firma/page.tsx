import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { 
  Award, 
  Users, 
  Scale, 
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Star,
  TrendingUp,
  ArrowRight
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
import { teamData, TeamMember, getTeamByCategory } from '@/lib/team-data';

// ============================================
// FUNCIONES AUXILIARES
// ============================================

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

const getRoleIcon = (type: string) => {
  switch (type) {
    case 'socio':
      return <Star className="text-[#cfa36f]" size={16} />;
    case 'asociado':
      return <Briefcase className="text-[#aaaebc]" size={16} />;
    case 'consultor':
      return <TrendingUp className="text-[#cebba7]" size={16} />;
    default:
      return null;
  }
};

// ============================================
// COMPONENTES DE TARJETAS
// ============================================

// Tarjeta para Socios (destacada, más grande)
// ✅ CORREGIDO: Iconos alineados sobre el borde inferior del avatar
function SocioCard({ member }: { member: TeamMember }) {
  return (
    <div className="relative group">
      {/* Link principal que cubre toda la tarjeta */}
      <Link 
        href={`/equipo/${member.slug}`}
        className="block bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 overflow-hidden card-hover"
      >
        {/* Imagen/Avatar grande */}
        <div className="relative h-72 bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/30 flex items-center justify-center overflow-hidden">
          <Avatar className="w-40 h-40 ring-8 ring-white/50 group-hover:ring-[#cfa36f]/30 transition-all duration-500 group-hover:scale-105">
            <AvatarImage src={member.image || ''} alt={member.name} />
            <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-5xl font-bold">
              {member.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          {/* Overlay con gradiente al hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

        {/* Información */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-2">
            {getRoleIcon(member.type)}
            <span className="text-xs font-semibold text-[#cfa36f] uppercase tracking-wider">
              {member.type === 'socio' ? 'Socio' : member.type === 'asociado' ? 'Asociado' : 'Consultor'}
            </span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
            {member.name}
          </h3>
          {member.registration && (
            <p className="text-xs text-[#aaaebc] mt-1">{member.registration}</p>
          )}
          <p className="text-sm text-[#cfa36f] font-medium mt-1">{member.role}</p>
          
          {member.description && (
            <p className="text-sm text-[#4a4a4a] mt-4 leading-relaxed line-clamp-4">
              {member.description}
            </p>
          )}

          <div className="flex flex-wrap gap-1.5 mt-4">
            {member.tags.map((tag, i) => (
              <Badge key={i} className={`${getTagColor(member.type)} border text-[10px] font-medium`}>
                {tag}
              </Badge>
            ))}
          </div>

          {/* Ver perfil */}
          <div className="mt-4 pt-4 border-t border-[#f5f2ed] flex items-center justify-between">
            <span className="text-xs text-[#aaaebc]">Ver perfil completo</span>
            <ArrowRight size={16} className="text-[#cfa36f] group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>

      {/* ✅ Iconos FUERA del <Link>, posicionados sobre el borde inferior del avatar */}
      {/* top-[220px] = 220px desde el top de la tarjeta (el avatar está centrado en h-72=288px) */}
      <div className="absolute top-[225px] left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 z-20 pointer-events-none group-hover:pointer-events-auto">
        <a 
          href={`mailto:${member.email}`} 
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-[#cfa36f] hover:text-white transition-all hover:scale-110 shadow-lg"
          title="Enviar correo"
        >
          <Mail size={16} />
        </a>
        <a 
          href={member.linkedin} 
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-[#0077b5] hover:text-white transition-all hover:scale-110 shadow-lg"
          title="LinkedIn"
        >
          <FaLinkedin size={16} />
        </a>
      </div>
    </div>
  );
}

// Tarjeta para Asociados y Consultores (compacta)
function MemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="relative group">
      <Link 
        href={`/equipo/${member.slug}`}
        className="block bg-white rounded-xl border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all duration-300 card-hover overflow-hidden"
      >
        <div className="flex items-center gap-4 p-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <Avatar className="w-16 h-16 ring-2 ring-[#f5f2ed] group-hover:ring-[#cfa36f]/30 transition-all">
              <AvatarImage src={member.image || ''} alt={member.name} />
              <AvatarFallback className={`text-white text-xl font-bold ${
                member.type === 'asociado' 
                  ? 'bg-gradient-to-br from-[#aaaebc] to-[#8e92a0]' 
                  : 'bg-gradient-to-br from-[#cebba7] to-[#b8a08a]'
              }`}>
                {member.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </div>
          
          {/* Información */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors truncate">
              {member.name}
            </h3>
            <p className="text-xs text-[#4a4a4a] truncate mt-0.5">{member.role}</p>
            
            {/* Indicador de perfil */}
            <div className="flex items-center gap-1 mt-2 text-[#cfa36f] text-xs opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Ver perfil</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="px-4 pb-4">
          <div className="flex flex-wrap gap-1">
            {member.tags.slice(0, 3).map((tag, i) => (
              <Badge key={i} className={`${getTagColor(member.type)} border text-[9px] font-medium`}>
                {tag}
              </Badge>
            ))}
            {member.tags.length > 3 && (
              <Badge className={`${getTagColor(member.type)} border text-[9px] font-medium`}>
                +{member.tags.length - 3}
              </Badge>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}

// ============================================
// PÁGINA PRINCIPAL
// ============================================

export default function LaFirmaPage() {
  const { direccion, asociados, consultores } = getTeamByCategory;

  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className="relative py-24 bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent"></div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-20 h-1 bg-[#cfa36f] mx-auto mb-6"></div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Nuestro <span className="text-[#cfa36f]">Equipo</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#aaaebc] leading-relaxed max-w-3xl mx-auto">
              Un equipo multidisciplinario de profesionales comprometidos con la excelencia técnica, 
              la independencia y el desarrollo del Perú.
            </p>
            <div className="flex justify-center gap-8 mt-10">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#cfa36f]">{teamData.length}</p>
                <p className="text-sm text-[#aaaebc] mt-1">Profesionales</p>
              </div>
              <div className="w-px bg-white/10"></div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#cfa36f]">25+</p>
                <p className="text-sm text-[#aaaebc] mt-1">Años de experiencia</p>
              </div>
              <div className="w-px bg-white/10"></div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#cfa36f]">12+</p>
                <p className="text-sm text-[#aaaebc] mt-1">Áreas de práctica</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DIRECCIÓN Y SOCIOS ===== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Liderazgo</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Dirección y Socios
            </h2>
            <div className="divider-line mx-auto"></div>
            <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
              Los líderes que guían nuestra visión y compromiso con la excelencia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {direccion.map((member) => (
              <SocioCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOGADOS ASOCIADOS ===== */}
      <section className="py-20 bg-[#f5f2ed]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Equipo Legal</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Abogados Asociados
            </h2>
            <div className="divider-line mx-auto"></div>
            <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
              Profesionales especializados en las principales áreas del derecho
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {asociados.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONSULTORES ===== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Red de Expertos</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Consultores
            </h2>
            <div className="divider-line mx-auto"></div>
            <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
              Especialistas que complementan nuestra capacidad técnica y multidisciplinaria
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {consultores.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALORES ===== */}
      <section className="py-20 bg-[#f5f2ed]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Nuestros Principios</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Valores Institucionales
            </h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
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
              <div key={index} className="bg-white rounded-xl p-8 border border-[#d4c9bc]/30 shadow-sm hover:shadow-xl transition-all text-center card-hover">
                <div className="w-16 h-16 bg-gradient-to-br from-[#cfa36f]/10 to-[#b8925e]/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <value.icon className="text-[#cfa36f]" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#1a1a1a]">{value.title}</h3>
                <p className="text-[#4a4a4a]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Contáctanos</h2>
            <div className="w-16 h-1 bg-[#cfa36f] mx-auto mb-8"></div>
            <p className="text-lg text-[#aaaebc] mb-10">
              Estamos disponibles para atender tus consultas y proyectos legales
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <a 
                href={`https://wa.me/${CONTACT_INFO.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#cfa36f]/40 transition-all hover:scale-105 group"
              >
                <Phone className="text-[#cfa36f] mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                <p className="text-sm font-medium">{CONTACT_INFO.phone}</p>
                <p className="text-xs text-[#aaaebc] mt-1">WhatsApp</p>
              </a>
              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#cfa36f]/40 transition-all hover:scale-105 group"
              >
                <Mail className="text-[#cfa36f] mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                <p className="text-sm font-medium">{CONTACT_INFO.email}</p>
                <p className="text-xs text-[#aaaebc] mt-1">Correo electrónico</p>
              </a>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#cfa36f]/40 transition-all hover:scale-105 group">
                <MapPin className="text-[#cfa36f] mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                <p className="text-sm font-medium">{CONTACT_INFO.address}</p>
                <p className="text-xs text-[#aaaebc] mt-1">Oficina central</p>
              </div>
            </div>

            {/* Redes sociales */}
            <div className="pt-8 border-t border-white/10">
              <p className="text-sm text-[#aaaebc] mb-4">Síguenos en redes sociales</p>
              <div className="flex justify-center gap-4">
                <Link 
                  href={CONTACT_INFO.social.facebook} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#aaaebc] hover:bg-[#cfa36f] hover:text-white transition-all hover:scale-110"
                >
                  <FaFacebook size={20} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.twitter} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#aaaebc] hover:bg-[#cfa36f] hover:text-white transition-all hover:scale-110"
                >
                  <FaXTwitter size={20} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.instagram} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#aaaebc] hover:bg-[#cfa36f] hover:text-white transition-all hover:scale-110"
                >
                  <FaInstagram size={20} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.tiktok} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#aaaebc] hover:bg-[#cfa36f] hover:text-white transition-all hover:scale-110"
                >
                  <FaTiktok size={20} />
                </Link>
                <Link 
                  href={CONTACT_INFO.social.linkedin} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#aaaebc] hover:bg-[#0077b5] hover:text-white transition-all hover:scale-110"
                >
                  <FaLinkedin size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}