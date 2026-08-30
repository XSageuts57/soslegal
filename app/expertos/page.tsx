'use client';

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight, User } from 'lucide-react';

// Datos de ejemplo
const experts = [
  {
    id: 1,
    name: "Dr. Carlos Mendoza",
    specialization: "Gobierno Digital & Telecomunicaciones",
    bio: "PhD en Administración Pública con 15 años de experiencia en transformación digital del Estado.",
    avatar: "/images/experts/carlos-mendoza.jpg",
    publications: 12,
    area: "Transformación Digital"
  },
  {
    id: 2,
    name: "Dra. Ana Torres",
    specialization: "Derecho Administrativo & Regulación",
    bio: "Magíster en Derecho Regulatorio. Especialista en contratación pública y gestión del riesgo legal.",
    avatar: "/images/experts/ana-torres.jpg",
    publications: 8,
    area: "Regulación"
  },
  {
    id: 3,
    name: "Dr. Javier Prado",
    specialization: "Políticas Públicas & Gestión",
    bio: "Doctor en Ciencias Políticas con enfoque en evaluación de políticas públicas y gestión por resultados.",
    avatar: "/images/experts/javier-prado.jpg",
    publications: 15,
    area: "Gestión Pública"
  },
  {
    id: 4,
    name: "Mg. Lucía Méndez",
    specialization: "Economía & Inversión Pública",
    bio: "Magíster en Economía Pública. Experta en análisis de inversiones y proyectos de desarrollo.",
    avatar: "/images/experts/lucia-mendez.jpg",
    publications: 6,
    area: "Economía"
  }
];

const areas = ['Todos', 'Transformación Digital', 'Regulación', 'Gestión Pública', 'Economía'];

export default function ExpertosPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [areaFilter, setAreaFilter] = useState('Todos');

  const filteredExperts = experts.filter(expert => {
    const matchSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        expert.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchArea = areaFilter === 'Todos' || expert.area === areaFilter;
    return matchSearch && matchArea;
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-[#f5f2ed] border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center">
                <User className="text-[#cfa36f]" size={24} />
              </div>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a]">
              Red de <span className="text-[#cfa36f]">Expertos</span> SOSLEGAL
            </h1>
            <p className="text-lg text-[#4a4a4a] mt-4">
              Equipo multidisciplinario comprometido con el análisis técnico y la generación de conocimiento
            </p>
          </div>
        </div>
      </section>

      {/* Filtros y búsqueda */}
      <section className="py-8 border-b border-[#d4c9bc]/30 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4a4a4a]" size={18} />
              <Input
                type="text"
                placeholder="Buscar experto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#f5f2ed] border-[#d4c9bc]/50 focus:border-[#cfa36f]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {areas.map((area) => (
                <button
                  key={area}
                  onClick={() => setAreaFilter(area)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    areaFilter === area 
                      ? 'bg-[#cfa36f] text-white' 
                      : 'bg-[#f5f2ed] text-[#4a4a4a] hover:bg-[#cfa36f]/10'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid de expertos */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {filteredExperts.map((expert) => (
              <div 
                key={expert.id} 
                className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 card-hover flex items-start gap-4"
              >
                <Avatar className="w-16 h-16 ring-4 ring-[#f5f2ed] group-hover:ring-[#cfa36f]/30 transition-all duration-300 flex-shrink-0">
                  <AvatarImage src={expert.avatar} alt={expert.name} />
                  <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-xl font-bold">
                    {expert.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-lg font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                    {expert.name}
                  </h3>
                  <p className="text-sm text-[#cfa36f] font-medium">{expert.specialization}</p>
                  <p className="text-sm text-[#4a4a4a] mt-1">{expert.bio}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-[#aaaebc]">
                    <span>{expert.publications} publicaciones</span>
                    <span>•</span>
                    <span>{expert.area}</span>
                  </div>
                  <Link 
                    href={`/expertos/${expert.id}`} 
                    className="inline-flex items-center gap-1 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm mt-2 group-hover:gap-2 transition-all"
                  >
                    Ver publicaciones del autor <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredExperts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#4a4a4a]">No se encontraron expertos con los filtros seleccionados</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}