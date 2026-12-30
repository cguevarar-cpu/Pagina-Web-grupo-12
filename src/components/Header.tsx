import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#marco-legal', label: 'Marco legal' },
  { href: '#udai-diac', label: 'UDAI y DIAC' },
  { href: '#adaptaciones', label: 'Adaptaciones' },
  { href: '#dua', label: 'Enfoque DUA' },
  { href: '#faq', label: 'Preguntas' },
];

export function Header() {
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE3EA] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-element text wordmark */}
        <a
          href="#inicio"
          className="font-serif text-lg font-bold tracking-tight text-[#082B47] whitespace-nowrap shrink-0"
        >
          Inclusión Curricular EC
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 text-sm font-medium text-[#475569] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#082B47] hover:underline hover:underline-offset-8"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#caso-practico"
            className="hidden rounded-md bg-[#082B47] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0E3D63] whitespace-nowrap shrink-0 lg:inline-flex"
          >
            Caso práctico
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DDE3EA] text-[#082B47] transition-colors hover:bg-[#F1F4F8] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#D99A17] transition-transform duration-150 ease-out origin-left"
          style={{ transform: `scaleX(${progress / 100})` }}
          aria-hidden="true"
        />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DDE3EA] bg-white px-6 py-4 lg:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F1F4F8] hover:text-[#082B47]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#caso-practico"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#082B47] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0E3D63]"
            >
              Ver caso práctico
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
