import Link from 'next/link';
import Image from 'next/image';
import { 
  FaFacebook, 
  FaXTwitter,
  FaLinkedin, 
  FaYoutube, 
  FaInstagram,
  FaTiktok
} from 'react-icons/fa6';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, SITE_CONFIG } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Columna 1: Logo y descripción */}
          <div>
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12">
                <Image
                  src="/images/logososlegal.png"
                  alt="SOSLEGAL - Think Tank"
                  fill
                  className="object-contain brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300"
                />
              </div>
              <span className="text-2xl font-bold group-hover:text-[#cfa36f] transition-colors">
                SOS<span className="text-[#cfa36f] group-hover:text-white transition-colors">LEGAL</span>
              </span>
            </Link>
            <p className="text-[#aaaebc] text-sm mt-4 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link 
                href={CONTACT_INFO.social.facebook} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform"
                aria-label="Facebook"
              >
                <FaFacebook size={20} />
              </Link>
              <Link 
                href={CONTACT_INFO.social.twitter} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform"
                aria-label="Twitter / X"
              >
                <FaXTwitter size={20} />
              </Link>
              <Link 
                href={CONTACT_INFO.social.instagram} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </Link>
              <Link 
                href={CONTACT_INFO.social.tiktok} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform"
                aria-label="TikTok"
              >
                <FaTiktok size={20} />
              </Link>
              <Link 
                href={CONTACT_INFO.social.linkedin} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Columna 2: Observatorio */}
          <div>
            <h4 className="text-sm font-semibold text-[#cfa36f] uppercase tracking-wider mb-4">Observatorio</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/observatorio/estado-gestion-publica" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Estado y Gestión Pública</Link></li>
              <li><Link href="/observatorio/congreso-sistema-politico" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Congreso y Sistema Político</Link></li>
              <li><Link href="/observatorio/tecnologia-digital" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Tecnología y Transformación Digital</Link></li>
              <li><Link href="/observatorio/economia-inversion" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Economía e Inversión</Link></li>
              <li><Link href="/observatorio/derecho-regulacion" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Derecho y Regulación</Link></li>
            </ul>
          </div>

          {/* Columna 3: Publicaciones */}
          <div>
            <h4 className="text-sm font-semibold text-[#cfa36f] uppercase tracking-wider mb-4">Publicaciones</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/publicaciones?tipo=brief" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Briefs Ejecutivos</Link></li>
              <li><Link href="/publicaciones?tipo=informe" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Informes SOSLEGAL</Link></li>
              <li><Link href="/radar-legislativo" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Radar Legislativo</Link></li>
              <li><Link href="/suscripcion" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Agenda Pública</Link></li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h4 className="text-sm font-semibold text-[#cfa36f] uppercase tracking-wider mb-4">Contacto</h4>
            <div className="space-y-3 text-sm text-[#aaaebc]">
              <a 
                href={`https://wa.me/${CONTACT_INFO.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <Phone className="text-[#cfa36f] w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <Mail className="text-[#cfa36f] w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <p className="flex items-start gap-3 hover:text-white transition-colors group">
                <MapPin className="text-[#cfa36f] w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>{CONTACT_INFO.address}</span>
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-[#2a2a2a]">
              <p className="text-sm text-[#aaaebc]">
                <span className="text-[#cfa36f] font-semibold">Newsletter:</span>
                <Link href="/suscripcion" className="block mt-1 hover:text-white transition-colors">
                  Suscríbete a Agenda Pública →
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2a2a2a] mt-12 pt-8 text-center text-sm text-[#aaaebc]">
          <p>© 2026 SOSLEGAL - Think Tank. Todos los derechos reservados.</p>
          <p className="mt-1 text-xs">
            <Link href="/politica-privacidad" className="hover:text-white transition-colors">Política de Privacidad</Link>
            {' • '}
            <Link href="/terminos" className="hover:text-white transition-colors">Términos de Uso</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}