'use client';

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, ArrowRight, FileText, Download, Clock, User, Filter, X 
} from 'lucide-react';

// Datos de ejemplo - En producción vendrían de una API o base de datos
const publicationsData = [
  {
    id: 1,
    title: "Reforma del Estado: desafíos y oportunidades para la gestión pública peruana",
    excerpt: "Un análisis técnico de los principales cuellos de botella en la gestión pública y propuestas de reforma estructural.",
    type: 'articulo',
    category: "Estado y Gestión Pública",
    date: "15 de agosto, 2024",
    readTime: "8 min",
    author: "Dr. Carlos Mendoza",
    hasPDF: false,
    slug: "reforma-del-estado-desafios-oportunidades",
    categorySlug: "gestion-publica"
  },
  {
    id: 2,
    title: "Análisis del Proyecto de Ley N° 1234/2024: Reforma del Sistema Nacional de Inversión Pública",
    excerpt: "Resumen ejecutivo y análisis técnico de las implicancias y alcances del nuevo marco normativo.",
    type: 'brief',
    category: "Legislación",
    date: "10 de agosto, 2024",
    readTime: "5 min",
    author: "Dra. Ana Torres",
    hasPDF: true,
    slug: "analisis-proyecto-ley-1234-2024",
    categorySlug: "congreso"
  },
  {
    id: 3,
    title: "Informe Sectorial: Transformación Digital en el Ministerio de Educación",
    excerpt: "Evaluación del estado actual, avances y brechas en la implementación de la política de transformación digital.",
    type: 'informe',
    category: "Gobierno Digital",
    date: "5 de agosto, 2024",
    readTime: "12 min",
    author: "Dr. Javier Prado",
    hasPDF: true,
    slug: "informe-transformacion-digital-educacion",
    categorySlug: "tecnologia"
  },
  {
    id: 4,
    title: "Gobierno Digital: mucho más que digitalizar trámites",
    excerpt: "Análisis de los componentes clave para una transformación digital efectiva en el Estado.",
    type: 'articulo',
    category: "Tecnología",
    date: "28 de julio, 2024",
    readTime: "6 min",
    author: "Dr. Carlos Mendoza",
    hasPDF: false,
    slug: "gobierno-digital-mas-que-tramites",
    categorySlug: "tecnologia"
  },
  {
    id: 5,
    title: "Brief: Impacto de la IA en la Gestión Pública",
    excerpt: "Análisis de las oportunidades y desafíos de la inteligencia artificial en el sector público.",
    type: 'brief',
    category: "Tecnología",
    date: "20 de julio, 2024",
    readTime: "4 min",
    author: "Mg. Lucía Méndez",
    hasPDF: true,
    slug: "impacto-ia-gestion-publica",
    categorySlug: "tecnologia"
  },
  {
    id: 6,
    title: "Modernización del servicio civil en el Perú",
    excerpt: "Evaluación de los avances y desafíos en la implementación de la reforma del servicio civil.",
    type: 'articulo',
    category: "Gestión Pública",
    date: "15 de julio, 2024",
    readTime: "7 min",
    author: "Dra. Ana Torres",
    hasPDF: false,
    slug: "modernizacion-servicio-civil-peru",
    categorySlug: "gestion-publica"
  },
  {
    id: 7,
    title: "Análisis del Sistema de Contrataciones del Estado",
    excerpt: "Evaluación de la eficiencia y transparencia en los procesos de contratación pública.",
    type: 'informe',
    category: "Legislación",
    date: "10 de julio, 2024",
    readTime: "9 min",
    author: "Dr. Javier Prado",
    hasPDF: true,
    slug: "analisis-contrataciones-estado",
    categorySlug: "derecho-regulacion"
  },
  {
    id: 8,
    title: "Economía Digital y su impacto en la recaudación tributaria",
    excerpt: "Análisis de los desafíos tributarios que plantea la economía digital y propuestas de regulación.",
    type: 'brief',
    category: "Economía",
    date: "5 de julio, 2024",
    readTime: "5 min",
    author: "Mg. Lucía Méndez",
    hasPDF: true,
    slug: "economia-digital-recaudacion-tributaria",
    categorySlug: "economia"
  }
];

