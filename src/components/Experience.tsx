const jobs = [
  {
    company: 'CardioteamJSR',
    role: 'Desarrollador Full Stack · IoT',
    period: 'Ene 2026 — Actualidad',
    type: 'Freelance',
    current: true,
    bullets: [
      'Lidero CardioSoftware: plataforma de lectura de electrocardiogramas con Python como núcleo.',
      'Desarrollé el protocolo de comunicación para captura de datos en tiempo real desde un electrógrafo físico.',
      'Implementé algoritmos de normalización de señales, detección de picos y generación de gráficos cardíacos.',
      'Arquitectura cloud para histórico de ECG y monitoreo médico remoto.',
    ],
    tags: ['Python', 'IoT', 'HealthTech', 'Cloud'],
  },
  {
    company: 'Health Network Perú',
    role: 'Desarrollador Full Stack',
    period: 'Ago 2025 — Feb 2026',
    type: 'Freelance',
    current: false,
    bullets: [
      'Desarrollo integral de HNP Academy (hnp.academy): plataforma educativa médica.',
      'Construí arquitectura modular en Node.js para usuarios, inscripciones y pasarelas de pago.',
      'Implementé motor de recomendaciones en Python basado en comportamiento del estudiante.',
      'Mantenimiento evolutivo y optimización de flujos en producción.',
    ],
    tags: ['Node.js', 'Python', 'EdTech', 'Supabase'],
  },
  {
    company: 'Evolta',
    role: 'Backend Developer',
    period: 'Abr 2025 — Ene 2026',
    type: 'Full-time',
    current: false,
    bullets: [
      'Desarrollé APIs REST con Python y PostgreSQL bajo metodología Scrum y arquitectura hexagonal.',
      'Microservicios en C# y Python para sincronización bidireccional entre SQL Server y PostgreSQL.',
      'Diseñé microservicios empresariales en AWS con alta disponibilidad y consistencia transaccional.',
      'Orquestación de despliegues con Docker y Kubernetes.',
    ],
    tags: ['Python', 'C#', 'AWS', 'Docker', 'K8s', 'PostgreSQL'],
  },
  {
    company: 'Julio Trainer',
    role: 'Desarrollador Full Stack',
    period: 'Ene 2025',
    type: 'Freelance · España',
    current: false,
    bullets: [
      'Desarrollo ágil del sitio profesional juliojesustorres.com en una semana.',
      'Backend con Python integrado con Supabase Buckets para multimedia de alta resolución.',
      'Soporte técnico continuo de disponibilidad y velocidad de carga.',
    ],
    tags: ['Python', 'Supabase', 'React'],
  },
  {
    company: 'Benlos',
    role: 'Full Stack Developer',
    period: 'Jun 2024 — Ene 2025',
    type: 'Full-time',
    current: false,
    bullets: [
      'Desarrollé 4 plataformas en PHP (Laravel) con pasarelas de pago y despliegue en Laravel Forge.',
      'Construí prototipo móvil en Flutter integrado con APIs REST bajo Clean Architecture.',
      'Capacité en UX/UI y Figma a instituciones como la Científica, Winner y PUCP.',
    ],
    tags: ['PHP', 'Laravel', 'Flutter', 'Figma'],
  },
  {
    company: 'Clínica San Pablo',
    role: 'Analista de I+D e Innovación',
    period: 'Abr 2023 — Mar 2025',
    type: 'Full-time',
    current: false,
    bullets: [
      'Lideré Notimed: plataforma nacional para gestión de consultas y emergencias en 8 sedes.',
      'Automaticé el inventario de enfermería con módulos de trazabilidad de insumos por paciente.',
      'Desarrollé aplicaciones móviles en Flutter integradas a flujos médicos con Node.js y TypeScript.',
    ],
    tags: ['Flutter', 'Node.js', 'TypeScript', 'HealthTech'],
  },
];

export function Experience() {
  return (
    <section id="experiencia" className="py-28 border-t border-[#1C1C2E]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#00D4FF] mb-3">/ Experiencia</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">Trayectoria</h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-2 bottom-0 w-px hidden md:block"
            style={{ background: 'linear-gradient(to bottom, #00D4FF, rgba(0,212,255,0.1))' }} />

          <div className="space-y-12">
            {jobs.map((job, i) => (
              <div key={i} className="md:pl-10 relative">
                {/* Dot */}
                <div className={`absolute left-0 top-1.5 w-2 h-2 rounded-full hidden md:block -translate-x-[3px] ${
                  job.current ? 'bg-[#00D4FF]' : 'bg-[#1C1C2E] border border-[#444466]'
                }`} />
                {job.current && (
                  <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full hidden md:block -translate-x-[3px] bg-[#00D4FF] opacity-40"
                    style={{ animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite' }} />
                )}

                <div className="border border-[#1C1C2E] hover:border-[#00D4FF]/30 p-6 lg:p-8 transition-colors duration-300 group">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-white font-bold text-lg">{job.company}</h3>
                        {job.current && (
                          <span className="text-[9px] font-mono uppercase tracking-widest text-[#00D4FF] border border-[#00D4FF]/30 px-2 py-0.5">
                            Actual
                          </span>
                        )}
                      </div>
                      <p className="text-[#00D4FF] text-sm font-mono">{job.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-mono text-[#8888AA]">{job.period}</p>
                      <p className="text-[10px] font-mono text-[#444466] mt-0.5">{job.type}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-[13px] text-[#8888AA] group-hover:text-[#AAAACC] transition-colors leading-relaxed">
                        <span className="text-[#00D4FF] mt-1 flex-shrink-0 text-xs">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2.5 py-1 bg-[#0D0D1A] border border-[#1C1C2E] text-[#8888AA] uppercase tracking-wide">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
