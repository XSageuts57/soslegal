import { Lightbulb, BarChart3, FileCheck } from 'lucide-react';

export function EnfoqueTecnico() {
  return (
    <section className="py-24 bg-[#f5f2ed] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#aaaebc] rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">Metodología Editorial</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2">
            Enfoque Propositivo y Basado en Evidencia
          </h2>
          <div className="divider-line mx-auto"></div>
          <p className="text-lg text-[#4a4a4a] mt-4 max-w-2xl mx-auto">
            Nuestro compromiso con el análisis técnico riguroso y la propuesta de soluciones
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: Lightbulb,
              title: "Análisis Técnico e Independiente",
              description: "Evaluamos políticas y regulaciones desde una perspectiva técnica, libre de sesgos políticos o ideológicos, priorizando el interés público y la evidencia empírica.",
              color: "from-[#cfa36f] to-[#b8925e]"
            },
            {
              icon: BarChart3,
              title: "Evidencia y Datos Públicos",
              description: "Utilizamos fuentes oficiales, bases de datos públicas y metodologías cuantitativas y cualitativas para sustentar nuestros análisis y recomendaciones.",
              color: "from-[#aaaebc] to-[#8e92a0]"
            },
            {
              icon: FileCheck,
              title: "Alternativas y Recomendaciones",
              description: "No solo diagnosticamos problemas, sino que proponemos alternativas viables y recomendaciones concretas para la mejora de políticas y regulaciones.",
              color: "from-[#cebba7] to-[#b8a08a]"
            }
          ].map((item, index) => (
            <div key={index} className="text-center group p-8 rounded-xl bg-white hover:shadow-xl transition-all duration-300 border border-[#d4c9bc]/30 hover:border-[#cfa36f]/40">
              <div className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform group-hover:shadow-lg`}>
                <item.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                {item.title}
              </h3>
              <p className="text-[#4a4a4a] leading-relaxed group-hover:text-[#1a1a1a] transition-colors">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}