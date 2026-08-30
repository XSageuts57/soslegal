import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';

// Datos de ejemplo para los artículos del eje
const getEjeData = (slug: string) => {
  const ejes = {
    'estado-gestion-publica': {
      title: 'Estado y Gestión Pública',
      description: 'Análisis técnico sobre la modernización del Estado, reforma del servicio civil, descentralización y gestión pública basada en resultados.',
      posts: [
        {
          title: 'Reforma del Estado: desafíos y oportunidades',
          excerpt: 'Un análisis de los principales cuellos de botella en la gestión pública y propuestas de reforma estructural.',
          date: '15 de agosto, 2024',
          author: 'Dr. Carlos Mendoza',
          readTime: '8 min'
        },
        {
          title: 'Modernización del servicio civil en el Perú',
          excerpt: 'Evaluación de los avances y desafíos en la implementación de la reforma del servicio civil.',
          date: '10 de agosto, 2024',
          author: 'Dra. Ana Torres',
          readTime: '6 min'
        }
      ]
    },
    'congreso-sistema-politico': {
      title: 'Congreso y Sistema Político',
      description: 'Estudio del marco normativo, dinámicas legislativas, equilibrio de poderes y reformas políticas.',
      posts: []
    },
    'tecnologia-digital': {
      title: 'Tecnología y Transformación Digital',
      description: 'Gobierno digital, interoperabilidad, ciberseguridad, inteligencia artificial y el impacto tecnológico.',
      posts: []
    },
    'economia-inversion': {
      title: 'Economía e Inversión',
      description: 'Políticas económicas, clima de inversión, regulación financiera, infraestructura y desarrollo sostenible.',
      posts: []
    },
    'derecho-regulacion': {
      title: 'Derecho y Regulación',
      description: 'Análisis de marcos regulatorios, derecho administrativo, contratación pública y actualización normativa.',
      posts: []
    }
  };

  return ejes[slug as keyof typeof ejes];
};

export default function EjePage({ params }: { params: { slug: string } }) {
  const ejeData = getEjeData(params.slug);

  if (!ejeData) {
    notFound();
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-[#4a4a4a] mb-8">
          <Link href="/" className="hover:text-[#cfa36f] transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/observatorio" className="hover:text-[#cfa36f] transition-colors">Observatorio</Link>
          <span>/</span>
          <span className="text-[#1a1a1a] font-medium">{ejeData.title}</span>
        </nav>

        {/* Encabezado del eje */}
        <div className="mb-12">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
            {ejeData.title}
          </h1>
          <p className="text-lg text-[#4a4a4a] leading-relaxed">
            {ejeData.description}
          </p>
        </div>

        {/* Artículos del eje */}
        {ejeData.posts.length > 0 ? (
          <div className="space-y-8">
            <h2 className="font-serif text-2xl font-bold text-[#1a1a1a]">Artículos relacionados</h2>
            {ejeData.posts.map((post, index) => (
              <article key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-[#d4c9bc]/30">
                <Link href={`/blog/${index + 1}`}>
                  <h3 className="font-serif text-xl font-bold text-[#1a1a1a] hover:text-[#cfa36f] transition-colors">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-[#4a4a4a] mt-2">{post.excerpt}</p>
                <div className="flex items-center gap-4 mt-4 text-sm text-[#4a4a4a]">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-[#f5f2ed] rounded-xl">
            <p className="text-[#4a4a4a]">Próximamente más contenido en esta área</p>
          </div>
        )}

        {/* Botón volver */}
        <div className="mt-12">
          <Link href="/observatorio" className="inline-flex items-center gap-2 text-[#cfa36f] hover:text-[#b8925e] transition-colors">
            <ArrowLeft size={16} />
            Volver al Observatorio
          </Link>
        </div>
      </div>
    </Layout>
  );
}