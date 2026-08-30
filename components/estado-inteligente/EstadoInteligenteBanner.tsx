import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, FileText, Database, Shield, Cpu } from 'lucide-react';

export function EstadoInteligenteBanner() {
  return (
    <section className="relative py-24 bg-[#1a1a1a] overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#cfa36f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#aaaebc] rounded-full blur-3xl"></div>
      </div>
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#cfa36f] to-transparent"></div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <Badge className="bg-[#cfa36f]/20 text-[#cfa36f] hover:bg-[#cfa36f]/30 px-4 py-1.5 text-sm border-[#cfa36f]/30">
              PROYECTO INSIGNIA
            </Badge>
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-4">
            Proyecto <span className="text-[#cfa36f]">Estado Inteligente</span>
          </h2>
          
          <p className="text-lg md:text-xl text-[#aaaebc] text-center max-w-3xl mx-auto leading-relaxed mb-8">
            Una propuesta técnica para transformar la manera en que el Estado peruano gestiona, 
            decide y genera valor público mediante datos, ciberseguridad e interoperabilidad.
          </p>

          {/* Artículos destacados */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 hover:border-[#cfa36f]/30 transition-all group">
              <div className="flex items-start gap-3">
                <Database className="text-[#cfa36f] w-5 h-5 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold text-sm group-hover:text-[#cfa36f] transition-colors">
                    El Estado que el Perú necesita
                  </h3>
                  <p className="text-[#aaaebc] text-sm mt-1">
                    De una gestión reactiva a un gobierno basado en datos.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 hover:border-[#cfa36f]/30 transition-all group">
              <div className="flex items-start gap-3">
                <Cpu className="text-[#cfa36f] w-5 h-5 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold text-sm group-hover:text-[#cfa36f] transition-colors">
                    Gobierno Digital
                  </h3>
                  <p className="text-[#aaaebc] text-sm mt-1">
                    Mucho más que digitalizar trámites.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Botón CTA */}
          <div className="text-center">
            <Link 
              href="/estado-inteligente" 
              className="inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-8 py-3.5 rounded-md transition-all hover:scale-105 font-medium hover:shadow-lg hover:shadow-[#cfa36f]/30 group"
            >
              Ver serie completa
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}