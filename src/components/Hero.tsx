export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-grid">
      {/* Glow orb */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none animate-float opacity-20"
        style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full pointer-events-none opacity-10"
        style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', filter: 'blur(40px)' }}
      />

      {/* Vertical scan line */}
      <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none overflow-hidden">
        <div className="absolute left-0 top-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/20 to-transparent" style={{ top: '40%' }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full pt-24 pb-20 relative z-10">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2.5 border border-[#1C1C2E] px-4 py-2 mb-10">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-dot" />
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8888AA]">
            Disponible para proyectos · Lima, Perú
          </span>
        </div>

        {/* Name */}
        <h1 className="font-black leading-none tracking-tight mb-4" style={{ fontSize: 'clamp(42px, 8vw, 100px)' }}>
          <span className="text-gradient">Joseph</span>
          <br />
          <span className="text-white">Mori Herrera</span>
        </h1>

        {/* Role */}
        <p className="font-mono text-[#00D4FF] mb-6" style={{ fontSize: 'clamp(14px, 2vw, 20px)' }}>
          Senior Backend Developer · HealthTech · IoT
        </p>

        {/* Bio */}
        <p className="text-[#8888AA] max-w-xl leading-relaxed mb-10" style={{ fontSize: '15px' }}>
          Construyo APIs, microservicios y plataformas de alta demanda con <span className="text-white">Python, Node.js y C#</span>.
          Especialista en arquitecturas Clean/Hexagonal, Cloud (AWS/Azure) y proyectos de HealthTech e IoT.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <a href="#proyectos"
            className="flex items-center gap-3 bg-[#00D4FF] text-[#080810] px-7 py-3.5 font-bold text-[11px] uppercase tracking-widest hover:bg-white transition-colors duration-300">
            Ver proyectos
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a href="#contacto"
            className="flex items-center gap-3 border border-[#1C1C2E] hover:border-[#00D4FF]/50 text-white px-7 py-3.5 text-[11px] uppercase tracking-widest font-medium transition-all duration-300">
            Contactar
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-6">
          <a href="https://linkedin.com/in/joseph-mori-herrera-007139272" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#8888AA] hover:text-[#00D4FF] transition-colors text-[12px] font-mono">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
          <a href="https://github.com/JOSRANDOM" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#8888AA] hover:text-[#00D4FF] transition-colors text-[12px] font-mono">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a href="mailto:josephmori28@gmail.com"
            className="flex items-center gap-2 text-[#8888AA] hover:text-[#00D4FF] transition-colors text-[12px] font-mono">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#444466]">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#444466] to-transparent" />
      </div>
    </section>
  );
}
