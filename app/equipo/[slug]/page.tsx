// app/equipo/[slug]/page.tsx
import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Award, 
  Clock, 
  FileText, 
  Briefcase,
  GraduationCap,
  BookOpen,
  Quote,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { 
  FaLinkedin, 
  FaFacebook, 
  FaInstagram, 
  FaYoutube, 
  FaTiktok 
} from 'react-icons/fa6';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getTeamMemberBySlug, teamData } from '@/lib/team-data';

// ============================================
// FUNCIONES AUXILIARES
// ============================================

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'socio': return 'Socio';
    case 'asociado': return 'Abogado Asociado';
    case 'consultor': return 'Consultor';
    default: return type;
  }
};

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

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'award': return <Award size={24} />;
    case 'clock': return <Clock size={24} />;
    case 'file-text': return <FileText size={24} />;
    case 'briefcase': return <Briefcase size={24} />;
    default: return <Award size={24} />;
  }
};

// ============================================
// PÁGINA DE PERFIL
// ✅ CORREGIDO para Next.js 15+ (params es Promise)
// ============================================

export default async function TeamMemberPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  // Miembros relacionados (mismo tipo, excluyendo al actual)
  const relatedMembers = teamData
    .filter(m => m.type === member.type && m.id !== member.id)
    .slice(0, 3);

  return (
    <Layout>
      {/* ===== HERO DEL PERFIL ===== */}
      <section className="relative bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent"></div>

        <div className="relative container mx-auto px-4 py-16">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-[#aaaebc] mb-8">
            <Link href="/" className="hover:text-[#cfa36f] transition-colors">Inicio</Link>
            <span>/</span>
            <Link href="/la-firma" className="hover:text-[#cfa36f] transition-colors">La Firma</Link>
            <span>/</span>
            <span className="text-white">{member.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Avatar y foto */}
            <div className="lg:col-span-1 flex justify-center lg:justify-start">
              <div className="relative">
                <Avatar className="w-64 h-64 ring-8 ring-white/10">
                  <AvatarImage src={member.image || ''} alt={member.name} />
                  <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-7xl font-bold">
                    {member.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {/* Badge de tipo */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                  <Badge className={`${getTagColor(member.type)} border px-4 py-1.5 text-sm font-semibold`}>
                    {getTypeLabel(member.type)}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Información principal */}
            <div className="lg:col-span-2 text-white">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-2">
                {member.name}
              </h1>
              {member.registration && (
                <p className="text-[#cfa36f] font-medium text-lg mb-2">{member.registration}</p>
              )}
              <p className="text-xl text-[#aaaebc] mb-6">{member.role}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {member.tags.map((tag, i) => (
                  <Badge key={i} className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Bio */}
              {member.bio && (
                <p className="text-lg text-[#aaaebc] leading-relaxed mb-6">
                  {member.bio}
                </p>
              )}

              {/* Contacto */}
              <div className="flex flex-wrap gap-4">
                <a 
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-3 rounded-md transition-all hover:scale-105 font-medium"
                >
                  <Mail size={18} />
                  Contactar
                </a>
                {member.phone && (
                  <a 
                    href={`https://wa.me/${member.phone.replace(/\s/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-md transition-all hover:scale-105 font-medium border border-white/20"
                  >
                    <Phone size={18} />
                    WhatsApp
                  </a>
                )}
              </div>

              {/* Redes sociales */}
              <div className="flex gap-3 mt-6">
                {member.linkedin && member.linkedin !== '#' && (
                  <a 
                    href={member.linkedin} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#0077b5] transition-all hover:scale-110"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={20} />
                  </a>
                )}
                {member.facebook && (
                  <a 
                    href={member.facebook} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#1877f2] transition-all hover:scale-110"
                    aria-label="Facebook"
                  >
                    <FaFacebook size={20} />
                  </a>
                )}
                {member.instagram && (
                  <a 
                    href={member.instagram} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#e4405f] transition-all hover:scale-110"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={20} />
                  </a>
                )}
                {member.youtube && (
                  <a 
                    href={member.youtube} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#ff0000] transition-all hover:scale-110"
                    aria-label="YouTube"
                  >
                    <FaYoutube size={20} />
                  </a>
                )}
                {member.tiktok && (
                  <a 
                    href={member.tiktok} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#000000] transition-all hover:scale-110"
                    aria-label="TikTok"
                  >
                    <FaTiktok size={20} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HIGHLIGHTS ===== */}
      {member.profile?.highlights && (
        <section className="py-12 bg-white border-b border-[#d4c9bc]/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {member.profile.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-4 bg-[#f5f2ed] rounded-xl p-6 border border-[#d4c9bc]/30">
                  <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center flex-shrink-0 text-[#cfa36f]">
                    {getIcon(highlight.icon)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#cfa36f] uppercase tracking-wider">{highlight.label}</p>
                    <p className="text-sm font-medium text-[#1a1a1a] mt-0.5">{highlight.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== ESTADÍSTICAS ===== */}
      {member.profile?.stats && (
        <section className="py-12 bg-[#f5f2ed]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {member.profile.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-4xl font-bold text-[#cfa36f]">{stat.value}</p>
                  <p className="text-sm text-[#4a4a4a] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== ÁREAS DE ESPECIALIZACIÓN ===== */}
      {member.profile?.specializations && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Práctica profesional</span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a] mt-2">
                  Áreas de especialización
                </h2>
                <div className="divider-line mx-auto"></div>
                <p className="text-lg text-[#4a4a4a] mt-4">
                  {member.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {member.profile.specializations.map((spec, index) => (
                  <div key={index} className="group bg-[#f5f2ed] rounded-xl p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all card-hover">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl font-serif font-bold text-[#cfa36f]/40 group-hover:text-[#cfa36f] transition-colors">
                        {spec.number}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors mb-1">
                          {spec.title}
                        </h3>
                        <p className="text-sm text-[#4a4a4a] leading-relaxed">
                          {spec.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== CITA ===== */}
      {member.profile?.quote && (
        <section className="py-16 bg-[#1a1a1a]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center relative">
              <Quote className="text-[#cfa36f]/20 absolute -top-6 left-0" size={64} />
              <p className="font-serif text-2xl md:text-3xl text-white italic leading-relaxed">
                &ldquo;{member.profile.quote}&rdquo;
              </p>
              <p className="text-[#cfa36f] font-medium mt-4">— {member.name}</p>
            </div>
          </div>
        </section>
      )}

      {/* ===== TRAYECTORIA Y FORMACIÓN ===== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Trayectoria */}
            {member.profile?.experience && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center">
                    <Briefcase className="text-[#cfa36f]" size={24} />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#1a1a1a]">
                    {member.profile.experience.title}
                  </h2>
                </div>
                <ul className="space-y-4">
                  {member.profile.experience.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-[#4a4a4a]">
                      <ChevronRight className="text-[#cfa36f] flex-shrink-0 mt-1" size={16} />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Formación */}
            {member.profile?.education && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center">
                    <GraduationCap className="text-[#cfa36f]" size={24} />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#1a1a1a]">
                    {member.profile.education.title}
                  </h2>
                </div>
                <ul className="space-y-4">
                  {member.profile.education.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-[#4a4a4a]">
                      <ChevronRight className="text-[#cfa36f] flex-shrink-0 mt-1" size={16} />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== PUBLICACIONES ===== */}
      {member.profile?.publications && (
        <section className="py-20 bg-[#f5f2ed]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center">
                  <BookOpen className="text-[#cfa36f]" size={24} />
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#1a1a1a]">
                  {member.profile.publications.title}
                </h2>
              </div>
              <ul className="space-y-4">
                {member.profile.publications.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 bg-white rounded-lg p-4 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all">
                    <ExternalLink className="text-[#cfa36f] flex-shrink-0 mt-1" size={16} />
                    <span className="text-[#4a4a4a] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ===== MIEMBROS RELACIONADOS ===== */}
      {relatedMembers.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">
                {getTypeLabel(member.type)}s
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mt-2">
                Otros {getTypeLabel(member.type)}s
              </h2>
              <div className="divider-line mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {relatedMembers.map((related) => (
                <Link 
                  key={related.id}
                  href={`/equipo/${related.slug}`}
                  className="group bg-[#f5f2ed] rounded-xl p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all card-hover text-center"
                >
                  <Avatar className="w-24 h-24 mx-auto mb-4 ring-4 ring-white group-hover:ring-[#cfa36f]/30 transition-all">
                    <AvatarImage src={related.image || ''} alt={related.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-2xl font-bold">
                      {related.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-serif text-lg font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                    {related.name}
                  </h3>
                  <p className="text-sm text-[#4a4a4a] mt-1">{related.shortRole}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-[#cfa36f] text-sm font-medium group-hover:gap-2 transition-all">
                    Ver perfil <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== CTA FINAL ===== */}
      <section className="py-16 bg-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            ¿Necesitas asesoría especializada?
          </h2>
          <p className="text-lg text-[#aaaebc] mb-8 max-w-2xl mx-auto">
            Nuestro equipo está listo para ayudarte con tus desafíos legales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`mailto:${member.email}`}
              className="inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-8 py-3 rounded-md transition-all hover:scale-105 font-medium"
            >
              <Mail size={18} />
              Contactar a {member.name.split(' ')[0]}
            </a>
            <Link 
              href="/la-firma"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-md transition-all hover:scale-105 font-medium border border-white/20"
            >
              <ArrowLeft size={18} />
              Volver al equipo
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}