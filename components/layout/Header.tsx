'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, Search, Phone, Mail, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
        : 'bg-white/80 backdrop-blur-sm shadow-sm py-4'
    }`}>
      <div className="container mx-auto">
        {/* Barra superior */}
        <div className={`hidden lg:flex justify-end items-center gap-6 text-sm transition-opacity duration-500 ${
          isScrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100 h-auto py-2 border-b border-[#d4c9bc]/30'
        }`}>
          <Link href="/contacto" className="flex items-center gap-2 text-[#4a4a4a] hover:text-[#cfa36f] transition-colors">
            <Phone size={14} />
            <span>+51 971 427 166</span>
          </Link>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <Link href="/email" className="flex items-center gap-2 text-[#4a4a4a] hover:text-[#cfa36f] transition-colors">
            <Mail size={14} />
            <span>info@soslegal.com</span>
          </Link>
          <div className="w-px h-4 bg-[#d4c9bc]/50" />
          <Link href="/buscar" className="text-[#4a4a4a] hover:text-[#cfa36f] transition-colors">
            <Search size={14} />
          </Link>
        </div>

        {/* Barra principal */}
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center group">
            {/* Logo con imagen */}
            <div className="relative w-12 h-12 md:w-14 md:h-14 mr-3">
              <Image
                src="/images/logososlegal.png"
                alt="SOSLEGAL Logo"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            {/* Texto del logo (opcional, como respaldo) */}
            <div className="hidden sm:block">
              <span className="text-xl md:text-2xl font-bold text-[#1a1a1a] group-hover:text-[#cfa36f] transition-colors">
                SOS<span className="text-[#cfa36f] group-hover:text-[#1a1a1a] transition-colors">LEGAL</span>
              </span>
              <span className="block text-[10px] font-medium text-[#4a4a4a] tracking-wider">ABOGADOS</span>
            </div>
          </Link>

          {/* Navegación desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-[#1a1a1a] hover:text-[#cfa36f] font-medium transition-colors relative group">
              Inicio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#cfa36f] transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/servicios" className="text-[#1a1a1a] hover:text-[#cfa36f] transition-colors relative group">
              Servicios
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#cfa36f] transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/equipo" className="text-[#1a1a1a] hover:text-[#cfa36f] transition-colors relative group">
              Equipo
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#cfa36f] transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/blog" className="text-[#1a1a1a] hover:text-[#cfa36f] transition-colors relative group">
              Blog
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#cfa36f] transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/contacto" className="bg-[#cfa36f] hover:bg-[#b8925e] text-white px-6 py-2.5 rounded-md transition-all hover:shadow-lg hover:scale-105 font-medium">
              Contactar
            </Link>
          </nav>

          {/* Menú móvil */}
          <button className="lg:hidden text-[#1a1a1a] hover:text-[#cfa36f] transition-colors p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}