import Link from 'next/link';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, User } from 'lucide-react';

// Definir tipo para expertos
interface Expert {
  id: number;
  name: string;
  specialization: string;
  avatar: string;
  publications: number;
  bio?: string;
}

// Datos de ejemplo
const experts: Expert[] = [
  {
    id: 1,
    name: "Dr. Carlos Mendoza",
    specialization: "Gobierno Digital & Telecomunicaciones",
    avatar: "/images/experts/carlos-mendoza.jpg",
    publications: 12
  },
  {
    id: 2,
    name: "Dra. Ana Torres",
    specialization: "Derecho Administrativo & Regulación",
    avatar: "/images/experts/ana-torres.jpg",
    publications: 8
  },
  {
    id: 3,
    name: "Dr. Javier Prado",
    specialization: "Políticas Públicas & Gestión",
    avatar: "/images/experts/javier-prado.jpg",
    publications: 15
  },
  {
    id: 4,
    name: "Mg. Lucía Méndez",
    specialization: "Economía & Inversión Pública",
    avatar: "/images/experts/lucia-mendez.jpg",
    publications: 6
  }
];

export function ExpertsPreview() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4">
        {/* Encabezado de sección */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Equipo</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
            Red de Expertos <span className="text-[#cfa36f]">SOSLEGAL</span>
          </h2>
          <div className="divider-line mx-auto"></div>
          <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
            Especialistas multidisciplinarios comprometidos con el análisis técnico y la generación de conocimiento
          </p>
        </div>

        {/* Grid de expertos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {experts.map((expert) => (
            <div 
              key={expert.id} 
              className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 text-center card-hover"
            >
              {/* Avatar */}
              <div className="flex justify-center mb-4">
                <Avatar className="w-24 h-24 ring-4 ring-[#f5f2ed] group-hover:ring-[#cfa36f]/30 transition-all duration-300">
                  <AvatarImage src={expert.avatar} alt={expert.name} />
                  <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-2xl font-bold">
                    {expert.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Información */}
              <h3 className="font-serif text-lg font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                {expert.name}
              </h3>
              <p className="text-sm text-[#4a4a4a] mt-1 leading-relaxed">
                {expert.specialization}
              </p>
              <p className="text-xs text-[#aaaebc] mt-2">
                {expert.publications} publicaciones
              </p>

              {/* Enlace */}
              <Link 
                href={`/expertos/${expert.id}`} 
                className="inline-flex items-center gap-1 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm mt-4 group-hover:gap-2 transition-all"
              >
                Ver publicaciones del autor <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        {/* Botón central */}
        <div className="text-center mt-10">
          <Link 
            href="/expertos" 
            className="inline-flex items-center gap-2 bg-[#f5f2ed] hover:bg-[#cfa36f] text-[#1a1a1a] hover:text-white px-8 py-3.5 rounded-md transition-all duration-300 border border-[#d4c9bc] hover:border-[#cfa36f] hover:shadow-lg hover:scale-105 font-medium group"
          >
            <User size={18} />
            <span>Conocer a todo el equipo de expertos</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}