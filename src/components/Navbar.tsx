'use client';

import { useState, useEffect } from 'react';

const links = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#skills', label: 'Skills' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#080810]/90 backdrop-blur border-b border-[#1C1C2E]' : ''
    }`}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#inicio" className="font-mono text-sm font-bold tracking-widest text-[#00D4FF] uppercase">
          &lt;JOSS /&gt;
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-[11px] uppercase tracking-widest text-[#8888AA] hover:text-white transition-colors font-mono">
              {l.label}
            </a>
          ))}
        </div>

        <a href="mailto:josephmori28@gmail.com"
          className="hidden md:flex items-center gap-2 border border-[#00D4FF]/30 hover:border-[#00D4FF] text-[#00D4FF] px-4 py-2 text-[11px] uppercase tracking-widest font-mono transition-all duration-200 hover:bg-[#00D4FF]/10">
          Contactar
        </a>

        <button onClick={() => setOpen(!open)}
          className="md:hidden text-[#8888AA] hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#1C1C2E] bg-[#080810] px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-[11px] uppercase tracking-widest text-[#8888AA] hover:text-white transition-colors font-mono">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
