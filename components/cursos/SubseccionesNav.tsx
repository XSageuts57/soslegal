// components/cursos/SubseccionesNav.tsx

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  GraduationCap,
  BookOpen,
  Wrench,
  Mic,
  FileText,
  Video,
  Lock,
} from 'lucide-react';
import { subsecciones } from '@/lib/cursos/catalogo';

const iconoMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  GraduationCap,
  BookOpen,
  Wrench,
  Mic,
  FileText,
  Video,
};

export function SubseccionesNav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-[#d4c9bc]/40 bg-white sticky top-[80px] z-30">
      <div className="container mx-auto px-4">
        <ul className="flex items-center gap-1 overflow-x-auto py-2 -mb-px">
          {/* Tab "Todo" */}
          <li>
            <Link
              href="/cursos"
              className={`
                inline-flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap rounded-t-lg transition-all border-b-2
                ${
                  pathname === '/cursos'
                    ? 'text-[#cfa36f] border-[#cfa36f] bg-[#cfa36f]/5'
                    : 'text-[#4a4a4a] border-transparent hover:text-[#cfa36f] hover:bg-[#f5f2ed]'
                }
              `}
            >
              <BookOpen size={16} />
              Todo
            </Link>
          </li>

          {subsecciones.map((sub) => {
            const Icono = iconoMap[sub.icono] ?? BookOpen;
            const href = `/cursos/${sub.slug}`;
            const activo = pathname === href;

            return (
              <li key={sub.slug}>
                <Link
                  href={sub.disponible ? href : '#'}
                  className={`
                    inline-flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap rounded-t-lg transition-all border-b-2
                    ${
                      activo
                        ? 'text-[#cfa36f] border-[#cfa36f] bg-[#cfa36f]/5'
                        : sub.disponible
                          ? 'text-[#4a4a4a] border-transparent hover:text-[#cfa36f] hover:bg-[#f5f2ed]'
                          : 'text-[#aaaebc] border-transparent cursor-not-allowed'
                    }
                  `}
                  aria-disabled={!sub.disponible}
                >
                  <Icono size={16} />
                  {sub.titulo}
                  {!sub.disponible && <Lock size={12} className="opacity-60" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}