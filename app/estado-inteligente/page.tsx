import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { ArrowRight, Database, Shield, Cpu, FileText, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function EstadoInteligentePage() {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative py-24 bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
        </div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent"></div>
        
        <div className="relative container mx-auto px-4 text-center">
          <Badge className="bg-[#cfa36f]/20 text-[#cfa36f] hover:bg-[#cfa36f]/30 px-4 py-1.5 text-sm border-[#cfa36f]/30 mb-6">
            PROYECTO INSIGNIA
          </Badge>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Proyecto <span className="text-[#cfa36f]">Estado Inteligente</span>
          </h1>
          <p className="text-lg md:text-xl text-[#aaaebc] max-w-3xl mx-auto leading-relaxed">
            Una propuesta técnica para transformar la manera en que el Estado peruano gestiona, 
            decide y genera valor público mediante datos, ciberseguridad e interoperabilidad.
          </p>
        </div>
      </section>

      {/* Pilares del Proyecto */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a]">
              Pilares del Proyecto
            </h2>
            <div className="divider-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Database,
                title: "Interoperabilidad",
                description: "Integración de sistemas y datos entre entidades públicas para una gestión eficiente y transparente.",
                color: "from-[#cfa36f] to-[#b8925e]"
              },
              {
                icon: Shield,
                title: "Ciberseguridad",
                description: "Protección de infraestructuras críticas y datos del Estado frente a amenazas cibernéticas.",
                color: "from-[#aaaebc] to-[#8e92a0]"
              },
              {
                icon: Cpu,
                title: "Gobierno basado en Datos",
                description: "Toma de decisiones informadas mediante análisis de datos y evidencia empírica.",
                color: "from-[#cebba7] to-[#b8a08a]"
              }
            ].map((pilar, index) => (
              <div key={index} className="group bg-[#f5f2ed] rounded-xl p-8 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all hover:shadow-xl card-hover">
                <div className={`w-14 h-14 bg-gradient-to-br ${pilar.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <pilar.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                  {pilar.title}
                </h3>
                <p className="text-[#4a4a4a] leading-relaxed">
                  {pilar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentos de Propuesta Técnica */}
      <section className="py-20 bg-[#f5f2ed]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a]">
              Documentos de Propuesta Técnica
            </h2>
            <div className="divider-line mx-auto"></div>
            <p className="text-lg text-[#4a4a4a] max-w-2xl mx-auto">
              Accede a los documentos base del proyecto Estado Inteligente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Marco Conceptual Estado Inteligente",
                description: "Fundamentos teóricos y enfoque metodológico del proyecto.",
                type: "PDF",
                size: "2.4 MB"
              },
              {
                title: "Plan de Implementación 2025-2027",
                description: "Hoja de ruta para la transformación digital del Estado peruano.",
                type: "PDF",
                size: "3.8 MB"
              },
              {
                title: "Modelo de Interoperabilidad",
                description: "Arquitectura técnica para la integración de sistemas públicos.",
                type: "PDF",
                size: "1.9 MB"
              },
              {
                title: "Protocolo de Ciberseguridad",
                description: "Estándares y protocolos para la protección de datos del Estado.",
                type: "PDF",
                size: "2.1 MB"
              }
            ].map((doc, index) => (
              <div key={index} className="bg-white rounded-lg p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 transition-all hover:shadow-md flex items-start gap-4 group">
                <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="text-red-500" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-[#4a4a4a]">{doc.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-[#aaaebc]">
                    <span>{doc.type}</span>
                    <span>•</span>
                    <span>{doc.size}</span>
                  </div>
                </div>
                <Link 
                  href="#" 
                  className="text-[#cfa36f] hover:text-[#b8925e] transition-colors flex-shrink-0"
                >
                  <Download size={20} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}