const projects = [
  {
    number: '01',
    name: 'CardioSoftware',
    company: 'CardioteamJSR',
    type: 'HealthTech · IoT',
    description:
      'Plataforma de alta complejidad para lectura de electrocardiogramas. Integración directa con hardware físico (electrógrafo), procesamiento de señales eléctricas en tiempo real y almacenamiento cloud para monitoreo médico remoto.',
    highlights: [
      'Protocolo serial para captura de datos en tiempo real',
      'Algoritmos Python para detección de picos QRS',
      'Generación de gráficos de ritmo cardíaco',
      'Cloud persistence para histórico de ECG',
    ],
    tags: ['Python', 'IoT', 'FastAPI', 'Cloud', 'Signal Processing'],
    accent: '#00D4FF',
    status: 'En producción',
  },
  {
    number: '02',
    name: 'HNP Academy',
    company: 'Health Network Perú',
    type: 'EdTech · Plataforma educativa',
    description:
      'Plataforma educativa médica completa (hnp.academy). Arquitectura modular en Node.js para gestión de usuarios, inscripciones y pagos. Motor de recomendaciones de cursos en Python basado en el comportamiento del estudiante y especialidades médicas.',
    highlights: [
      'Motor de recomendaciones con ML (Python)',
      'Pasarela de pagos integrada',
      'Gestión de usuarios e inscripciones',
      'Mantenimiento evolutivo en producción',
    ],
    tags: ['Node.js', 'Python', 'Supabase', 'React'],
    accent: '#7C3AED',
    status: 'En producción',
  },
  {
    number: '03',
    name: 'Notimed',
    company: 'Clínica San Pablo',
    type: 'HealthTech · Gestión hospitalaria',
    description:
      'Plataforma nacional para gestión de consultas médicas y emergencias desplegada en 8 sedes de la Clínica San Pablo. Incluye módulos de trazabilidad de inventario de enfermería y apps móviles integradas a flujos médicos en tiempo real.',
    highlights: [
      'Desplegada en 8 sedes a nivel nacional',
      'Gestión de consultas y emergencias',
      'Trazabilidad de inventario por paciente',
      'App mobile Flutter + Node.js en tiempo real',
    ],
    tags: ['Flutter', 'Node.js', 'TypeScript', 'PostgreSQL'],
    accent: '#00FF88',
    status: 'En producción',
  },
  {
    number: '04',
    name: 'Plataformas Benlos',
    company: 'Benlos',
    type: 'SaaS · Múltiples verticales',
    description:
      '4 plataformas web full-stack desarrolladas en paralelo con PHP (Laravel): e-commerce, gestión interna, pasarelas de pago y despliegues en Laravel Forge. Adicionalmente, prototipo móvil en Flutter con Clean Architecture.',
    highlights: [
      '4 plataformas entregadas con pasarela de pagos',
      'Despliegue con Laravel Forge',
      'Prototipo móvil Flutter + Clean Architecture',
      'Capacitación UX/UI en PUCP, Científica y Winner',
    ],
    tags: ['PHP', 'Laravel', 'Flutter', 'MySQL', 'Figma'],
    accent: '#FF6B35',
    status: 'Entregado',
  },
];

export function Projects() {
  return (
    <section id="proyectos" className="py-28 border-t border-[#1C1C2E]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#00D4FF] mb-3">/ Proyectos</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">Proyectos destacados</h2>
        </div>

        <div className="space-y-6">
          {projects.map((p) => (
            <div key={p.number}
              className="border border-[#1C1C2E] hover:border-opacity-60 p-7 lg:p-9 transition-all duration-300 group"
              style={{ ['--hover-color' as string]: p.accent }}>
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left */}
                <div className="lg:w-80 flex-shrink-0">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono text-[#444466]">{p.number}</span>
                    <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 border"
                      style={{ color: p.accent, borderColor: `${p.accent}40` }}>
                      {p.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white mb-1 group-hover:transition-colors"
                    style={{ transition: 'color 0.3s' }}>
                    {p.name}
                  </h3>
                  <p className="text-[11px] font-mono mb-1" style={{ color: p.accent }}>{p.company}</p>
                  <p className="text-[10px] font-mono text-[#444466] uppercase tracking-wide">{p.type}</p>
                </div>

                {/* Right */}
                <div className="flex-1">
                  <p className="text-[#8888AA] text-[13px] leading-relaxed mb-5">{p.description}</p>

                  <ul className="space-y-1.5 mb-5">
                    {p.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3 text-[12px] text-[#8888AA]">
                        <span className="flex-shrink-0 mt-0.5" style={{ color: p.accent }}>▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2.5 py-1 bg-[#0D0D1A] border border-[#1C1C2E] text-[#8888AA] uppercase tracking-wide">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
