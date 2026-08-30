'use client';

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { 
  Landmark, Scale, Cpu, TrendingUp, FileText, Search, ArrowRight 
} from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

const ejes = [
  {
    slug: 'estado-gestion-publica',
    icon: Landmark,
    title: 'Estado y Gestión Pública',
    description: 'Análisis técnico sobre la modernización del Estado, reforma del servicio civil, descentralización y gestión pública basada en resultados.',
    color: 'from-[#cfa36f] to-[#b8925e]'
  },
  {
    slug: 'congreso-sistema-politico',
    icon: Scale,
    title: 'Congreso y Sistema Político',
    description: 'Estudio del marco normativo, dinámicas legislativas, equilibrio de poderes y reformas políticas para fortalecer la democracia.',
    color: 'from-[#aaaebc] to-[#8e92a0]'
  },
  {
    slug: 'tecnologia-digital',
    icon: Cpu,
    title: 'Tecnología y Transformación Digital',
    description: 'Gobierno digital, interoperabilidad, ciberseguridad, inteligencia artificial y el impacto tecnológico en la gestión pública.',
    color: 'from-[#cebba7] to-[#b8a08a]'
  },
  {
    slug: 'economia-inversion',
    icon: TrendingUp,
    title: 'Economía e Inversión',
    description: 'Políticas económicas, clima de inversión, regulación financiera, infraestructura y desarrollo sostenible.',
    color: 'from-[#cfa36f] to-[#b8925e]'
  },
  {
    slug: 'derecho-regulacion',
    icon: FileText,
    title: 'Derecho y Regulación',
    description: 'Análisis de marcos regulatorios, derecho administrativo, contratación pública y actualización normativa.',
    color: 'from-[#aaaebc] to-[#8e92a0]'
  }
];

export default function ObservatorioPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEjes = ejes.filter(eje =>
    eje.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    eje.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      {/* Hero del Observatorio */}
      <section className="py-16 bg-[#f5f2ed] border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a]">
              Observatorio <span className="text-[#cfa36f]">SOSLEGAL</span>
            </h1>
            <p className="text-lg text-[#4a4a4a] mt-4">
              Cinco ejes estratégicos para el análisis técnico de políticas públicas y regulación en el Perú
            </p>
            
            {/* Buscador */}
            <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4a4a4a]" size={20} />
              <Input
                type="text"
                placeholder="Buscar por tema o palabra clave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 py-6 bg-white border-[#d4c9bc]/50 focus:border-[#cfa36f] focus:ring-[#cfa36f]/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Ejes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEjes.map((eje) => (
              <Link 
                key={eje.slug}
                href={`/observatorio/${eje.slug}`}
                className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 card-hover relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${eje.color} group-hover:h-1.5 transition-all duration-300`}></div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <eje.icon className="text-[#cfa36f] group-hover:text-[#b8925e] transition-colors" size={24} />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                  {eje.title}
                </h3>
                <p className="text-[#4a4a4a] text-sm leading-relaxed mt-2">
                  {eje.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm group-hover:gap-2 transition-all">
                  Ver análisis <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

            {filteredEjes.length === 0 && (
            <div className="text-center py-12">
                <p className="text-[#4a4a4a]">No se encontraron resultados para &ldquo;{searchTerm}&rdquo;</p>
            </div>
            )}
        </div>
      </section>
    </Layout>
  );
}