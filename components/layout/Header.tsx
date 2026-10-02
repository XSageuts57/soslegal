'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, Phone, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { CONTACT_INFO } from '@/lib/constants';

const navItems = [
  { name: 'Observatorio', href: '/observatorio' },
  { name: 'Biblioteca', href: '/biblioteca' },
  { name: 'Cursos', href: '/cursos' },
  { name: 'Estado Inteligente', href: '/estado-inteligente' },
  { name: 'Briefs & Informes', href: '/publicaciones' },
  { name: 'La Firma', href: '/la-firma' },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Guardamos la ruta en la que se abrió el menú
  const [menuOpenedAtPath, setMenuOpenedAtPath] = useState<string | null>(null);

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquear scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Derivamos si el menú debe mostrarse: solo si estamos en la misma ruta
  // en la que se abrió. Si cambia la ruta, se oculta automáticamente sin necesidad de setState.
  const shouldShowMobileMenu = isMobileMenuOpen && menuOpenedAtPath === pathname;

  // Helper: detecta si el enlace es la ruta activa
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Handlers explícitos
  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      setMenuOpenedAtPath(null);
    } else {
      setIsMobileMenuOpen(true);
      setMenuOpenedAtPath(pathname);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMenuOpenedAtPath(null);
  };

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-white/80 backdrop-blur-sm shadow-sm py-4'
      }`}
    >
      <div className="container mx-auto">
        {/* ===== Barra superior con contacto ===== */}
        <div
          className={`hidden lg:flex justify-end items-center gap-6 text-sm transition-opacity duration-500 ${
            isScrolled
              ? 'opacity-0 h-0 overflow-hidden'
              : 'opacity-100 h-auto py-2 border-b border-[#d4c9bc]/30'
          }`}
        >
          <a
            href={`https://wa.me/${CONTACT_INFO.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
          >
            <Phone size={14} />
            <span>{CONTACT_INFO.phone}</span>
          </a>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-2 text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
          >
            <Mail size={14} />
            <span>{CONTACT_INFO.email}</span>
          </a>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <Link
            href="/radar-legislativo"
            className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
          >
            <span>📡 Radar Legislativo</span>
          </Link>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <Link
            href="/suscripcion"
            className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
          >
            <span>✉️ Agenda Pública</span>
          </Link>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <Link
            href="/buscar"
            className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
          >
            <Search size={14} />
          </Link>
        </div>

        {/* ===== Barra principal ===== */}
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 mr-3">
              <Image
                src="/images/logososlegal.png"
                alt="SOSLEGAL - Think Tank"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl md:text-2xl font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                SOS
                <span className="text-[#cfa36f] group-hover:text-[#1a1a1a] transition-colors">
                  LEGAL
                </span>
              </span>
              <span className="block text-[10px] font-medium text-[#4a4a4a] tracking-wider uppercase">
                Think Tank
              </span>
            </div>
          </Link>

          {/* Navegación desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-colors relative group text-sm ${
                    active
                      ? 'text-[#cfa36f]'
                      : 'text-[#1a1a1a] hover:text-[#cfa36f]'
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#cfa36f] transition-all ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/suscripcion"
              className="bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-2.5 rounded-md transition-all hover:shadow-lg hover:scale-105 font-medium text-sm"
            >
              Suscríbete
            </Link>
          </nav>

          {/* Botón menú móvil */}
          <button
            className="lg:hidden text-[#1a1a1a] hover:text-[#cfa36f] transition-colors p-2"
            onClick={toggleMobileMenu}
            aria-label={shouldShowMobileMenu ? 'Cerrar menú' : 'Abrir menú'}
          >
            {shouldShowMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* ===== Menú móvil ===== */}
        {shouldShowMobileMenu && (
          <div className="lg:hidden bg-white border-t border-[#d4c9bc]/30 py-4 px-4">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-2.5 rounded-md font-medium transition-colors ${
                      active
                        ? 'bg-[#cfa36f]/10 text-[#cfa36f]'
                        : 'text-[#1a1a1a] hover:bg-[#f5f2ed] hover:text-[#cfa36f]'
                    }`}
                    onClick={closeMobileMenu}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <Link
                href="/radar-legislativo"
                className="px-3 py-2.5 rounded-md text-[#1a1a1a] hover:bg-[#f5f2ed] hover:text-[#cfa36f] transition-colors font-medium"
                onClick={closeMobileMenu}
              >
                Radar Legislativo
              </Link>
              <Link
                href="/suscripcion"
                className="mt-3 bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-3 rounded-md transition-all text-center font-medium"
                onClick={closeMobileMenu}
              >
                Suscríbete
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}