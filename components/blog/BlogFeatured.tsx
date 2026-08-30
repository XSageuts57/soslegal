import Link from 'next/link';
import { Clock, ArrowRight, FileText, Download, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// Definir tipos para los posts
interface FeaturedPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  type: 'articulo' | 'brief' | 'informe';
  date: string;
  readTime: string;
  author: {
    name: string;
    specialization: string;
    avatar: string;
  };
  hasPDF?: boolean;
}

// Datos de ejemplo
const featuredPosts: FeaturedPost[] = [
  {
    id: 1,
    title: "Reforma del Estado: desafíos y oportunidades para la gestión pública peruana",
    excerpt: "Un análisis técnico de los principales cuellos de botella en la gestión pública y propuestas de reforma estructural basadas en evidencia.",
    category: "Estado y Gestión Pública",
    type: "articulo",
    date: "15 de agosto, 2024",
    readTime: "8 min",
    author: {
      name: "Dr. Carlos Mendoza",
      specialization: "Gestión Pública",
      avatar: "/images/avatars/carlos-mendoza.jpg"
    }
  },
  {
    id: 2,
    title: "Análisis del Proyecto de Ley N° 1234/2024: Reforma del Sistema Nacional de Inversión Pública",
    excerpt: "Resumen ejecutivo y análisis técnico de las implicancias y alcances del nuevo marco normativo para la inversión pública.",
    category: "Legislación",
    type: "brief",
    date: "10 de agosto, 2024",
    readTime: "5 min",
    hasPDF: true,
    author: {
      name: "Dra. Ana Torres",
      specialization: "Derecho Administrativo",
      avatar: "/images/avatars/ana-torres.jpg"
    }
  },
  {
    id: 3,
    title: "Informe Sectorial: Transformación Digital en el Ministerio de Educación",
    excerpt: "Evaluación del estado actual, avances y brechas en la implementación de la política de transformación digital en el sector educativo.",
    category: "Gobierno Digital",
    type: "informe",
    date: "5 de agosto, 2024",
    readTime: "12 min",
    author: {
      name: "Dr. Javier Prado",
      specialization: "Tecnología y Políticas Públicas",
      avatar: "/images/avatars/javier-prado.jpg"
    }
  }
];

// Mapeo de tipos a badges
const typeBadges: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  articulo: { label: 'Artículo Estratégico', variant: 'default' },
  brief: { label: 'Brief Ejecutivo', variant: 'secondary' },
  informe: { label: 'Informe', variant: 'outline' }
};

export function BlogFeatured() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div>
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Publicaciones</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
              Artículos y Briefs Destacados
            </h2>
            <div className="divider-line mt-2"></div>
          </div>
          <Link 
            href="/briefs" 
            className="group inline-flex items-center gap-2 bg-[#f5f2ed] hover:bg-[#cfa36f] text-[#1a1a1a] hover:text-white px-6 py-3 rounded-md transition-all duration-300 border border-[#d4c9bc] hover:border-[#cfa36f] hover:shadow-lg hover:scale-105"
          >
            <span>Ver todas las publicaciones</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article key={post.id} className="group bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 overflow-hidden card-hover flex flex-col">
              {/* Header de la tarjeta */}
              <div className="relative h-48 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-[#f5f2ed] to-[#cebba7] flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-[#1a1a1a]">
                    {post.category}
                  </span>
                </div>
                {/* Badge de tipo */}
                <div className="absolute top-3 left-3">
                  <Badge 
                    variant={typeBadges[post.type]?.variant || "default"} 
                    className="text-xs"
                  >
                    {typeBadges[post.type]?.label || post.type}
                  </Badge>
                </div>
                {/* Indicador de PDF */}
                {post.hasPDF && (
                  <div className="absolute top-3 right-3 bg-red-500/90 backdrop-blur-sm px-2 py-1 rounded-md text-white text-xs font-medium flex items-center gap-1">
                    <FileText size={12} />
                    <span>PDF</span>
                  </div>
                )}
              </div>
              
              {/* Contenido */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-[#f5f2ed] px-3 py-1 rounded-full text-xs font-medium text-[#1a1a1a] group-hover:bg-[#cfa36f] group-hover:text-white transition-colors">
                    {post.category}
                  </span>
                  <span className="text-sm text-[#4a4a4a]">{post.date}</span>
                </div>
                
                <Link href={`/blog/${post.id}`}>
                  <h3 className="font-serif text-xl font-bold mb-2 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </Link>
                
                <p className="text-[#4a4a4a] leading-relaxed mb-4 line-clamp-3 text-sm flex-grow">
                  {post.excerpt}
                </p>

                {/* Autor */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#f5f2ed]">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#cfa36f] to-[#b8925e] rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {post.author.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-[#1a1a1a] truncate">{post.author.name}</p>
                    <p className="text-xs text-[#4a4a4a] truncate">{post.author.specialization}</p>
                  </div>
                </div>

                {/* Footer de la tarjeta */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#f5f2ed]">
                  <div className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                    <Clock size={14} />
                    <span className="text-xs">{post.readTime}</span>
                  </div>
                  <Link 
                    href={`/blog/${post.id}`} 
                    className="inline-flex items-center gap-1 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm group-hover:gap-2 transition-all"
                  >
                    {post.hasPDF ? 'Descargar PDF' : 'Leer más'}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}