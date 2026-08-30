'use client';

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, FileText, AlertCircle, CheckCircle, Clock, Filter } from 'lucide-react';

// Datos de ejemplo
const alerts = [
  {
    id: 1,
    title: "Proyecto de Ley N° 1234/2024: Reforma del Sistema Nacional de Inversión Pública",
    summary: "Propone modificar el ciclo de inversión pública para agilizar la ejecución de proyectos en gobiernos regionales y locales.",
    status: 'en-comision',
    date: "15 de agosto, 2024",
    link: "/blog/radar/ley-1234-2024"
  },
  {
    id: 2,
    title: "Decreto de Urgencia N° 567-2024: Digitalización de Trámites Administrativos",
    summary: "Establece plazos y lineamientos para que todas las entidades públicas implementen plataformas digitales de atención al ciudadano.",
    status: 'publicado',
    date: "10 de agosto, 2024",
    link: "/blog/radar/decreto-567-2024"
  },
  {
    id: 3,
    title: "Proyecto de Ley N° 1289/2024: Ley de Ciberseguridad Nacional",
    summary: "Crea el marco normativo para la protección de infraestructuras críticas y datos del Estado frente a amenazas cibernéticas.",
    status: 'en-debate',
    date: "5 de agosto, 2024",
    link: "/blog/radar/ley-1289-2024"
  },
  {
    id: 4,
    title: "Proyecto de Ley N° 1301/2024: Reforma del Sistema de Contrataciones del Estado",
    summary: "Moderniza los procesos de contratación pública para garantizar transparencia, eficiencia y competencia.",
    status: 'en-comision',
    date: "1 de agosto, 2024",
    link: "/blog/radar/ley-1301-2024"
  },
  {
    id: 5,
    title: "Resolución Ministerial N° 234-2024: Lineamientos de Gobierno Digital",
    summary: "Establece los estándares y lineamientos para la implementación de gobierno digital en todas las entidades del Estado.",
    status: 'publicado',
    date: "28 de julio, 2024",
    link: "/blog/radar/rm-234-2024"
  }
];

const statusConfig = {
  'en-comision': { label: 'En Comisión', variant: 'secondary', icon: Clock },
  'publicado': { label: 'Publicado en El Peruano', variant: 'default', icon: CheckCircle },
  'en-debate': { label: 'En Debate', variant: 'outline', icon: AlertCircle },
  'aprobado': { label: 'Aprobado', variant: 'destructive', icon: CheckCircle }
};

export default function RadarLegislativoPage() {
  const [filter, setFilter] = useState<string | null>(null);

  const filteredAlerts = filter 
    ? alerts.filter(alert => alert.status === filter)
    : alerts;

  const statusCounts = alerts.reduce((acc, alert) => {
    acc[alert.status] = (acc[alert.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <Layout>
      {/* Hero del Radar */}
      <section className="py-16 bg-[#f5f2ed] border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center">
                <FileText className="text-[#cfa36f]" size={24} />
              </div>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a]">
              Radar <span className="text-[#cfa36f]">Legislativo</span>
            </h1>
            <p className="text-lg text-[#4a4a4a] mt-4">
              Seguimiento técnico de las principales normas y proyectos de ley que impactan en la gestión pública
            </p>
          </div>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-8 border-b border-[#d4c9bc]/30 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center gap-4 max-w-3xl mx-auto">
            <span className="flex items-center gap-2 text-sm font-medium text-[#4a4a4a]">
              <Filter size={16} />
              Filtros:
            </span>
            <button
              onClick={() => setFilter(null)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                !filter ? 'bg-[#cfa36f] text-white' : 'bg-[#f5f2ed] text-[#4a4a4a] hover:bg-[#cfa36f]/10'
              }`}
            >
              Todos ({alerts.length})
            </button>
            {Object.entries(statusConfig).map(([key, config]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-full text-sm transition-all flex items-center gap-1 ${
                  filter === key ? 'bg-[#cfa36f] text-white' : 'bg-[#f5f2ed] text-[#4a4a4a] hover:bg-[#cfa36f]/10'
                }`}
              >
                <config.icon size={14} />
                {config.label} ({statusCounts[key] || 0})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de Alertas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {filteredAlerts.map((alert) => {
              const status = statusConfig[alert.status as keyof typeof statusConfig];
              const Icon = status.icon;
              
              return (
                <div 
                  key={alert.id} 
                  className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 card-hover"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Badge 
                      variant={status.variant as "default" | "secondary" | "destructive" | "outline"} 
                      className="text-xs flex items-center gap-1"
                    >
                      <Icon size={12} />
                      {status.label}
                    </Badge>
                    <span className="text-xs text-[#4a4a4a]">{alert.date}</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors mb-2">
                    {alert.title}
                  </h3>

                  <p className="text-sm text-[#4a4a4a] leading-relaxed">
                    {alert.summary}
                  </p>

                  <Link 
                    href={alert.link} 
                    className="inline-flex items-center gap-1 text-[#cfa36f] hover:text-[#b8925e] font-medium text-sm mt-4 group-hover:gap-2 transition-all"
                  >
                    Leer análisis completo <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>

          {filteredAlerts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#4a4a4a]">No hay alertas con el filtro seleccionado</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}