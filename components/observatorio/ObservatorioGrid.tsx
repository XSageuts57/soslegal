import { 
  Landmark, 
  Scale, 
  Cpu, 
  TrendingUp, 
  FileText,
  ArrowRight 
} from 'lucide-react';
import Link from 'next/link';

const ejes = [
  {
    slug: 'gestion-publica',
    icon: Landmark,
    title: "Estado y Gestión Pública",
    description: "Análisis técnico sobre la modernización del Estado, reforma del servicio civil, descentralización y gestión pública basada en resultados.",
    link: "/publicaciones?categoria=gestion-publica",
    color: "from-[#cfa36f] to-[#b8925e]"
  },
  {
    slug: 'congreso',
    icon: Scale,
    title: "Congreso y Sistema Político",
    description: "Estudio del marco normativo, dinámicas legislativas, equilibrio de poderes y reformas políticas para fortalecer la democracia.",
    link: "/publicaciones?categoria=congreso",
    color: "from-[#aaaebc] to-[#8e92a0]"
  },
  {
    slug: 'tecnologia',
    icon: Cpu,
    title: "Tecnología y Transformación Digital",
    description: "Gobierno digital, interoperabilidad, ciberseguridad, inteligencia artificial y el impacto tecnológico en la gestión pública.",
    link: "/publicaciones?categoria=tecnologia",
    color: "from-[#cebba7] to-[#b8a08a]"
  },
  {
    slug: 'economia',
    icon: TrendingUp,
    title: "Economía e Inversión",
    description: "Políticas económicas, clima de inversión, regulación financiera, infraestructura y desarrollo sostenible.",
    link: "/publicaciones?categoria=economia",
    color: "from-[#cfa36f] to-[#b8925e]"
  },
  {
    slug: 'derecho-regulacion',
    icon: FileText,
    title: "Derecho y Regulación",
    description: "Análisis de marcos regulatorios, derecho administrativo, contratación pública y actualización normativa.",
    link: "/publicaciones?categoria=derecho-regulacion",
    color: "from-[#aaaebc] to-[#8e92a0]"
  }
];

export function ObservatorioGrid() {
  return (
    <section className="py-24 bg-gradient-soft relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Ejes Estratégicos</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
            Observatorio SOSLEGAL
          </h2>
          <div className="divider-line mx-auto"></div>
          <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
            Cinco pilares para el análisis y la generación de conocimiento técnico
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {ejes.map((eje, index) => (
            <Link 
              key={index}
              href={eje.link}
              className="group bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 p-6 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40 card-hover relative overflow-hidden flex flex-col cursor-pointer"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${eje.color} group-hover:h-1.5 transition-all duration-300`}></div>
              <div className="w-12 h-12 bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:shadow-lg flex-shrink-0">
                <eje.icon className="text-[#cfa36f] group-hover:text-[#b8925e] transition-colors" size={24} />
              </div>
              <h3 className="text-base font-bold mb-2 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors leading-tight">
                {eje.title}
              </h3>
              <p className="text-[#4a4a4a] text-sm leading-relaxed mb-4 flex-grow">
                {eje.description}
              </p>
              <div className="inline-flex items-center gap-1 text-[#cfa36f] font-medium text-sm group-hover:gap-2 transition-all mt-2">
                Ver análisis <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}