export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#1C1C2E] py-8">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-mono text-sm font-bold text-[#00D4FF]">&lt;JOSS /&gt;</span>
        <p className="text-[11px] font-mono text-[#444466]">
          © {year} Joseph Mori Herrera · Built with Next.js & Tailwind
        </p>
        <p className="text-[11px] font-mono text-[#444466]">Lima, Perú</p>
      </div>
    </footer>
  );
}
