import { ACADEMIC_CREDITS, OFFICIAL_SOURCES } from '../data/content';
import { UnemiLogo } from './UnemiLogo';

interface FooterProps {
  onOpenCredits: () => void;
}

export function Footer({ onOpenCredits }: FooterProps) {
  return (
    <footer className="bg-[#082B47] text-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Official sources */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#E6B13E]">
              Fuentes oficiales
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white">
              Base legal y documentos de referencia
            </h2>
            <ul className="mt-5 divide-y divide-white/12 border-t border-white/12 text-sm">
              {OFFICIAL_SOURCES.map((source) => (
                <li key={source.title} className="py-3">
                  <p className="font-semibold text-white">{source.title}</p>
                  <p className="mt-0.5 text-xs text-[#CBD5E1]">{source.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* UNEMI Posgrados institutional colophon */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="max-w-[260px] rounded-lg bg-white p-1.5">
                <UnemiLogo compact className="w-full" />
              </div>

              <div className="mt-5 space-y-1 text-sm">
                <p className="font-serif text-lg font-bold text-white">
                  {ACADEMIC_CREDITS.program}
                </p>
                <p className="text-[#E6B13E]">
                  Mención: {ACADEMIC_CREDITS.mention}
                </p>
                <p className="text-xs text-[#CBD5E1]">
                  {ACADEMIC_CREDITS.assignment} · {ACADEMIC_CREDITS.group} ·{' '}
                  {ACADEMIC_CREDITS.module}
                </p>
                <p className="pt-1 text-xs text-[#CBD5E1]">
                  Docente: {ACADEMIC_CREDITS.teacher} · Tutor virtual:{' '}
                  {ACADEMIC_CREDITS.tutor}
                </p>
              </div>

              <div className="mt-5 border-t border-white/12 pt-4">
                <p className="text-xs font-medium text-[#E6B13E]">
                  Integrantes ({ACADEMIC_CREDITS.group})
                </p>
                <ul className="mt-2.5 grid gap-x-6 gap-y-1.5 text-xs text-[#E2E8F0] sm:grid-cols-2">
                  {ACADEMIC_CREDITS.members.map((member) => (
                    <li key={member}>{member}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-xs text-[#CBD5E1]">
              <span>
                © {new Date().getFullYear()} {ACADEMIC_CREDITS.institution} — Grupo 12
              </span>
              <button
                type="button"
                onClick={onOpenCredits}
                className="font-semibold text-[#E6B13E] underline underline-offset-4 transition-colors hover:text-white"
              >
                Ver portada académica
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
