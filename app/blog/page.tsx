import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { Calendar, User, Clock, Search, ArrowRight } from 'lucide-react';

// Datos de ejemplo para los posts
const posts = [
  {
    id: 1,
    title: "Nuevas reformas laborales en Perú 2024",
    excerpt: "Las últimas modificaciones a la ley laboral que todo empresario debe conocer para mantener su negocio al día.",
    date: "15 de agosto, 2024",
    author: "Dra. María Fernández",
    category: "Derecho Laboral",
    readTime: "5 min de lectura",
    image: "/images/blog/laboral-2024.jpg"
  },
  {
    id: 2,
    title: "Guía práctica para la constitución de empresas",
    excerpt: "Pasos detallados y requisitos legales para formalizar tu negocio en el Perú de manera rápida y eficiente.",
    date: "10 de agosto, 2024",
    author: "Dr. Carlos Mendoza",
    category: "Derecho Empresarial",
    readTime: "8 min de lectura",
    image: "/images/blog/empresas.jpg"
  },
  {
    id: 3,
    title: "Beneficios tributarios para MYPEs",
    excerpt: "Conoce los incentivos fiscales disponibles para micro y pequeñas empresas en el régimen actual.",
    date: "5 de agosto, 2024",
    author: "CPC. Ana Torres",
    category: "Derecho Tributario",
    readTime: "6 min de lectura",
    image: "/images/blog/tributario.jpg"
  }
];

export default function BlogPage() {
  return (
    <Layout>
      {/* Hero del blog - Más limpio y minimalista */}
      <section className="bg-[#f5f2ed] py-16 border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a]">
              Blog <span className="text-[#cfa36f]">SOSLEGAL</span>
            </h1>
            <p className="text-lg text-[#4a4a4a] mt-4">
              Análisis y perspectivas legales para tomar decisiones informadas
            </p>
            
            {/* Buscador minimalista */}
            <div className="relative max-w-xl mx-auto mt-8">
              <input
                type="text"
                placeholder="Buscar artículos..."
                className="w-full px-6 py-3 pl-12 rounded-lg bg-white border border-[#d4c9bc]/50 focus:outline-none focus:ring-2 focus:ring-[#cfa36f]/50 focus:border-transparent text-[#1a1a1a] placeholder-[#4a4a4a]"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4a4a4a]" size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* Grid de posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/30 overflow-hidden card-hover">
                <div className="relative h-48 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#f5f2ed] to-[#cebba7] flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                    <span className="text-[#1a1a1a] text-sm font-medium px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-[#4a4a4a] mb-3">
                    <span className="bg-[#f5f2ed] px-3 py-1 rounded-full text-xs font-medium text-[#1a1a1a]">
                      {post.category}
                    </span>
                  </div>
                  
                  <Link href={`/blog/${post.id}`}>
                    <h2 className="font-serif text-xl font-bold mb-2 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                  </Link>
                  
                  <p className="text-[#4a4a4a] mb-4 line-clamp-3 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-[#4a4a4a] border-t border-[#f5f2ed] pt-4">
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-[#cfa36f]" />
                      <span className="truncate max-w-[100px]">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span className="text-xs">{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span className="text-xs">{post.readTime}</span>
                      </div>
                    </div>
                  </div>

                  <Link 
                    href={`/blog/${post.id}`} 
                    className="mt-4 inline-flex items-center gap-2 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm transition-all group-hover:gap-3"
                  >
                    Leer más <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}