
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Search,
  Phone,
  Mail,
  Radio,
  CalendarDays,
} from 'lucide-react';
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);



  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
<header
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    isScrolled
      ? 'bg-white/95 backdrop-blur-md shadow-md'
      : 'bg-white/90 backdrop-blur-sm shadow-sm'
  }`}
>
      <div className="container mx-auto px-4 lg:px-0">

        {/* BARRA SUPERIOR - SOLO DESKTOP */}
        <div
          className={`hidden lg:flex justify-end items-center gap-6 text-sm transition-all duration-300 ${
            isScrolled
              ? 'h-0 opacity-0 overflow-hidden'
              : 'h-auto opacity-100 py-2 border-b border-[#d4c9bc]/30'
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
            aria-label="Buscar"
            className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors"
          >
            <Search size={14} />
          </Link>
        </div>

        {/* HEADER PRINCIPAL */}
        <div className="flex items-center justify-between py-2.5 lg:py-3">

          {/* LOGO + NOMBRE DE LA FIRMA */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2.5 group min-w-0"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 shrink-0">
              <Image
                src="/images/logososlegal.png"
                alt="SOSLEGAL"
                fill
                sizes="56px"
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>

            <div className="flex flex-col">
              <span className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-[#1a1a1a] leading-tight group-hover:text-[#cfa36f] transition-colors">
                SOS<span className="text-[#cfa36f]">LEGAL</span>
              </span>

              <span className="text-[9px] sm:text-[10px] font-medium text-[#4a4a4a] tracking-[0.18em] uppercase">
                Think Tank
              </span>
            </div>
          </Link>

          {/* NAVEGACIÓN DESKTOP */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-colors relative group text-sm whitespace-nowrap ${
                    active
                      ? 'text-[#cfa36f]'
                      : 'text-[#1a1a1a] hover:text-[#cfa36f]'
                  }`}
                >
                  {item.name}

                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#cfa36f] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/suscripcion"
              className="bg-[#cfa36f] hover:bg-[#b8925e] text-white px-5 xl:px-6 py-2.5 rounded-md transition-all hover:shadow-lg font-medium text-sm whitespace-nowrap"
            >
              Suscríbete
            </Link>
          </nav>

          {/* BOTÓN MENÚ MÓVIL */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[#1a1a1a] hover:bg-[#f5f2ed] hover:text-[#cfa36f] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* MENÚ MÓVIL */}
        <div
          className={`lg:hidden fixed inset-x-0 top-full bg-white shadow-xl border-t border-[#d4c9bc]/30 transition-all duration-300 overflow-y-auto ${
            isMobileMenuOpen
              ? 'opacity-100 visible translate-y-0'
              : 'opacity-0 invisible -translate-y-2 pointer-events-none'
          }`}
          style={{ maxHeight: 'calc(100dvh - 68px)' }}
        >
          <div className="px-5 py-5">

            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#9a8b79] mb-3">
              Navegación principal
            </p>

            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#cfa36f]/10 text-[#b8925e]'
                        : 'text-[#1a1a1a] hover:bg-[#f5f2ed]'
                    }`}
                  >
                    {item.name}

                    {active && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#cfa36f]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="my-5 border-t border-[#d4c9bc]/40" />

            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#9a8b79] mb-3">
              Acceso rápido
            </p>

            <div className="flex flex-col gap-1">
              <Link
                href="/radar-legislativo"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-[#4a4a4a] hover:bg-[#f5f2ed]"
              >
                <Radio size={17} className="text-[#cfa36f]" />
                Radar Legislativo
              </Link>

              <Link
                href="/buscar"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-[#4a4a4a] hover:bg-[#f5f2ed]"
              >
                <Search size={17} className="text-[#cfa36f]" />
                Buscar
              </Link>

              <Link
                href="/suscripcion"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-[#4a4a4a] hover:bg-[#f5f2ed]"
              >
                <CalendarDays size={17} className="text-[#cfa36f]" />
                Agenda Pública
              </Link>
            </div>

            <Link
              href="/suscripcion"
              onClick={closeMobileMenu}
              className="mt-5 flex items-center justify-center w-full bg-[#cfa36f] hover:bg-[#b8925e] text-white py-3.5 rounded-lg font-semibold text-sm transition-colors"
            >
              Suscríbete
            </Link>

            <div className="mt-5 pt-4 border-t border-[#d4c9bc]/30 flex flex-col gap-3">
              <a
                href={`https://wa.me/${CONTACT_INFO.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xs text-[#4a4a4a]"
              >
                <Phone size={15} className="text-[#cfa36f]" />
                {CONTACT_INFO.phone}
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-3 text-xs text-[#4a4a4a] break-all"
              >
                <Mail size={15} className="text-[#cfa36f] shrink-0" />
                {CONTACT_INFO.email}
              </a>
            </div>

          </div>
        </div>

      </div>
    </header>
  );
}
