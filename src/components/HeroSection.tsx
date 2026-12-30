import { ArrowRight, FileText } from 'lucide-react';
import { ACADEMIC_CREDITS } from '../data/content';
import { UnemiLogo } from './UnemiLogo';

interface HeroSectionProps {
  onOpenCredits: () => void;
}

export function HeroSection({ onOpenCredits }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="scroll-mt-16 border-b border-[#DDE3EA] bg-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="grid items-stretch gap-12 lg:grid-cols-12">
          {/* Left editorial headline & prose */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                <span className="font-mono text-[#8A5B00]">Ecuador</span>
                <span aria-hidden="true">·</span>
                <span>LOEI</span>
                <span aria-hidden="true">·</span>
                <span>Acuerdo Ministerial 295</span>
                <span aria-hidden="true">·</span>
                <span>Sistema Nacional de Educación</span>
              </div>

              <h1
                className="font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#082B47]"
                style={{ textWrap: 'balance' }}
              >
                Adaptar la enseñanza en Ecuador no es «bajar la vara»: es cumplir con la ley.
              </h1>

              <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-[#334155]">
                Guía práctica sobre el marco normativo de las adaptaciones curriculares (LOEI y Acuerdo Ministerial 295), el rol de las UDAI, el enfoque DUA y la evaluación inclusiva en el Sistema Nacional de Educación.
              </p>

              <p className="editorial-dropcap mt-6 max-w-2xl text-[15px] leading-[1.75] text-[#475569]">
                Durante años, atender la diversidad en el aula se vio como una excepción o un trámite burocrático. Hoy, la legislación ecuatoriana establece la educación inclusiva como un derecho irrenunciable y una responsabilidad compartida entre el Estado, las instituciones educativas, los docentes y las familias. En esta página encontrarás el sustento legal vigente, la función de las UDAI y el DIAC, las equivalencias de ratio en el aula y un caso práctico paso a paso para alinear tus planificaciones y rúbricas de evaluación.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#marco-legal"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#082B47] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E3D63] whitespace-nowrap shrink-0"
              >
                Explorar marco legal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#caso-practico"
                className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-[#082B47] underline decoration-[#D99A17] decoration-2 underline-offset-8 transition-colors hover:text-[#0E3D63] whitespace-nowrap shrink-0"
              >
                Ir al caso de 10.º de EGB
              </a>
            </div>
          </div>

          {/* Right institutional UNEMI Posgrados panel */}
          <aside className="flex flex-col justify-between rounded-xl border border-[#DDE3EA] bg-[#F8F9FA] p-6 lg:col-span-5 lg:p-7">
            <div>
              <UnemiLogo className="border border-[#E2E6EC]" />

              <div className="mt-6 border-t border-[#DDE3EA] pt-5">
                <p className="text-xs font-medium text-[#8A5B00]">
                  {ACADEMIC_CREDITS.assignment} · {ACADEMIC_CREDITS.group}
                </p>
                <h2 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#082B47]">
                  {ACADEMIC_CREDITS.program}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#334155]">
                  Mención: {ACADEMIC_CREDITS.mention}
                </p>
              </div>

              <dl className="mt-5 divide-y divide-[#DDE3EA] border-y border-[#DDE3EA] text-sm">
                <div className="flex flex-col gap-0.5 py-3">
                  <dt className="text-xs text-[#64748B]">Módulo</dt>
                  <dd className="font-medium text-[#0E1726]">
                    {ACADEMIC_CREDITS.module}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 py-3">
                  <dt className="text-xs text-[#64748B]">Docente</dt>
                  <dd className="font-medium text-[#0E1726]">
                    {ACADEMIC_CREDITS.teacher}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 py-3">
                  <dt className="text-xs text-[#64748B]">Tutor virtual</dt>
                  <dd className="font-medium text-[#0E1726]">
                    {ACADEMIC_CREDITS.tutor}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="text-xs text-[#475569]">
                5 integrantes · {ACADEMIC_CREDITS.institution}
              </span>
              <button
                type="button"
                onClick={onOpenCredits}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#082B47] transition-colors hover:border-[#082B47] hover:bg-[#F2F5F8] whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Ver créditos y portada
              </button>
            </div>
          </aside>
        </div>

        {/* Full-width quiet institutional reference strip below the hero split */}
        <div className="mt-12 grid gap-6 border-t border-[#DDE3EA] pt-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#082B47]">
              R.O. 93
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Acuerdo Ministerial 295 vigente (2 de octubre de 2013)
            </p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#082B47]">
              4 áreas
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Flexibilidad curricular permitida en el Art. 17
            </p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#082B47]">
              8 especialistas
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Equipo multidisciplinario distrital UDAI (Art. 23)
            </p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#082B47]">
              10.º de EGB
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Caso práctico de Matemáticas (DCD M.4.1.39)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
