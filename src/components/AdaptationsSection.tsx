import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { ADAPTATION_CARDS } from '../data/content';

type DimensionKey = 'todos' | 'metodologia' | 'acceso' | 'evaluacionCondiciones' | 'objetivosDcd';

const DIMENSION_FILTERS: { id: DimensionKey; label: string }[] = [
  { id: 'todos', label: 'Ver las 4 categorías' },
  { id: 'metodologia', label: 'Metodología' },
  { id: 'acceso', label: 'Acceso y recursos' },
  { id: 'evaluacionCondiciones', label: 'Condiciones evaluativas' },
  { id: 'objetivosDcd', label: 'Objetivos y DCD' },
];

export function AdaptationsSection() {
  const [selectedDimension, setSelectedDimension] = useState<DimensionKey>('todos');

  return (
    <section
      id="adaptaciones"
      className="scroll-mt-16 border-b border-[#DDE3EA] bg-[#F8F9FA] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8A5B00]">
              Sección 03 · Niveles de intervención en el aula
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#082B47] lg:text-4xl">
              Clasificación de las adaptaciones curriculares
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Para no confundir los niveles de intervención en el aula, conviene distinguir si estamos cambiando el <em>cómo se enseña</em> o el <em>qué se evalúa</em>.
            </p>
          </div>
        </div>

        {/* Interactive highlight filter */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#475569]">
            Resaltar qué modifica:
          </span>
          <div className="inline-flex flex-wrap gap-1 rounded-lg bg-[#E4ECF3] p-1">
            {DIMENSION_FILTERS.map((opt) => {
              const active = selectedDimension === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedDimension(opt.id)}
                  className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#082B47] shadow-xs'
                      : 'text-[#475569] hover:text-[#082B47]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {ADAPTATION_CARDS.map((card) => {
            const matches =
              selectedDimension === 'todos' || card.modifies[selectedDimension];
            return (
              <article
                key={card.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-all duration-200 lg:p-7 ${
                  matches
                    ? 'border-[#DDE3EA] bg-white opacity-100'
                    : 'border-[#E2E6EC] bg-[#F1F4F8] opacity-45'
                } ${
                  selectedDimension !== 'todos' && matches
                    ? 'ring-2 ring-[#082B47]/20 border-[#082B47]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono font-semibold text-[#8A5B00]">
                      {card.index} · {card.levelLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-bold text-[#082B47]">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {card.description}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#334155]">
                    <span className="font-semibold text-[#082B47]">Ejemplos:</span>{' '}
                    {card.examples}
                  </p>
                </div>

                {/* Explicit dual-coded matrix (text + icon, never hue alone) */}
                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#EDF1F5] pt-4 text-xs">
                  {(
                    [
                      ['metodologia', 'Metodología'],
                      ['acceso', 'Acceso y recursos'],
                      ['evaluacionCondiciones', 'Condiciones eval.'],
                      ['objetivosDcd', 'Objetivos / DCD'],
                    ] as const
                  ).map(([key, label]) => {
                    const changed = card.modifies[key];
                    return (
                      <div key={key} className="flex items-center justify-between gap-2">
                        <dt className="text-[#475569]">{label}</dt>
                        <dd
                          className={`inline-flex items-center gap-1 font-medium whitespace-nowrap ${
                            changed ? 'text-[#082B47]' : 'text-[#64748B]'
                          }`}
                        >
                          {changed ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#8A5B00]" aria-hidden="true" />
                              <span>Ajusta</span>
                            </>
                          ) : (
                            <>
                              <Minus className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                              <span>Intacto</span>
                            </>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
