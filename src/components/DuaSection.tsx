import { useState } from 'react';
import { DUA_PILLARS } from '../data/content';

type RampUser = 'silla' | 'coche' | 'maleta' | 'movilidad';

const RAMP_USERS: {
  id: RampUser;
  label: string;
  insight: string;
}[] = [
  {
    id: 'silla',
    label: 'Silla de ruedas',
    insight:
      'Para quien necesita accesibilidad física, la rampa es indispensable: sin ella, el edificio queda bloqueado.',
  },
  {
    id: 'coche',
    label: 'Coche de bebé',
    insight:
      'Familias y acompañantes con coches infantiles se benefician del mismo diseño sin pedir un permiso especial.',
  },
  {
    id: 'maleta',
    label: 'Maleta con ruedas',
    insight:
      'Estudiantes y docentes que transportan materiales pesados avanzan con mayor seguridad y autonomía.',
  },
  {
    id: 'movilidad',
    label: 'Adulto mayor o lesión',
    insight:
      'Quien atraviesa una dificultad temporal encuentra un acceso inmediato, exactamente igual que en las NEE transitorias.',
  },
];

export function DuaSection() {
  const [activeUser, setActiveUser] = useState<RampUser>('silla');
  const activeInfo = RAMP_USERS.find((u) => u.id === activeUser) ?? RAMP_USERS[0];

  return (
    <section
      id="dua"
      className="scroll-mt-16 border-b border-[#DDE3EA] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#8A5B00]">
            Sección 04 · Diseño proactivo desde la planificación
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#082B47] lg:text-4xl">
            Diseño Universal para el Aprendizaje (DUA) en el aula
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            En lugar de planificar una clase rígida para el «estudiante promedio» y luego parcharla con adaptaciones individuales, el DUA propone diseñar clases flexibles desde el inicio. Igual que una rampa de acceso en un edificio beneficia a todos —no solo a quien usa silla de ruedas—, el DUA elimina barreras para todo el grupo.
          </p>
        </div>

        {/* Interactive architectural analogy diagram */}
        <div className="mt-10 rounded-xl border border-[#DDE3EA] bg-[#F8F9FA] p-6 lg:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <figure>
                <svg
                  viewBox="0 0 640 240"
                  role="img"
                  aria-label="Diagrama arquitectónico comparando una escalera rígida con una rampa de acceso universal"
                  className="w-full rounded-lg border border-[#DDE3EA] bg-white"
                >
                  {/* Subtle sky grid */}
                  <defs>
                    <pattern
                      id="duaGrid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#F1F5F9"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="240" fill="url(#duaGrid)" />

                  {/* Building facade on right */}
                  <rect x="470" y="34" width="140" height="168" fill="#082B47" rx="3" />
                  <rect x="506" y="72" width="68" height="84" fill="#F2F5F8" rx="2" />
                  <line x1="540" y1="72" x2="540" y2="156" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text
                    x="540"
                    y="58"
                    textAnchor="middle"
                    fill="#E6B13E"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    AULA / APRENDIZAJE
                  </text>

                  {/* Ground line */}
                  <line x1="20" y1="202" x2="620" y2="202" stroke="#94A3B8" strokeWidth="1.5" />

                  {/* Rigid staircase background shadow (traditional single track) */}
                  <path
                    d="M 370 202 L 370 186 L 395 186 L 395 171 L 420 171 L 420 156 L 470 156 L 470 202 Z"
                    fill="#E2E8F0"
                  />
                  <text
                    x="418"
                    y="194"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Solo escalera
                  </text>

                  {/* Universal ramp */}
                  <path
                    d="M 56 202 L 470 156 L 470 165 L 56 202 Z"
                    fill="#D99A17"
                    opacity="0.22"
                  />
                  <line
                    x1="56"
                    y1="202"
                    x2="470"
                    y2="156"
                    stroke="#082B47"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {/* Handrail */}
                  <line
                    x1="68"
                    y1="176"
                    x2="462"
                    y2="132"
                    stroke="#D99A17"
                    strokeWidth="2.5"
                    strokeDasharray="0"
                  />
                  {[120, 210, 300, 390].map((x) => {
                    const yTop = 176 - ((x - 68) / (462 - 68)) * 44;
                    const yBot = 202 - ((x - 56) / (470 - 56)) * 46;
                    return (
                      <line
                        key={x}
                        x1={x}
                        y1={yTop}
                        x2={x}
                        y2={yBot}
                        stroke="#D99A17"
                        strokeWidth="1.5"
                      />
                    );
                  })}

                  {/* Active highlighted position markers along the ramp */}
                  {RAMP_USERS.map((u, idx) => {
                    const x = 115 + idx * 92;
                    const yRamp = 202 - ((x - 56) / (470 - 56)) * 46;
                    const yRail = 176 - ((x - 68) / (462 - 68)) * 44;
                    const isSelected = activeUser === u.id;
                    return (
                      <g
                        key={u.id}
                        transform={`translate(${x}, ${yRail - 28})`}
                        role="button"
                        tabIndex={0}
                        aria-label={`Ver perfil ${idx + 1}: ${u.label}`}
                        aria-pressed={isSelected}
                        onClick={() => setActiveUser(u.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveUser(u.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <line
                          x1="0"
                          y1={isSelected ? 17 : 13}
                          x2="0"
                          y2={yRamp - (yRail - 28)}
                          stroke={isSelected ? '#082B47' : '#CBD5E1'}
                          strokeWidth="1.5"
                          strokeDasharray="2 2"
                        />
                        <circle
                          cx="0"
                          cy="0"
                          r={isSelected ? 17 : 13}
                          fill={isSelected ? '#082B47' : '#FFFFFF'}
                          stroke={isSelected ? '#D99A17' : '#94A3B8'}
                          strokeWidth={isSelected ? 3 : 1.5}
                        />
                        <text
                          x="0"
                          y="4"
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill={isSelected ? '#FFFFFF' : '#334155'}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {idx + 1}
                        </text>
                        {isSelected && (
                          <text
                            x="0"
                            y="-26"
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="600"
                            fill="#082B47"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            {u.label}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  <text
                    x="28"
                    y="30"
                    fill="#64748B"
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Analogía arquitectónica: acceso universal desde el diseño
                  </text>
                </svg>
                <figcaption className="mt-2 font-serif text-xs italic text-[#64748B]">
                  Fig. 1 — Selecciona cada punto (1–4) para ver cómo una sola rampa elimina barreras para diversos perfiles de usuario, igual que el DUA en el aula.
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#8A5B00]">
                  Explorar perfiles beneficiados
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {RAMP_USERS.map((u, idx) => {
                    const selected = activeUser === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveUser(u.id)}
                        className={`min-h-[42px] rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-[#082B47] bg-[#082B47] text-white'
                            : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#082B47] hover:text-[#082B47]'
                        }`}
                      >
                        <span className="mr-1.5 font-mono opacity-80">
                          {idx + 1}.
                        </span>
                        {u.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-lg border border-[#DDE3EA] bg-white p-4">
                  <p className="font-serif text-base font-bold text-[#082B47]">
                    {activeInfo.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {activeInfo.insight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 DUA Pillars in columns */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {DUA_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col rounded-xl border border-[#DDE3EA] bg-white p-6 lg:p-7"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-[#8A5B00]">
                  Pilar {pillar.index}
                </span>
                <span className="text-[#64748B]">{pillar.question}</span>
              </div>

              <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-[#082B47]">
                {pillar.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {pillar.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#EDF1F5] pt-4 text-sm text-[#334155]">
                {pillar.strategies.map((strategy) => (
                  <li key={strategy} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99A17]"
                      aria-hidden="true"
                    />
                    <span>{strategy}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
