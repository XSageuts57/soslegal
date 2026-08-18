import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Datos de ejemplo - En producción vendrían de una API
const postData = {
  id: 1,
  title: "Nuevas reformas laborales en Perú 2024",
  content: `
    <p>El panorama laboral en Perú está experimentando cambios significativos en 2024. Las nuevas reformas buscan modernizar las relaciones laborales y adaptarlas a las necesidades del siglo XXI.</p>
    
    <h2>Principales cambios</h2>
    <p>Entre las modificaciones más importantes encontramos:</p>
    <ul>
      <li>Actualización de los montos de remuneración mínima</li>
      <li>Nuevas regulaciones para el trabajo remoto</li>
      <li>Modificaciones en el cálculo de beneficios sociales</li>
    </ul>
    
    <h2>Impacto en las empresas</h2>
    <p>Estas reformas afectan principalmente a los departamentos de recursos humanos y requieren una actualización inmediata de los contratos y políticas internas.</p>
  `,
  date: "15 de agosto, 2024",
  author: "Dra. María Fernández",
  category: "Derecho Laboral",
  readTime: "5 min de lectura",
  tags: ["Reformas Laborales", "Perú", "2024", "Derecho Laboral"]
};

export default function PostPage({ params }: { params: { id: string } }) {
  return (
    <Layout>
      <article className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Botón volver */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8">
          <ArrowLeft size={20} />
          Volver al blog
        </Link>

        {/* Encabezado del post */}
        <header className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
              {postData.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {postData.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm">
            <div className="flex items-center gap-1">
              <User size={16} />
              <span>{postData.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>{postData.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{postData.readTime}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <Button variant="outline" size="sm" className="gap-1">
              <Share2 size={16} />
              Compartir
            </Button>
            <Button variant="outline" size="sm" className="gap-1">
              <Bookmark size={16} />
              Guardar
            </Button>
          </div>
        </header>

        {/* Contenido del post */}
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: postData.content }} />

        {/* Tags */}
        <div className="mt-12 pt-8 border-t">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Etiquetas</h3>
          <div className="flex flex-wrap gap-2">
            {postData.tags.map((tag) => (
              <Link key={tag} href={`/blog/tag/${tag.toLowerCase()}`} className="px-3 py-1 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors">
                #{tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Artículos relacionados */}
        <div className="mt-12 pt-8 border-t">
          <h2 className="text-2xl font-bold mb-6">Artículos relacionados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded-lg hover:border-blue-300 transition-colors">
              <h3 className="font-semibold hover:text-blue-600">Próximamente: Análisis completo de las reformas</h3>
              <p className="text-sm text-gray-500 mt-2">Explora más contenido sobre reformas laborales</p>
            </div>
            <div className="p-4 border rounded-lg hover:border-blue-300 transition-colors">
              <h3 className="font-semibold hover:text-blue-600">Guía práctica para implementar cambios</h3>
              <p className="text-sm text-gray-500 mt-2">Aprende cómo aplicar las nuevas regulaciones</p>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}