import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import {
  EQUIVALENCE_TABLE,
  LEGAL_PILLARS,
  type LegalFilter,
} from '../data/content';

const FILTER_OPTIONS: { id: LegalFilter; label: string }[] = [
  { id: 'todos', label: 'Toda la norma' },
  { id: 'loei', label: 'LOEI' },
  { id: 'acuerdo295', label: 'Acuerdo 295' },
  { id: 'iee', label: 'Educación Especializada' },
];

export function LegalSection() {
  const [filter, setFilter] = useState<LegalFilter>('todos');
  const [regularStudents, setRegularStudents] = useState(24);
  const [counts, setCounts] = useState<Record<string, number>>({
    visual: 0,
    auditiva: 1,
    intelectual: 0,
    fisica: 0,
    autismo: 0,
  });

  const filteredPillars =
    filter === 'todos'
      ? LEGAL_PILLARS
      : LEGAL_PILLARS.filter((item) => item.source === filter);

  const neeRealCount = Object.values(counts).reduce((sum, n) => sum + n, 0);
  const neeEquivalentLoad = EQUIVALENCE_TABLE.reduce(
    (sum, row) => sum + (counts[row.id] ?? 0) * row.equivalent,
    0
  );
  const totalEquivalentRatio = regularStudents + neeEquivalentLoad;

  const updateCount = (id: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(10, (prev[id] ?? 0) + delta)),
    }));
  };

  const resetCalculator = () => {
    setRegularStudents(24);
    setCounts({
      visual: 0,
      auditiva: 0,
      intelectual: 0,
      fisica: 0,
      autismo: 0,
    });
  };

  return (
    <section
      id="marco-legal"
      className="border-b border-[#DDE3EA] bg-[#F8F9FA] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8A5B00]">
              Sección 01 · Sustento jurídico vigente
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#082B47] lg:text-4xl">
              Marco legal en Ecuador: ¿qué exige la normativa?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              El sistema educativo ecuatoriano respalda la inclusión de estudiantes con Necesidades Educativas Especiales (NEE), asociadas o no a la discapacidad, mediante obligaciones concretas para el Estado, las instituciones y el equipo docente.
            </p>
          </div>

          {/* Interactive filter control */}
          <div
            role="tablist"
            aria-label="Filtrar normativa por cuerpo legal"
            className="inline-flex flex-wrap gap-1 self-start rounded-lg bg-[#E4ECF3] p-1 md:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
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

        {/* Legal pillars grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredPillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col rounded-xl border border-[#DDE3EA] bg-white p-6 transition-colors hover:border-[#082B47]/40"
            >
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-mono font-medium text-[#8A5B00]">
                  {pillar.article}
                </span>
                <span className="text-[#64748B]">{pillar.sourceLabel}</span>
              </div>

              <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-[#082B47]">
                {pillar.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {pillar.summary}
              </p>

              {pillar.details && (
                <ul className="mt-4 space-y-1.5 border-t border-[#EDF1F5] pt-3.5 text-sm font-medium text-[#1E293B]">
                  {pillar.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Art. 13 Equivalence Table + Interactive Classroom Ratio Calculator */}
        <div
          id="ratio-aula"
          className="mt-14 grid items-stretch gap-8 lg:grid-cols-12"
        >
          {/* Official table */}
          <div className="flex flex-col rounded-xl border border-[#DDE3EA] bg-white p-6 lg:col-span-7 lg:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DDE3EA] pb-4">
              <div>
                <p className="font-mono text-xs font-medium text-[#8A5B00]">
                  Art. 13 · Acuerdo Ministerial 295
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#082B47]">
                  Tabla de equivalencias de atención en el aula
                </h3>
              </div>
              <span className="text-xs text-[#64748B]">
                Estudiantes sin discapacidad equivalentes
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              Para reconocer la carga de acompañamiento pedagógico y planificar el tamaño (ratio) del aula ordinaria en Ecuador, la normativa vigente establece la siguiente equivalencia:
            </p>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DDE3EA] text-xs font-semibold text-[#475569]">
                    <th className="py-3 pr-4">Condición / Discapacidad</th>
                    <th className="py-3 pr-4 text-right whitespace-nowrap">
                      Equivalencia
                    </th>
                    <th className="hidden py-3 sm:table-cell">Escala relativa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF1F5]">
                  {EQUIVALENCE_TABLE.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-[#0E1726]">
                          {row.condition}
                        </div>
                        <div className="mt-0.5 text-xs text-[#64748B]">
                          {row.note}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 text-right font-mono font-semibold tabular-nums text-[#082B47] whitespace-nowrap">
                        {row.equivalent} estudiantes
                      </td>
                      <td className="hidden w-40 py-3.5 sm:table-cell">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E4ECF3]">
                          <div
                            className="h-full rounded-full bg-[#082B47]"
                            style={{ width: `${(row.equivalent / 5) * 100}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive classroom ratio estimator */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DDE3EA] bg-white p-6 lg:col-span-5 lg:p-7">
            <div>
              <div className="flex items-start justify-between gap-3 border-b border-[#DDE3EA] pb-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#8A5B00]">
                    Herramienta docente
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#082B47]">
                    Simulador de ratio del aula
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetCalculator}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#DDE3EA] px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:bg-[#F1F4F8] hover:text-[#082B47] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reiniciar
                </button>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="regular-students-slider"
                    className="font-medium text-[#0E1726]"
                  >
                    Estudiantes sin discapacidad
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-[#082B47]">
                    {regularStudents}
                  </span>
                </div>
                <input
                  id="regular-students-slider"
                  type="range"
                  min={0}
                  max={40}
                  value={regularStudents}
                  onChange={(e) => setRegularStudents(Number(e.target.value))}
                  className="edu-slider mt-2.5 w-full"
                />
              </div>

              <div className="mt-5 divide-y divide-[#EDF1F5] border-t border-[#EDF1F5]">
                {EQUIVALENCE_TABLE.map((row) => {
                  const val = counts[row.id] ?? 0;
                  return (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="font-medium text-[#0E1726]">
                          {row.condition}
                        </span>
                        <span className="ml-2 font-mono text-xs tabular-nums text-[#64748B]">
                          ×{row.equivalent}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          aria-label={`Restar estudiante con ${row.condition}`}
                          onClick={() => updateCount(row.id, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD5E1] text-[#082B47] transition-colors hover:bg-[#F1F4F8] disabled:opacity-40"
                          disabled={val === 0}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-sm font-semibold tabular-nums text-[#0E1726]">
                          {val}
                        </span>
                        <button
                          type="button"
                          aria-label={`Sumar estudiante con ${row.condition}`}
                          onClick={() => updateCount(row.id, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD5E1] text-[#082B47] transition-colors hover:bg-[#F1F4F8]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-[#082B47] p-4 text-white">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs text-[#CBD5E1]">
                  Carga equivalente total
                </span>
                <span className="font-mono text-3xl font-semibold tabular-nums text-[#E6B13E]">
                  {totalEquivalentRatio}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2 text-xs text-[#E2E8F0]">
                <span className="tabular-nums">
                  Matrícula real: {regularStudents + neeRealCount} estudiantes
                </span>
                <span className="tabular-nums">
                  Aporte NEE: +{neeEquivalentLoad} equiv.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
