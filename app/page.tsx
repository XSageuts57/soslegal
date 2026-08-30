/* eslint-disable react/no-unescaped-entities */
'use client';

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  Star,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronRight
} from 'lucide-react';
import { useState, useRef } from 'react';
import { ObservatorioGrid } from '@/components/observatorio/ObservatorioGrid';
import { EstadoInteligenteBanner } from '@/components/estado-inteligente/EstadoInteligenteBanner';
import { BlogFeatured } from '@/components/blog/BlogFeatured';
import { EnfoqueTecnico } from '@/components/enfoque/EnfoqueTecnico';
import { RadarLegislativo } from '@/components/sections/RadarLegislativo';
import { ExpertsPreview } from '@/components/sections/ExpertsPreview';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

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
          </video>
          {/* Overlay oscuro elegante */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a]/85 via-[#1a1a1a]/70 to-[#cfa36f]/25"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/95 via-transparent to-transparent"></div>
        </div>

        {/* Controles del video */}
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
          <div className="max-w-5xl mx-auto animate-fade-in-up">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
                <Image
                  src="/images/logososlegal.png"
                  alt="SOSLEGAL - Think Tank"
                  fill
                  className="object-contain brightness-0 invert drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </div>

            {/* Sello de calidad */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 mb-8 hover:bg-white/20 transition-all">
              <Star className="text-[#cfa36f]" size={18} fill="#cfa36f" />
              <span className="text-sm font-medium text-white">Plataforma de conocimiento técnico</span>
            </div>

            {/* Título principal */}
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              <span className="text-[#cfa36f]">Análisis para decidir:</span>
              <br />
              <span className="text-3xl md:text-4xl lg:text-5xl text-white/90">
                Derecho, Estado y Políticas Públicas
              </span>
            </h1>
            
            {/* Subtítulo */}
            <p className="text-lg md:text-xl lg:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-10">
              Plataforma de conocimiento técnico sobre gestión pública, regulación, 
              economía y transformación digital en el Perú.
            </p>
            
            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="#observatorio" 
                className="group relative bg-[#cfa36f] hover:bg-[#b8925e] text-white px-8 md:px-10 py-4 rounded-md transition-all duration-300 font-medium inline-flex items-center gap-2 shadow-2xl hover:shadow-[#cfa36f]/30 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explorar Observatorio
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#cfa36f] to-[#b8925e] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
              <Link 
                href="/estado-inteligente" 
                className="group relative bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 md:px-10 py-4 rounded-md transition-all duration-300 border border-white/30 hover:border-[#cfa36f]/50 font-medium inline-flex items-center gap-2 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Proyecto Estado Inteligente
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            </div>
          </div>

          {/* Stats con enfoque técnico */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 max-w-4xl mx-auto">
            {[
              { number: "20+", label: "Años de experiencia" },
              { number: "150+", label: "Publicaciones técnicas" },
              { number: "50+", label: "Expertos colaboradores" },
              { number: "12+", label: "Áreas de análisis" }
            ].map((stat, index) => (
              <div key={index} className="group bg-white/5 backdrop-blur-md rounded-lg p-4 md:p-6 text-center border border-white/10 hover:bg-white/10 transition-all hover:scale-105 hover:border-[#cfa36f]/30">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#cfa36f] group-hover:text-white transition-colors">{stat.number}</p>
                <p className="text-xs md:text-sm text-white/70 group-hover:text-white/90 transition-colors">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2 hover:border-[#cfa36f] transition-all group cursor-pointer">
            <div className="w-1.5 h-3 bg-[#cfa36f] rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN 1: OBSERVATORIO GRID ===== */}
      <div id="observatorio">
        <ObservatorioGrid />
      </div>

      {/* ===== SECCIÓN 2: ESTADO INTELIGENTE BANNER ===== */}
      <EstadoInteligenteBanner />

      {/* ===== SECCIÓN 3: RADAR LEGISLATIVO Y COYUNTURA (NUEVA) ===== */}
      <RadarLegislativo />

      {/* ===== SECCIÓN 4: BLOG FEATURED ===== */}
      <BlogFeatured />

      {/* ===== SECCIÓN 5: RED DE EXPERTOS (NUEVA) ===== */}
      <ExpertsPreview />

      {/* ===== SECCIÓN 6: ENFOQUE TÉCNICO ===== */}
      <EnfoqueTecnico />

      {/* ===== SECCIÓN 7: CTA CON FORMULARIO DE SUSCRIPCIÓN ===== */}
      <section className="relative py-24 bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#aaaebc] rounded-full blur-3xl"></div>
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent"></div>
        
        <div className="relative container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              ¿Quieres estar al día?
            </h2>
            <p className="text-lg text-[#aaaebc] leading-relaxed mb-8">
              Suscríbete a nuestra Agenda Pública y recibe análisis técnico, briefs ejecutivos 
              y radar legislativo directamente en tu correo.
            </p>

            {/* Formulario de suscripción */}
            <form className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Tu correo electrónico"
                    className="w-full bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-[#aaaebc] focus:border-[#cfa36f] focus:ring-[#cfa36f]/30"
                    required
                  />
                </div>
                <Button 
                  type="submit"
                  className="bg-[#cfa36f] hover:bg-[#b8925e] text-white px-8 py-6 rounded-md transition-all hover:scale-105 font-medium shadow-lg hover:shadow-[#cfa36f]/30 whitespace-nowrap"
                >
                  Suscribirme a la Agenda Pública
                </Button>
              </div>

              {/* Checkbox de políticas de privacidad */}
              <div className="flex items-start gap-3 justify-center">
                <Checkbox 
                  id="privacy-policy" 
                  className="border-white/30 data-[state=checked]:bg-[#cfa36f] data-[state=checked]:border-[#cfa36f] mt-0.5"
                  required
                />
                <label 
                  htmlFor="privacy-policy" 
                  className="text-sm text-[#aaaebc] text-left cursor-pointer"
                >
                  Acepto la{' '}
                  <Link href="/politica-privacidad" className="text-[#cfa36f] hover:underline transition-colors">
                    Política de Privacidad
                  </Link>
                  {' '}y deseo recibir comunicaciones de SOSLEGAL.
                </label>
              </div>

              {/* Mensaje de confirmación (opcional) */}
              <p className="text-xs text-[#aaaebc]/60 mt-2">
                Puedes cancelar tu suscripción en cualquier momento.
              </p>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}