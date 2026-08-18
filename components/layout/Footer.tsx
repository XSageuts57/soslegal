import Link from 'next/link';
import Image from 'next/image';
import { 
  FaFacebook, 
  FaXTwitter,
  FaLinkedin, 
  FaYoutube, 
  FaInstagram 
} from 'react-icons/fa6';

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            {/* Logo con imagen en Footer */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12">
                <Image
                  src="/images/logososlegal.png"
                  alt="SOSLEGAL Logo"
                  fill
                  className="object-contain brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300"
                />
              </div>
              <span className="text-2xl font-bold group-hover:text-[#cfa36f] transition-colors">
                SOS<span className="text-[#cfa36f] group-hover:text-white transition-colors">LEGAL</span>
              </span>
            </Link>
            <p className="text-[#aaaebc] text-sm mt-4 leading-relaxed">
              Asesoría legal especializada con más de 20 años de experiencia en derecho empresarial, laboral y tributario.
            </p>
            <div className="flex gap-4 mt-6">
              <Link href="#" className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform" aria-label="Facebook">
                <FaFacebook size={20} />
              </Link>
              <Link href="#" className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform" aria-label="Twitter">
                <FaXTwitter size={20} />
              </Link>
              <Link href="#" className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </Link>
              <Link href="#" className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform" aria-label="YouTube">
                <FaYoutube size={20} />
              </Link>
              <Link href="#" className="text-[#aaaebc] hover:text-[#cfa36f] transition-colors hover:scale-110 transform" aria-label="Instagram">
                <FaInstagram size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#cfa36f] uppercase tracking-wider mb-4">Blog</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/blog/actualidad" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Actualidad legal</Link></li>
              <li><Link href="/blog/empresas" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Derecho empresarial</Link></li>
              <li><Link href="/blog/laboral" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Derecho laboral</Link></li>
              <li><Link href="/blog/tributario" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Derecho tributario</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#cfa36f] uppercase tracking-wider mb-4">Servicios</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/servicios/empresarial" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Derecho empresarial</Link></li>
              <li><Link href="/servicios/laboral" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Derecho laboral</Link></li>
              <li><Link href="/servicios/tributario" className="text-[#aaaebc] hover:text-white transition-colors hover:pl-1">Derecho tributario</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#cfa36f] uppercase tracking-wider mb-4">Contacto</h4>
            <div className="space-y-3 text-sm text-[#aaaebc]">
              <p className="flex items-start gap-3 hover:text-white transition-colors">
                <span className="text-[#cfa36f]">📞</span>
                <span>+51 971 427 166</span>
              </p>
              <p className="flex items-start gap-3 hover:text-white transition-colors">
                <span className="text-[#cfa36f]">✉️</span>
                <span>info@soslegal.com</span>
              </p>
              <p className="flex items-start gap-3 hover:text-white transition-colors">
                <span className="text-[#cfa36f]">📍</span>
                <span>Av. Principal 123, Lima</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2a2a2a] mt-12 pt-8 text-center text-sm text-[#aaaebc]">
          <p>© 2026 SOSLEGAL. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}