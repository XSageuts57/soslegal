// components/biblioteca/BarraProgreso.tsx

'use client';

import { useEffect, useState } from 'react';

export function BarraProgreso() {
  const [progreso, setProgreso] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgreso(Math.min(100, Math.max(0, pct)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-[60] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#cfa36f] to-[#b8925e] transition-[width] duration-150 ease-out"
        style={{ width: `${progreso}%` }}
      />
    </div>
  );
}