// Mapeo de slugs de categoría a nombres
const categoryMapping: Record<string, string> = {
  'gestion-publica': 'Gestión Pública',
  'congreso': 'Legislación',
  'tecnologia': 'Tecnología',
  'economia': 'Economía',
  'derecho-regulacion': 'Legislación'
};

// Función para obtener el nombre de categoría desde el slug
const getCategoryFromSlug = (slug: string | null): string => {
  if (!slug) return 'Todos';
  const mapping: Record<string, string> = {
    'gestion-publica': 'Gestión Pública',
    'congreso': 'Legislación',
    'tecnologia': 'Tecnología',
    'economia': 'Economía',
    'derecho-regulacion': 'Legislación'
  };
  return mapping[slug] || 'Todos';
};

const typeLabels: Record<string, string> = {
  articulo: 'Artículo Estratégico',
  brief: 'Brief Ejecutivo',
  informe: 'Informe'
};

const typeColors: Record<string, string> = {
  articulo: 'bg-blue-100 text-blue-700 border-blue-200',
  brief: 'bg-orange-100 text-orange-700 border-orange-200',
  informe: 'bg-purple-100 text-purple-700 border-purple-200'
};

const categories = ['Todos', ...new Set(publicationsData.map(p => p.category))];
const types = ['Todos', 'articulo', 'brief', 'informe'];

