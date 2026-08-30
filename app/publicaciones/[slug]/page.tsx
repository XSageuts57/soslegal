import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Download, 
  Share2, 
  Bookmark,
  ArrowRight 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Definir tipos para la publicación
interface Author {
  name: string;
  title: string;
  specialization: string;
  bio: string;
  avatar: string;
  publications: number;
}

interface RelatedPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
}

interface Publication {
  id: number;
  title: string;
  subtitle: string;
  type: 'articulo' | 'brief' | 'informe';
  category: string;
  date: string;
  readTime: string;
  author: Author;
  hasPDF: boolean;
  content: string;
  relatedPosts: RelatedPost[];
}

// Datos de ejemplo - En producción vendrían de una base de datos o CMS
const getPublicationData = (slug: string): Publication | null => {
  const publications: Record<string, Publication> = {
    'reforma-del-estado-desafios-oportunidades': {
      id: 1,
      title: 'Reforma del Estado: desafíos y oportunidades para la gestión pública peruana',
      subtitle: 'Un análisis técnico de los principales cuellos de botella en la gestión pública y propuestas de reforma estructural basadas en evidencia.',
      type: 'articulo',
      category: 'Estado y Gestión Pública',
      date: '15 de agosto, 2024',
      readTime: '8 min',
      author: {
        name: 'Dr. Carlos Mendoza',
        title: 'Director de Investigación',
        specialization: 'Gestión Pública y Políticas de Desarrollo',
        bio: 'PhD en Administración Pública por la Universidad de Harvard. Con 15 años de experiencia en asesoría técnica a gobiernos regionales y ministerios. Especialista en reforma del Estado y modernización del servicio civil.',
        avatar: '/images/experts/carlos-mendoza.jpg',
        publications: 12
      },
      hasPDF: false,
      content: `
        <p>La reforma del Estado es uno de los desafíos más importantes y postergados en el Perú. A pesar de los avances en las últimas décadas, persisten problemas estructurales que limitan la capacidad del Estado para responder eficazmente a las necesidades de la ciudadanía.</p>

        <h2>Diagnóstico de la gestión pública peruana</h2>
        <p>El análisis de la gestión pública en el Perú revela una serie de problemas sistémicos que requieren atención urgente. Entre los principales hallazgos se encuentran:</p>
        <ul>
          <li><strong>Fragmentación institucional:</strong> La multiplicidad de entidades y superposición de funciones genera ineficiencias y duplicidad de esfuerzos.</li>
          <li><strong>Debilidad en la planificación estratégica:</strong> La ausencia de una visión de largo plazo limita la capacidad de articular políticas públicas efectivas.</li>
          <li><strong>Brechas en el servicio civil:</strong> La falta de profesionalización y meritocracia afecta la calidad de los servicios públicos.</li>
        </ul>

        <blockquote>
          "La reforma del Estado no es un fin en sí mismo, sino un medio para mejorar la calidad de vida de los ciudadanos y fortalecer la democracia."
        </blockquote>

        <h2>Propuestas de reforma estructural</h2>
        <p>Basándonos en experiencias internacionales y el análisis de la realidad peruana, proponemos tres ejes de reforma que podrían transformar la gestión pública:</p>

        <h3>1. Modernización del servicio civil</h3>
        <p>La implementación de un sistema de méritos, la profesionalización de la carrera pública y la gestión por competencias son elementos clave para atraer y retener talento en el sector público.</p>

        <h3>2. Fortalecimiento de la planificación estratégica</h3>
        <p>Es necesario fortalecer los sistemas de planificación, seguimiento y evaluación de políticas públicas, asegurando que las decisiones se basen en evidencia y datos concretos.</p>

        <h3>3. Descentralización efectiva</h3>
        <p>La transferencia de competencias y recursos a los gobiernos regionales y locales debe ir acompañada de capacidades técnicas y mecanismos de rendición de cuentas.</p>

        <h2>Conclusiones y recomendaciones</h2>
        <p>La reforma del Estado es un proceso complejo y de largo plazo que requiere voluntad política, consenso social y un enfoque técnico riguroso. Proponemos una hoja de ruta que priorice:</p>
        <ol>
          <li>El fortalecimiento institucional del servicio civil</li>
          <li>La modernización de los sistemas de gestión pública</li>
          <li>El uso estratégico de datos y evidencia en la toma de decisiones</li>
          <li>La participación ciudadana en el diseño e implementación de políticas</li>
        </ol>

        <p>El camino hacia un Estado más eficiente, transparente y orientado a resultados es posible si se abordan estos desafíos con determinación y un enfoque técnico y propositivo.</p>
      `,
      relatedPosts: [
        {
          id: 2,
          title: 'Gobierno Digital: mucho más que digitalizar trámites',
          excerpt: 'Análisis de los componentes clave para una transformación digital efectiva en el Estado.',
          category: 'Gobierno Digital',
          date: '10 de agosto, 2024'
        },
        {
          id: 3,
          title: 'Modernización del servicio civil en el Perú',
          excerpt: 'Evaluación de los avances y desafíos en la implementación de la reforma del servicio civil.',
          category: 'Gestión Pública',
          date: '5 de agosto, 2024'
        }
      ]
    }
    // ... más publicaciones aquí
  };

  return publications[slug] || null;
};

