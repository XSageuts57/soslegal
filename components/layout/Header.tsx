'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, Search, Phone, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { CONTACT_INFO } from '@/lib/constants';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Observatorio', href: '/observatorio' },
    { name: 'Estado Inteligente', href: '/estado-inteligente' },
    { name: 'Briefs & Informes', href: '/publicaciones' },
    { name: 'Red de Expertos', href: '/expertos' },
    { name: 'La Firma', href: '/la-firma' },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
        : 'bg-white/80 backdrop-blur-sm shadow-sm py-4'
    }`}>
      <div className="container mx-auto">
        {/* Barra superior con contacto */}
        <div className={`hidden lg:flex justify-end items-center gap-6 text-sm transition-opacity duration-500 ${
          isScrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100 h-auto py-2 border-b border-[#d4c9bc]/30'
        }`}>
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
          <Link href="/radar-legislativo" className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors">
            <span>📡 Radar Legislativo</span>
          </Link>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <Link href="/suscripcion" className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors">
            <span>✉️ Agenda Pública</span>
          </Link>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <Link href="/buscar" className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors">
            <Search size={14} />
          </Link>
        </div>

        {/* Barra principal */}
        <div className="flex items-center justify-between py-3">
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
                SOS<span className="text-[#cfa36f] group-hover:text-[#1a1a1a] transition-colors">LEGAL</span>
              </span>
              <span className="block text-[10px] font-medium text-[#4a4a4a] tracking-wider uppercase">
                Think Tank
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.name}
                href={item.href} 
                className="text-[#1a1a1a] hover:text-[#cfa36f] font-medium transition-colors relative group text-sm"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#cfa36f] transition-all group-hover:w-full"></span>
              </Link>
            ))}
            <Link 
              href="/suscripcion" 
              className="bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-2.5 rounded-md transition-all hover:shadow-lg hover:scale-105 font-medium text-sm"
            >
              Suscríbete
            </Link>
          </nav>

          <button 
            className="lg:hidden text-[#1a1a1a] hover:text-[#cfa36f] transition-colors p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#d4c9bc]/30 py-4 px-4">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link 
                  key={item.name}
                  href={item.href} 
                  className="text-[#1a1a1a] hover:text-[#cfa36f] transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link 
                href="/radar-legislativo" 
                className="text-[#1a1a1a] hover:text-[#cfa36f] transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Radar Legislativo
              </Link>
              <Link 
                href="/suscripcion" 
                className="bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-3 rounded-md transition-all text-center font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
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