export default function PublicacionesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Inicializar estado con el valor del query param
  const initialCategory = getCategoryFromSlug(searchParams.get('categoria'));
  
  // Estado para los filtros - inicializado con el valor del query param
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [typeFilter, setTypeFilter] = useState('Todos');
  const [showFilters, setShowFilters] = useState(false);

  // No necesitamos useEffect, el estado ya se inicializa con el valor correcto

  // Filtrar publicaciones en tiempo real
  const filteredPublications = useMemo(() => {
    return publicationsData.filter(pub => {
      const matchSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pub.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pub.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = categoryFilter === 'Todos' || pub.category === categoryFilter;
      const matchType = typeFilter === 'Todos' || pub.type === typeFilter;
      return matchSearch && matchCategory && matchType;
    });
  }, [searchTerm, categoryFilter, typeFilter]);

  // Contadores para los filtros
  const filtersCount = useMemo(() => {
    const counts: Record<string, number> = {};
    publicationsData.forEach(pub => {
      counts[pub.category] = (counts[pub.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Limpiar filtros
  const clearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('Todos');
    setTypeFilter('Todos');
    // Limpiar también el query param
    router.push('/publicaciones');
  };

  // Verificar si hay filtros activos
  const hasActiveFilters = searchTerm !== '' || categoryFilter !== 'Todos' || typeFilter !== 'Todos';

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-[#f5f2ed] border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a]">
              Publicaciones <span className="text-[#cfa36f]">SOSLEGAL</span>
            </h1>
            <p className="text-lg text-[#4a4a4a] mt-4">
              Artículos estratégicos, briefs ejecutivos e informes sectoriales
            </p>
            
            {/* Buscador principal */}
            <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4a4a4a]" size={20} />
              <Input
                type="text"
                placeholder="Buscar por título, autor o palabra clave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 py-6 bg-white border-[#d4c9bc]/50 focus:border-[#cfa36f] focus:ring-[#cfa36f]/30"
              />
            </div>

            {/* Indicador de filtro activo desde URL */}
            {categoryFilter !== 'Todos' && (
              <div className="mt-4 inline-flex items-center gap-2 bg-[#cfa36f]/10 text-[#cfa36f] px-4 py-2 rounded-full text-sm">
                <span>Filtrado por: <strong>{categoryFilter}</strong></span>
                <button
                  onClick={() => {
                    setCategoryFilter('Todos');
                    router.push('/publicaciones');
                  }}
                  className="hover:text-red-500 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-6 border-b border-[#d4c9bc]/30 bg-white sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 text-sm font-medium text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
              >
                <Filter size={16} />
                <span>Filtros</span>
                {hasActiveFilters && (
                  <Badge className="bg-[#cfa36f] text-white text-xs ml-1">
                    {filteredPublications.length} resultados
                  </Badge>
                )}
              </button>
              
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 text-sm text-[#4a4a4a] hover:text-red-500 transition-colors"
                >
                  <X size={14} />
                  Limpiar filtros
                </button>
              )}
            </div>

            <div className="text-sm text-[#4a4a4a]">
              {filteredPublications.length} publicaciones encontradas
            </div>
          </div>

          {/* Panel de filtros desplegable */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-[#d4c9bc]/30 space-y-4 animate-fade-in-up">
              {/* Filtro por categoría */}
              <div>
                <label className="text-sm font-medium text-[#4a4a4a] block mb-2">Categoría</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        categoryFilter === cat 
                          ? 'bg-[#cfa36f] text-white shadow-md' 
                          : 'bg-[#f5f2ed] text-[#4a4a4a] hover:bg-[#cfa36f]/10'
                      }`}
                    >
                      {cat} {cat !== 'Todos' && `(${filtersCount[cat] || 0})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filtro por tipo */}
              <div>
                <label className="text-sm font-medium text-[#4a4a4a] block mb-2">Tipo de publicación</label>
                <div className="flex flex-wrap gap-2">
                  {types.map((type) => (
                    <button
                      key={type}
                      onClick={() => setTypeFilter(type)}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        typeFilter === type 
                          ? 'bg-[#cfa36f] text-white shadow-md' 
                          : 'bg-[#f5f2ed] text-[#4a4a4a] hover:bg-[#cfa36f]/10'
                      }`}
                    >
                      {type === 'Todos' ? 'Todos' : typeLabels[type]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Grid de publicaciones */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredPublications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {filteredPublications.map((pub) => {
                const slug = pub.title
                  .toLowerCase()
                  .replace(/[^a-z0-9\s-]/g, '')
                  .replace(/\s+/g, '-');

                return (
                  <div 
                    key={pub.id} 
                    className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 card-hover flex flex-col"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <Badge className={`${typeColors[pub.type]} border-0`}>
                        {typeLabels[pub.type]}
                      </Badge>
                      {pub.hasPDF && (
                        <div className="flex items-center gap-1 text-xs text-red-500 font-medium">
                          <FileText size={12} />
                          <span>PDF disponible</span>
                        </div>
                      )}
                    </div>

                    {/* Título */}
                    <Link href={`/publicaciones/${slug}`}>
                      <h3 className="font-serif text-lg font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors mb-2 line-clamp-2">
                        {pub.title}
                      </h3>
                    </Link>

                    {/* Extracto */}
                    <p className="text-sm text-[#4a4a4a] leading-relaxed flex-grow line-clamp-3">
                      {pub.excerpt}
                    </p>

                    {/* Metadatos */}
                    <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-[#4a4a4a]">
                      <span className="bg-[#f5f2ed] px-2 py-0.5 rounded">{pub.category}</span>
                      <span className="flex items-center gap-1">
                        <User size={12} />
                        {pub.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {pub.readTime}
                      </span>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#f5f2ed]">
                      <span className="text-xs text-[#4a4a4a]">{pub.date}</span>
                      <Link 
                        href={`/publicaciones/${slug}`} 
                        className="inline-flex items-center gap-1 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm group-hover:gap-2 transition-all"
                      >
                        {pub.hasPDF ? 'Descargar PDF' : 'Leer más'}
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 max-w-md mx-auto">
              <div className="w-20 h-20 bg-[#f5f2ed] rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-[#4a4a4a]" size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-2">
                No se encontraron resultados
              </h3>
              <p className="text-[#4a4a4a]">
                No hay publicaciones que coincidan con los filtros seleccionados. 
                Intenta ajustar tu búsqueda.
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-2 rounded-md transition-all hover:scale-105 text-sm font-medium"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}