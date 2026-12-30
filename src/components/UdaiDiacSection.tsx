import { DIAC_STEPS, UDAI_FUNCTIONS, UDAI_TEAM } from '../data/content';

export function UdaiDiacSection() {
  const totalMembers = UDAI_TEAM.reduce((sum, m) => sum + m.count, 0);

  return (
    <section
      id="udai-diac"
      className="scroll-mt-16 border-b border-[#DDE3EA] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#8A5B00]">
            Sección 02 · Acompañamiento técnico y normativo
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#082B47] lg:text-4xl">
            ¿Quién apoya al docente? Las UDAI y el DIAC
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            La inclusión educativa no recae en solitario sobre el docente de aula. El Acuerdo Ministerial 295 articula equipos técnicos distritales y un documento rector individual para coordinar los apoyos pedagógicos.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Column 1: UDAI */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DDE3EA] bg-[#F8F9FA] p-6 lg:col-span-7 lg:p-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DDE3EA] pb-4">
                <h3 className="font-serif text-2xl font-bold text-[#082B47]">
                  Unidades de Apoyo a la Inclusión (UDAI)
                </h3>
                <span className="font-mono text-xs font-medium text-[#8A5B00]">
                  Arts. 22 – 25
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                Implementadas a nivel distrital (Art. 22), están conformadas por un equipo multidisciplinario de{' '}
                <strong className="font-semibold text-[#082B47]">
                  {totalMembers} especialistas (Art. 23)
                </strong>
                :
              </p>

              {/* Team roster visual table */}
              <div className="mt-4 divide-y divide-[#DDE3EA] rounded-lg border border-[#DDE3EA] bg-white">
                {UDAI_TEAM.map((member) => (
                  <div
                    key={member.role}
                    className="flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0E1726]">
                        {member.role}
                      </p>
                      <p className="text-xs text-[#64748B]">{member.detail}</p>
                    </div>
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#082B47] shrink-0">
                      {member.count}
                    </span>
                  </div>
                ))}
              </div>

              <h4 className="mt-7 text-sm font-semibold text-[#082B47]">
                Funciones clave (Art. 24)
              </h4>
              <ol className="mt-3 space-y-3">
                {UDAI_FUNCTIONS.map((fn, index) => (
                  <li key={fn} className="flex gap-3 text-sm leading-relaxed text-[#334155]">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#8A5B00] pt-0.5 shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{fn}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 rounded-lg border border-[#E6B13E]/60 bg-[#FCF8EE] p-4 text-sm leading-relaxed text-[#453106]">
              <strong className="font-semibold text-[#082B47]">
                Prohibición expresa de etiquetado:
              </strong>{' '}
              la evaluación psicopedagógica de la UDAI orienta apoyos educativos; la norma prohíbe usarla para emitir diagnósticos clínicos, síndromes o clasificaciones psicopatológicas.
            </div>
          </div>

          {/* Column 2: DIAC */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DDE3EA] bg-white p-6 lg:col-span-5 lg:p-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DDE3EA] pb-4">
                <h3 className="font-serif text-2xl font-bold text-[#082B47]">
                  El DIAC
                </h3>
                <span className="font-mono text-xs font-medium text-[#8A5B00]">
                  Instrumento técnico
                </span>
              </div>

              <p className="mt-4 text-sm font-semibold text-[#082B47]">
                Documento Individual de Adaptaciones Curriculares
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Es el instrumento técnico normativo en Ecuador. Lo elaboran las UDAI con base en la evaluación psicopedagógica, y lo ejecutan los docentes de aula ordinaria para brindar atención de calidad y calidez a cada estudiante.
              </p>

              {/* 4-step clean vertical pathway */}
              <div className="mt-7 space-y-5">
                {DIAC_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex gap-4 border-b border-[#EDF1F5] pb-5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F2F5F8] font-mono text-xs font-semibold tabular-nums text-[#082B47]">
                      {item.step}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-[#082B47]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-[#8A5B00]">
                        Responsable: {item.actor}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[#DDE3EA] pt-4 text-xs leading-relaxed text-[#64748B]">
              Articulación clave: el DIAC garantiza trazabilidad entre la evaluación distrital, la planificación microcurricular y la evaluación inclusiva en clase.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
