import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, FileText, AlertCircle, CheckCircle, Clock } from 'lucide-react';

// Definir tipos para las alertas normativas
interface NormativeAlert {
  id: number;
  title: string;
  summary: string;
  status: 'en-comision' | 'publicado' | 'en-debate' | 'aprobado';
  date: string;
  link: string;
}

// Datos de ejemplo
const alerts: NormativeAlert[] = [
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
  }
];

// Mapeo de estados a badges
const statusConfig = {
  'en-comision': { label: 'En Comisión', variant: 'secondary', icon: Clock },
  'publicado': { label: 'Publicado en El Peruano', variant: 'default', icon: CheckCircle },
  'en-debate': { label: 'En Debate', variant: 'outline', icon: AlertCircle },
  'aprobado': { label: 'Aprobado', variant: 'destructive', icon: CheckCircle }
};

export function RadarLegislativo() {
  return (
    <section className="py-24 bg-[#f5f2ed] relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#cfa36f]/10 rounded-full flex items-center justify-center">
              <FileText className="text-[#cfa36f]" size={24} />
            </div>
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Alertas Normativas</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
            Radar Legislativo & Coyuntura
          </h2>
          <div className="divider-line mx-auto"></div>
          <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
            Seguimiento técnico de las principales normas y proyectos de ley que impactan en la gestión pública
          </p>
        </div>

        {/* Grid de alertas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {alerts.map((alert) => {
            const status = statusConfig[alert.status];
            const Icon = status.icon;
            
            return (
              <div 
                key={alert.id} 
                className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 card-hover flex flex-col"
              >
                {/* Badge de estado */}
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

                {/* Título */}
                <h3 className="font-serif text-base font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors line-clamp-2 mb-2">
                  {alert.title}
                </h3>

                {/* Sumilla */}
                <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3 flex-grow">
                  {alert.summary}
                </p>

                {/* Enlace */}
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

        {/* Botón para ver más */}
        <div className="text-center mt-10">
          <Link 
            href="/radar-legislativo" 
            className="inline-flex items-center gap-2 bg-white hover:bg-[#cfa36f] text-[#1a1a1a] hover:text-white px-8 py-3.5 rounded-md transition-all duration-300 border border-[#d4c9bc] hover:border-[#cfa36f] hover:shadow-lg hover:scale-105 font-medium group"
          >
            <Clock size={18} />
            <span>Ver todo el Radar Legislativo</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}