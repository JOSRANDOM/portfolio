const stats = [
  { value: '3+', label: 'Años de experiencia' },
  { value: '6',  label: 'Empresas' },
  { value: '15+', label: 'Proyectos entregados' },
  { value: '10+', label: 'Tecnologías dominadas' },
];

const focus = [
  { icon: '⬡', title: 'Backend & APIs', desc: 'Arquitecturas hexagonales y Clean Architecture con Python, Node.js y C#.' },
  { icon: '☁', title: 'Cloud & DevOps', desc: 'Despliegues en AWS/Azure con Docker y Kubernetes para alta disponibilidad.' },
  { icon: '♥', title: 'HealthTech', desc: 'Plataformas médicas de alta complejidad e integración con hardware real.' },
  { icon: '⚡', title: 'IoT & Tiempo Real', desc: 'Captura y procesamiento de señales físicas en tiempo real.' },
];

export function About() {
  return (
    <section id="sobre-mi" className="py-28 border-t border-[#1C1C2E]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#00D4FF] mb-3">/ Sobre mí</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">Quién soy</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div>
            <p className="text-[#8888AA] leading-loose text-[15px] mb-6">
              Soy un desarrollador de software Senior con enfoque en <span className="text-white font-medium">backend e integraciones</span>.
              Me especializo en construir sistemas robustos que escalan: desde APIs REST hasta microservicios empresariales en la nube.
            </p>
            <p className="text-[#8888AA] leading-loose text-[15px] mb-8">
              Mi experiencia abarca proyectos de <span className="text-white font-medium">HealthTech e IoT</span>, donde he integrado
              software con hardware médico en tiempo real, desarrollado algoritmos de procesamiento de señales eléctricas y
              liderado plataformas desplegadas en múltiples sedes a nivel nacional.
            </p>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-dot" />
              <span className="text-[12px] font-mono text-[#8888AA]">San Juan de Miraflores, Lima — Perú</span>
            </div>
          </div>

          {/* Stats + Focus */}
          <div className="space-y-8">
            {/* Stats row */}
            <div className="grid grid-cols-2 gap-px bg-[#1C1C2E]">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#080810] p-6">
                  <p className="text-3xl font-black text-[#00D4FF] mb-1">{s.value}</p>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#444466]">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Focus areas */}
            <div className="space-y-3">
              {focus.map((f) => (
                <div key={f.title} className="flex gap-4 p-4 border border-[#1C1C2E] hover:border-[#00D4FF]/30 transition-colors">
                  <span className="text-[#00D4FF] mt-0.5 flex-shrink-0 text-lg">{f.icon}</span>
                  <div>
                    <p className="text-white text-sm font-semibold mb-0.5">{f.title}</p>
                    <p className="text-[#8888AA] text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
