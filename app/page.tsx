/* eslint-disable react/no-unescaped-entities */
'use client';

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { 
  ArrowRight, 
  Award, 
  Users, 
  Briefcase, 
  Shield, 
  TrendingUp, 
  Scale,
  ChevronRight,
  Star,
  Clock,
  MessageCircle,
  Play,
  Pause,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

// Datos de ejemplo para artículos destacados
const featuredPosts = [
  {
    id: 1,
    title: "Nuevas reformas laborales en Perú 2024",
    excerpt: "Las últimas modificaciones a la ley laboral que todo empresario debe conocer para mantener su negocio al día.",
    category: "Derecho Laboral",
    date: "15 de agosto, 2024",
    readTime: "5 min",
    image: "/images/blog/laboral-2024.jpg"
  },
  {
    id: 2,
    title: "Guía práctica para la constitución de empresas",
    excerpt: "Pasos detallados y requisitos legales para formalizar tu negocio en el Perú de manera rápida y eficiente.",
    category: "Derecho Empresarial",
    date: "10 de agosto, 2024",
    readTime: "8 min",
    image: "/images/blog/empresas.jpg"
  }
];

// Datos para testimonios
const testimonials = [
  {
    name: "Carlos Mendoza",
    position: "CEO, Grupo Empresarial",
    text: 'SOSLEGAL nos ha brindado un asesoramiento excepcional. Su equipo es profesional, dedicado y siempre disponible para resolver nuestras consultas.',
    rating: 5
  },
  {
    name: "Ana Torres",
    position: "Gerente General, MYPE",
    text: 'Gracias a SOSLEGAL pudimos formalizar nuestra empresa sin complicaciones. Su conocimiento en derecho empresarial es invaluable.',
    rating: 5
  }
];

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <Layout>
      {/* ===== SECCIÓN HERO CON VIDEO ===== */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Video de fondo */}
        
        <div className="absolute inset-0 w-full h-full">
          
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="/images/hero-poster.jpg"
          >
            <source src="/videos/abogados.mp4" type="video/mp4" />
            {/* Fallback a imagen si el video no carga */}
          </video>
          {/* Overlay gradiente elegante */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a]/80 via-[#1a1a1a]/60 to-[#cfa36f]/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/90 via-transparent to-transparent"></div>
        </div>

        {/* Controles del video - elegantes y minimalistas */}
        <div className="absolute bottom-8 right-8 z-20 flex gap-2">
          <button
            onClick={togglePlay}
            className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full transition-all hover:scale-110 border border-white/20"
            aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button
            onClick={toggleMute}
            className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full transition-all hover:scale-110 border border-white/20"
            aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>

        {/* Contenido del Hero */}
        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            {/* Sello de calidad mejorado */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 mb-8 hover:bg-white/20 transition-all">
              <Star className="text-[#cfa36f]" size={18} fill="#cfa36f" />
              <span className="text-sm font-medium text-white">Firma legal con más de 20 años de experiencia</span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              <span className="text-[#cfa36f]">SOSLEGAL</span>
              <br />
              <span className="text-4xl md:text-5xl text-white/90">Excelencia en Asesoría Legal</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-10">
              Especialistas en derecho empresarial, laboral y tributario. 
              Soluciones estratégicas para tu negocio.
            </p>
            
            {/* Call to Actions - Botones modernos */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/contacto" 
                className="group relative bg-[#cfa36f] hover:bg-[#b8925e] text-white px-10 py-4 rounded-md transition-all duration-300 font-medium inline-flex items-center gap-2 shadow-2xl hover:shadow-[#cfa36f]/30 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Contáctanos
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#cfa36f] to-[#b8925e] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
              <Link 
                href="/servicios" 
                className="group relative bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-10 py-4 rounded-md transition-all duration-300 border border-white/30 hover:border-[#cfa36f]/50 font-medium inline-flex items-center gap-2 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Conoce más
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            </div>
          </div>

          {/* Stats con efecto glass mejorado */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 max-w-4xl mx-auto">
            {[
              { number: "20+", label: "Años de experiencia" },
              { number: "500+", label: "Casos exitosos" },
              { number: "10+", label: "Abogados expertos" },
              { number: "98%", label: "Satisfacción clientes" }
            ].map((stat, index) => (
              <div key={index} className="group bg-white/5 backdrop-blur-md rounded-lg p-4 md:p-6 text-center border border-white/10 hover:bg-white/10 transition-all hover:scale-105 hover:border-[#cfa36f]/30">
                <p className="text-3xl md:text-4xl font-bold text-[#cfa36f] group-hover:text-white transition-colors">{stat.number}</p>
                <p className="text-sm text-white/70 group-hover:text-white/90 transition-colors">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Indicador de scroll mejorado */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2 hover:border-[#cfa36f] transition-all group">
            <div className="w-1.5 h-3 bg-[#cfa36f] rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN DE SERVICIOS ===== */}
      <section className="py-24 bg-gradient-soft relative overflow-hidden">
        {/* Fondo decorativo */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Áreas de Práctica</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Servicios Legales Especializados
            </h2>
            <div className="divider-line mx-auto"></div>
            <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
              Ofrecemos asesoría integral en las principales áreas del derecho empresarial
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Briefcase,
                title: "Derecho Empresarial",
                description: "Constitución de empresas, contratos comerciales, fusiones y adquisiciones, y asesoría corporativa integral.",
                link: "/servicios/empresarial",
                color: "from-[#cfa36f] to-[#b8925e]"
              },
              {
                icon: Shield,
                title: "Derecho Laboral",
                description: "Asesoría en relaciones laborales, contratos de trabajo, cumplimiento normativo y defensa ante demandas.",
                link: "/servicios/laboral",
                color: "from-[#aaaebc] to-[#8e92a0]"
              },
              {
                icon: TrendingUp,
                title: "Derecho Tributario",
                description: "Planificación fiscal, cumplimiento tributario, defensa ante SUNAT y optimización de cargas fiscales.",
                link: "/servicios/tributario",
                color: "from-[#cebba7] to-[#b8a08a]"
              }
            ].map((service, index) => (
              <div key={index} className="group bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 p-8 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 card-hover relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} group-hover:h-1.5 transition-all duration-300`}></div>
                <div className="w-14 h-14 bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:shadow-lg">
                  <service.icon className="text-[#cfa36f] group-hover:text-[#b8925e] transition-colors" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">{service.title}</h3>
                <p className="text-[#4a4a4a] leading-relaxed mb-6">{service.description}</p>
                <Link 
                  href={service.link} 
                  className="inline-flex items-center gap-2 text-[#cfa36f] hover:text-[#b8925e] font-medium group-hover:gap-3 transition-all"
                >
                  Conocer más <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN DE ARTÍCULOS DESTACADOS ===== */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div>
              <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Blog</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
                Artículos Destacados
              </h2>
              <div className="divider-line mt-2"></div>
            </div>
            <Link 
              href="/blog" 
              className="group inline-flex items-center gap-2 bg-[#f5f2ed] hover:bg-[#cfa36f] text-[#1a1a1a] hover:text-white px-6 py-3 rounded-md transition-all duration-300 border border-[#d4c9bc] hover:border-[#cfa36f] hover:shadow-lg hover:scale-105"
            >
              <span>Ver todos los artículos</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <article key={post.id} className="group bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 overflow-hidden card-hover">
                <div className="relative h-64 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#f5f2ed] to-[#cebba7] flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                    <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-[#1a1a1a]">
                      {post.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-[#4a4a4a] flex items-center gap-1">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </div>
                  {/* Overlay con gradiente al hacer hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#cfa36f]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-[#f5f2ed] px-3 py-1 rounded-full text-xs font-medium text-[#1a1a1a] group-hover:bg-[#cfa36f] group-hover:text-white transition-colors">
                      {post.category}
                    </span>
                    <span className="text-sm text-[#4a4a4a]">{post.date}</span>
                  </div>
                  
                  <Link href={`/blog/${post.id}`}>
                    <h3 className="font-serif text-2xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>
                  
                  <p className="text-[#4a4a4a] leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <Link 
                    href={`/blog/${post.id}`} 
                    className="inline-flex items-center gap-2 text-[#cfa36f] hover:text-[#b8925e] font-medium group-hover:gap-3 transition-all"
                  >
                    Leer artículo completo <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN DE TESTIMONIOS ===== */}
      <section className="py-24 bg-[#f5f2ed] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Testimonios</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Lo que dicen nuestros clientes
            </h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 relative group">
                <div className="absolute -top-2 -left-2 text-6xl text-[#cfa36f]/20 font-serif group-hover:text-[#cfa36f]/30 transition-colors">&ldquo;</div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-[#cfa36f] group-hover:scale-110 transition-transform" size={18} fill="#cfa36f" />
                  ))}
                </div>
                <p className="text-[#4a4a4a] leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#cfa36f] to-[#b8925e] rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">{testimonial.name}</p>
                    <p className="text-sm text-[#4a4a4a]">{testimonial.position}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN DE VALORES ===== */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Valores</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Nuestro Compromiso
            </h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Excelencia Legal",
                description: "Soluciones de alta calidad con enfoque estratégico y personalizado para cada cliente."
              },
              {
                icon: Users,
                title: "Equipo Especializado",
                description: "Abogados con amplia experiencia y formación continua en sus áreas de práctica."
              },
              {
                icon: Scale,
                title: "Ética y Transparencia",
                description: "Actuamos con los más altos estándares éticos y total transparencia."
              }
            ].map((value, index) => (
              <div key={index} className="text-center group p-8 rounded-xl hover:bg-[#f5f2ed] transition-all duration-300 hover:shadow-lg border border-transparent hover:border-[#cfa36f]/20">
                <div className="w-20 h-20 bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform group-hover:shadow-lg">
                  <value.icon className="text-[#cfa36f] group-hover:text-[#b8925e] transition-colors" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">{value.title}</h3>
                <p className="text-[#4a4a4a] leading-relaxed group-hover:text-[#1a1a1a] transition-colors">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN CTA FINAL ===== */}
      <section className="relative py-24 bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#aaaebc] rounded-full blur-3xl"></div>
        </div>
        {/* Línea decorativa superior */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent"></div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              ¿Necesitas asesoría legal?
            </h2>
            <p className="text-xl text-[#aaaebc] leading-relaxed mb-10">
              Nuestro equipo de expertos está listo para ayudarte con tus desafíos legales.
              Agenda una consulta hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/contacto" 
                className="group relative bg-[#cfa36f] hover:bg-[#b8925e] text-white px-10 py-4 rounded-md transition-all duration-300 font-medium inline-flex items-center gap-2 shadow-2xl hover:shadow-[#cfa36f]/30 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Solicita una consulta
                  <MessageCircle className="group-hover:rotate-12 transition-transform" size={20} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#cfa36f] to-[#b8925e] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
              <Link 
                href="/servicios" 
                className="group relative bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-10 py-4 rounded-md transition-all duration-300 border border-white/20 hover:border-[#cfa36f]/50 font-medium inline-flex items-center gap-2 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explora nuestros servicios
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}