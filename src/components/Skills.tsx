const categories = [
  {
    title: 'Backend',
    color: '#00D4FF',
    skills: ['Python', 'FastAPI', 'Django', 'Node.js', 'NestJS', 'Express', 'Go', 'C#', 'PHP', 'Laravel'],
  },
  {
    title: 'Frontend & Mobile',
    color: '#7C3AED',
    skills: ['React', 'Next.js', 'Angular', 'Flutter', 'TypeScript', 'JavaScript'],
  },
  {
    title: 'Cloud & Data',
    color: '#00FF88',
    skills: ['AWS', 'Azure', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Supabase', 'Redis'],
  },
  {
    title: 'DevOps',
    color: '#FF6B35',
    skills: ['Docker', 'Kubernetes', 'GitHub Actions', 'Linux CLI', 'Nginx', 'CI/CD'],
  },
  {
    title: 'Arquitectura',
    color: '#F59E0B',
    skills: ['Clean Architecture', 'Hexagonal', 'DDD', 'Microservicios', 'APIs REST', 'Event-Driven'],
  },
  {
    title: 'Especialidades',
    color: '#EC4899',
    skills: ['HealthTech', 'IoT', 'Procesamiento de señales', 'Integración hardware', 'Tiempo real'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-[#1C1C2E]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#00D4FF] mb-3">/ Skills</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">Stack técnico</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1C1C2E]">
          {categories.map((cat) => (
            <div key={cat.title} className="bg-[#080810] p-7 group hover:bg-[#0D0D1A] transition-colors duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-6" style={{ background: cat.color }} />
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#8888AA]">{cat.title}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span key={s} className="skill-pill text-[11px] font-mono px-3 py-1.5 text-[#8888AA] bg-[#0A0A18] cursor-default">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
