'use client';

import { Layout } from '@/components/layout/Layout';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function SuscripcionPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // Aquí iría la lógica de suscripción
    }
  };

  return (
    <Layout>
      <section className="py-20 bg-[#f5f2ed] min-h-[70vh] flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Encabezado */}
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-[#cfa36f]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-[#cfa36f]" size={28} />
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
                Agenda <span className="text-[#cfa36f]">Pública</span>
              </h1>
              <p className="text-lg text-[#4a4a4a] leading-relaxed">
                Suscríbete para recibir análisis técnico, briefs ejecutivos y radar legislativo 
                directamente en tu correo.
              </p>
            </div>

            {/* Formulario de suscripción */}
            {!submitted ? (
              <div className="bg-white rounded-xl shadow-sm border border-[#d4c9bc]/30 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1a1a1a] mb-2">
                      Correo electrónico
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border-[#d4c9bc]/50 focus:border-[#cfa36f] focus:ring-[#cfa36f]/30"
                      required
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox 
                      id="privacy-policy" 
                      className="border-[#d4c9bc]/50 data-[state=checked]:bg-[#cfa36f] data-[state=checked]:border-[#cfa36f] mt-0.5"
                      required
                    />
                    <label 
                      htmlFor="privacy-policy" 
                      className="text-sm text-[#4a4a4a] cursor-pointer"
                    >
                      Acepto la{' '}
                      <Link href="/politica-privacidad" className="text-[#cfa36f] hover:underline transition-colors">
                        Política de Privacidad
                      </Link>
                      {' '}y deseo recibir comunicaciones de SOSLEGAL.
                    </label>
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-[#cfa36f] hover:bg-[#b8925e] text-white py-6 rounded-md transition-all hover:scale-[1.02] font-medium shadow-lg hover:shadow-[#cfa36f]/30"
                  >
                    Suscribirme a la Agenda Pública
                  </Button>

                  <p className="text-xs text-[#aaaebc] text-center">
                    Puedes cancelar tu suscripción en cualquier momento.
                  </p>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-[#cfa36f]/30 p-8 text-center">
                <CheckCircle className="text-[#cfa36f] mx-auto mb-4" size={48} />
                <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-2">
                  ¡Suscripción confirmada!
                </h2>
                <p className="text-[#4a4a4a]">
                  Pronto comenzarás a recibir nuestros análisis y publicaciones en tu correo.
                </p>
                <Link 
                  href="/" 
                  className="inline-block mt-6 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-8 py-3 rounded-md transition-all hover:scale-105 font-medium"
                >
                  Volver al inicio
                </Link>
              </div>
            )}

            {/* Beneficios de la suscripción */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { text: "Análisis técnico semanal" },
                { text: "Briefs ejecutivos" },
                { text: "Radar legislativo" }
              ].map((benefit, index) => (
                <div key={index} className="bg-white/50 rounded-lg p-3 text-center text-sm text-[#4a4a4a] border border-[#d4c9bc]/20">
                  ✓ {benefit.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}