export default function PublicacionPage({ params }: { params: { slug: string } }) {
  const publication = getPublicationData(params.slug);

  if (!publication) {
    notFound();
  }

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

  return (
    <Layout>
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-[#4a4a4a] mb-8">
          <Link href="/" className="hover:text-[#cfa36f] transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/publicaciones" className="hover:text-[#cfa36f] transition-colors">Publicaciones</Link>
          <span>/</span>
          <span className="text-[#1a1a1a] font-medium line-clamp-1">{publication.title}</span>
        </nav>

        {/* Encabezado del artículo */}
        <header className="mb-12">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge className={`${typeColors[publication.type]} border`}>
              {typeLabels[publication.type]}
            </Badge>
            <Badge variant="outline" className="text-[#4a4a4a] border-[#d4c9bc]">
              {publication.category}
            </Badge>
            {publication.hasPDF && (
              <Badge className="bg-red-100 text-red-700 border-red-200 flex items-center gap-1">
                <Download size={12} />
                PDF disponible
              </Badge>
            )}
          </div>

          {/* Título */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] leading-tight mb-4">
            {publication.title}
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-[#4a4a4a] leading-relaxed font-light">
            {publication.subtitle}
          </p>

          {/* Metadatos */}
          <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-[#4a4a4a]">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{publication.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{publication.readTime} de lectura</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>{publication.author.name}</span>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-[#d4c9bc]/30">
            {publication.hasPDF && (
              <Link 
                href="#" 
                className="inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-4 py-2 rounded-md transition-all hover:scale-105 text-sm font-medium"
              >
                <Download size={16} />
                Descargar PDF
              </Link>
            )}
            <button className="inline-flex items-center gap-2 text-[#4a4a4a] hover:text-[#cfa36f] transition-colors px-4 py-2 rounded-md border border-[#d4c9bc]/30 hover:border-[#cfa36f]/30 text-sm">
              <Share2 size={16} />
              Compartir
            </button>
            <button className="inline-flex items-center gap-2 text-[#4a4a4a] hover:text-[#cfa36f] transition-colors px-4 py-2 rounded-md border border-[#d4c9bc]/30 hover:border-[#cfa36f]/30 text-sm">
              <Bookmark size={16} />
              Guardar
            </button>
          </div>
        </header>

        {/* Ficha del autor */}
        <div className="flex items-center gap-4 mb-12 p-6 bg-[#f5f2ed] rounded-xl border border-[#d4c9bc]/30">
          <Avatar className="w-16 h-16 ring-4 ring-white">
            <AvatarImage src={publication.author.avatar} alt={publication.author.name} />
            <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-xl font-bold">
              {publication.author.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold text-[#1a1a1a]">{publication.author.name}</p>
            <p className="text-sm text-[#4a4a4a]">{publication.author.title}</p>
            <p className="text-sm text-[#aaaebc]">{publication.author.specialization}</p>
          </div>
        </div>

        {/* Cuerpo del artículo */}
        <div 
          className="blog-content prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: publication.content }}
        />

        {/* Footer del artículo - Sobre el Autor */}
        <section className="mt-16 pt-8 border-t border-[#d4c9bc]/30">
          <div className="bg-white rounded-xl p-8 border border-[#d4c9bc]/30 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-4">
              Sobre el autor
            </h3>
            <div className="flex flex-col md:flex-row items-start gap-6">
              <Avatar className="w-20 h-20 ring-4 ring-[#f5f2ed] flex-shrink-0">
                <AvatarImage src={publication.author.avatar} alt={publication.author.name} />
                <AvatarFallback className="bg-gradient-to-br from-[#cfa36f] to-[#b8925e] text-white text-2xl font-bold">
                  {publication.author.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-serif text-xl font-bold text-[#1a1a1a]">
                  {publication.author.name}
                </h4>
                <p className="text-sm text-[#cfa36f] font-medium">{publication.author.title}</p>
                <p className="text-[#4a4a4a] mt-2 leading-relaxed">
                  {publication.author.bio}
                </p>
                <div className="flex items-center gap-3 mt-3 text-sm text-[#aaaebc]">
                  <span>{publication.author.publications} publicaciones</span>
                  <span>•</span>
                  <Link href={`/expertos/${publication.author.name.toLowerCase().replace(/\s/g, '-')}`} className="text-[#cfa36f] hover:underline">
                    Ver todas sus publicaciones →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Publicaciones relacionadas */}
        <section className="mt-12">
          <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-6">
            Publicaciones relacionadas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {publication.relatedPosts.map((post: RelatedPost) => (
              <Link 
                key={post.id}
                href={`/publicaciones/${post.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                className="group bg-white rounded-xl p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all hover:shadow-md card-hover"
              >
                <Badge variant="outline" className="text-xs border-[#d4c9bc] text-[#4a4a4a] mb-2">
                  {post.category}
                </Badge>
                <h4 className="font-serif text-lg font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                  {post.title}
                </h4>
                <p className="text-sm text-[#4a4a4a] mt-1 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-2 mt-3 text-xs text-[#aaaebc]">
                  <Calendar size={12} />
                  <span>{post.date}</span>
                </div>
                <div className="mt-3 inline-flex items-center gap-1 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm group-hover:gap-2 transition-all">
                  Leer más <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Botón volver */}
        <div className="mt-12 pt-8 border-t border-[#d4c9bc]/30">
          <Link 
            href="/publicaciones" 
            className="inline-flex items-center gap-2 text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
          >
            <ArrowLeft size={16} />
            Volver a todas las publicaciones
          </Link>
        </div>
      </article>
    </Layout>
  );
}