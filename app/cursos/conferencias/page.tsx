// app/cursos/conferencias/page.tsx

import { Layout } from '@/components/layout/Layout';
import Link from 'next/link';
import { Mic, Bell } from 'lucide-react';
import { SubseccionesNav } from '@/components/cursos/SubseccionesNav';

export const metadata = {
  title: 'Conferencias | SOSLEGAL',
  description: 'Charlas magistrales con especialistas invitados.',
};

export default function ConferenciasPage() {
  return (
    <Layout>
      <section className="py-16 bg-white border-b border-[#d4c9bc]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-[#cfa36f] uppercase tracking-wider">
              Conferencias
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2 mb-4">
              Charlas magistrales
            </h1>
            <p className="text-lg text-[#4a4a4a]">
              Encuentros con especialistas invitados sobre temas clave de la agenda pública.
            </p>
          </div>
        </div>
      </section>

      <SubseccionesNav />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-gradient-to-br from-[#f5f2ed] to-[#cebba7]/40 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mic className="text-[#cfa36f]" size={36} />
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-3">
              Próximamente
            </h2>
            <p className="text-[#4a4a4a] leading-relaxed mb-8">
              Estamos preparando nuevas conferencias. Déjanos tu correo y te avisamos
              cuando estén disponibles.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-3 rounded-md transition-all hover:scale-105 font-medium"
            >
              <Bell size={18} />
              Avisarme
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}