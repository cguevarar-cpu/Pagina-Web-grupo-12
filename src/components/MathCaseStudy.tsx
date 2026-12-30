import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  INCLUSIVE_RUBRIC,
  MATH_SCENARIOS,
  type MathScenario,
} from '../data/content';

function evaluateComparison(left: number, op: MathScenario['originalOp'], right: number): boolean {
  switch (op) {
    case '<':
      return left < right;
    case '<=':
      return left <= right;
    case '>':
      return left > right;
    case '>=':
      return left >= right;
  }
}

function opSymbol(op: MathScenario['originalOp']): string {
  switch (op) {
    case '<':
      return '<';
    case '<=':
      return '≤';
    case '>':
      return '>';
    case '>=':
      return '≥';
  }
}

function formatDecimalEs(n: number): string {
  return n.toFixed(2).replace('.', ',');
}

function formatNum(n: number): string {
  return n < 0 ? `−${Math.abs(n)}` : `${n}`;
}

export function MathCaseStudy() {
  const [scenarioId, setScenarioId] = useState<string>(MATH_SCENARIOS[0].id);
  const scenario =
    MATH_SCENARIOS.find((s) => s.id === scenarioId) ?? MATH_SCENARIOS[0];

  const [witness, setWitness] = useState<number>(scenario.sampleWitnessGood);
  const [rubricView, setRubricView] = useState<'comparativa' | 'tradicional' | 'inclusiva'>('comparativa');
  const [scores, setScores] = useState<Record<string, number>>({
    planteo: 0.25,
    sentido: 0.35,
    grafica: 0.25,
    contexto: 0.15,
  });

  const handleSelectScenario = (next: MathScenario) => {
    setScenarioId(next.id);
    setWitness(next.sampleWitnessGood);
  };

  // Number line coordinate mapping from [-7, 7] to [48, 592]
  const minDomain = -7;
  const maxDomain = 7;
  const xStart = 48;
  const xEnd = 592;
  const mapX = (val: number) =>
    xStart + ((val - minDomain) / (maxDomain - minDomain)) * (xEnd - xStart);

  const boundX = mapX(scenario.bound);
  const witnessX = mapX(witness);
  const isClosed = scenario.operator === '>=' || scenario.operator === '<=';
  const goesRight = scenario.operator === '>=' || scenario.operator === '>';

  const lhs = scenario.verifyLeft(witness);
  const rhs = scenario.verifyRight(witness);
  const satisfies = evaluateComparison(lhs, scenario.originalOp, rhs);

  const totalScore = Object.values(scores).reduce((sum, val) => sum + val, 0);

  return (
    <section
      id="caso-practico"
      className="scroll-mt-16 border-b border-[#DDE3EA] bg-[#F8F9FA] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#8A5B00]">
            Sección 05 · Aplicación didáctica — 10.º de EGB (Matemáticas)
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#082B47] lg:text-4xl">
            Caso práctico: alineación curricular en inecuaciones lineales
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            Un error habitual es trabajar con metodologías activas durante la clase y luego aplicar una prueba escrita tradicional que solo evalúa memorización mecánica. A continuación se presenta una secuencia alineada con la destreza y el indicador oficial.
          </p>
        </div>

        {/* Official DCD & Indicator reference block */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#DDE3EA] bg-white p-6">
            <p className="font-mono text-xs font-semibold text-[#8A5B00]">
              Destreza con Criterio de Desempeño · DCD M.4.1.39
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#0E1726]">
              Representar un intervalo en <span className="font-serif italic font-semibold">ℝ</span> de manera algebraica y gráfica, y reconocerlo como el conjunto solución de una inecuación de primer grado con una incógnita en <span className="font-serif italic font-semibold">ℝ</span>.
            </p>
          </div>

          <div className="rounded-xl border border-[#DDE3EA] bg-white p-6">
            <p className="font-mono text-xs font-semibold text-[#8A5B00]">
              Indicador de Evaluación · Ref. I.M.4.2.4
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#0E1726]">
              Resuelve problemas que requieran inecuaciones; utiliza las distintas notaciones para los intervalos y su representación gráfica.
            </p>
          </div>
        </div>

        {/* Interactive DUA Real Number Line Lab */}
        <div className="mt-8 rounded-xl border border-[#DDE3EA] bg-white p-6 lg:p-8">
          <div className="flex flex-col gap-4 border-b border-[#DDE3EA] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#8A5B00]">
                Secuencia DUA · Tiras de color y valor testigo
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#082B47]">
                Laboratorio interactivo de la recta real
              </h3>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-lg bg-[#E4ECF3] p-1">
              {MATH_SCENARIOS.map((item) => {
                const active = item.id === scenario.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectScenario(item)}
                    className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#082B47] shadow-xs'
                        : 'text-[#475569] hover:text-[#082B47]'
                    }`}
                  >
                    {item.originalLatex}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            <strong className="font-semibold text-[#082B47]">Secuencia en clase:</strong>{' '}
            Uso de tarjetas con símbolos de desigualdad y tiras de papel de colores para marcar límites abiertos o cerrados en la recta real, pidiendo a los estudiantes que justifiquen oralmente o en pizarra por qué cambia el sentido de la desigualdad al multiplicar o dividir por un número negativo.
          </p>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Interactive SVG number line + witness value slider */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#DDE3EA] bg-[#F8F9FA] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#082B47]">
                    Inecuación original: {scenario.originalLatex}
                  </span>
                  <span className="font-mono font-semibold text-[#8A5B00]">
                    Solución: {scenario.intervalNotation}
                  </span>
                </div>

                <svg
                  viewBox="0 0 640 165"
                  role="img"
                  aria-label={`Recta real mostrando el intervalo solución ${scenario.intervalNotation} y el valor testigo x igual a ${witness}`}
                  className="w-full rounded-md bg-white border border-[#E2E6EC]"
                >
                  {/* Shaded solution strip ("tira de color") */}
                  <rect
                    x={goesRight ? boundX : xStart - 16}
                    y={64}
                    width={goesRight ? xEnd + 16 - boundX : boundX - (xStart - 16)}
                    height={16}
                    fill="#D99A17"
                    opacity={0.28}
                    rx={3}
                  />

                  {/* Main axis line */}
                  <line
                    x1={24}
                    y1={72}
                    x2={616}
                    y2={72}
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  {/* Axis arrowheads */}
                  <polygon points="20,72 30,67 30,77" fill="#334155" />
                  <polygon points="620,72 610,67 610,77" fill="#334155" />

                  <text x="16" y="56" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                    −∞
                  </text>
                  <text x="602" y="56" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                    +∞
                  </text>

                  {/* Highlighted solution ray */}
                  <line
                    x1={boundX}
                    y1={72}
                    x2={goesRight ? xEnd + 12 : xStart - 12}
                    y2={72}
                    stroke="#082B47"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />

                  {/* Tick marks from -7 to 7 */}
                  {Array.from({ length: maxDomain - minDomain + 1 }, (_, i) => {
                    const val = minDomain + i;
                    const px = mapX(val);
                    const isZero = val === 0;
                    const isBound = val === scenario.bound;
                    return (
                      <g key={val}>
                        <line
                          x1={px}
                          y1={isZero ? 61 : 65}
                          x2={px}
                          y2={isZero ? 83 : 79}
                          stroke={isBound ? '#082B47' : '#64748B'}
                          strokeWidth={isBound || isZero ? 2 : 1}
                        />
                        <text
                          x={px}
                          y={104}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight={isBound ? 700 : 400}
                          fill={isBound ? '#082B47' : '#475569'}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {val < 0 ? `−${Math.abs(val)}` : val}
                        </text>
                      </g>
                    );
                  })}

                  {/* Endpoint marker: filled (closed) or hollow (open) */}
                  <circle
                    cx={boundX}
                    cy={72}
                    r={8}
                    fill={isClosed ? '#082B47' : '#FFFFFF'}
                    stroke="#082B47"
                    strokeWidth={3}
                  />
                  <text
                    x={boundX}
                    y={44}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#082B47"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {isClosed ? 'Límite cerrado [ ]' : 'Límite abierto ( )'}
                  </text>

                  {/* Witness value pin (routed cleanly below tick labels to prevent overlap) */}
                  <line
                    x1={witnessX}
                    y1={120}
                    x2={witnessX}
                    y2={109}
                    stroke={satisfies ? '#0E5A36' : '#A62323'}
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${witnessX},79 ${witnessX - 5},87 ${witnessX + 5},87`}
                    fill={satisfies ? '#0E5A36' : '#A62323'}
                  />
                  <circle
                    cx={witnessX}
                    cy={72}
                    r={5.5}
                    fill={satisfies ? '#0E5A36' : '#A62323'}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                  <text
                    x={witnessX}
                    y={135}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={satisfies ? '#0E5A36' : '#A62323'}
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    x = {formatNum(witness)}
                  </text>
                  <text
                    x={witnessX}
                    y={151}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={satisfies ? '#0E5A36' : '#A62323'}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {satisfies ? 'Cumple' : 'No cumple'}
                  </text>
                </svg>

                {/* Witness value slider */}
                <div className="mt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <label
                      htmlFor="witness-slider"
                      className="font-semibold text-[#082B47]"
                    >
                      Comprobar con valor testigo (x):{' '}
                      <span className="font-mono tabular-nums">
                        {witness < 0 ? `−${Math.abs(witness)}` : witness}
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setWitness(scenario.sampleWitnessGood)}
                        className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1 font-medium text-[#082B47] transition-colors hover:bg-[#F2F5F8]"
                      >
                        Probar válido ({formatNum(scenario.sampleWitnessGood)})
                      </button>
                      <button
                        type="button"
                        onClick={() => setWitness(scenario.sampleWitnessBad)}
                        className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1 font-medium text-[#082B47] transition-colors hover:bg-[#F2F5F8]"
                      >
                        Probar inválido ({formatNum(scenario.sampleWitnessBad)})
                      </button>
                    </div>
                  </div>
                  <input
                    id="witness-slider"
                    type="range"
                    min={-7}
                    max={7}
                    step={1}
                    value={witness}
                    onChange={(e) => setWitness(Number(e.target.value))}
                    className="edu-slider mt-2.5 w-full"
                  />
                </div>

                {/* Explicit dual-coded substitution readout */}
                <div
                  className={`mt-4 flex items-start gap-3 rounded-md border p-3.5 text-sm ${
                    satisfies
                      ? 'border-[#14532D]/25 bg-[#F0F8F3] text-[#14532D]'
                      : 'border-[#991B1B]/25 bg-[#FDF2F2] text-[#991B1B]'
                  }`}
                >
                  {satisfies ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {satisfies
                        ? 'Cumple la desigualdad original'
                        : 'No cumple la desigualdad original'}
                    </p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums">
                      Para x = {formatNum(witness)}: {formatNum(lhs)} {opSymbol(scenario.originalOp)} {formatNum(rhs)}{' '}
                      ({satisfies ? 'verdadero' : 'falso'})
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Step-by-step algebraic justification */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-lg border border-[#DDE3EA] bg-[#F8F9FA] p-4">
                <p className="text-xs font-semibold text-[#8A5B00]">
                  Contexto del problema
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  {scenario.contextProblem}
                </p>
              </div>

              <ol className="space-y-3">
                {scenario.steps.map((step, idx) => (
                  <li
                    key={step.expression}
                    className={`rounded-lg border p-4 ${
                      step.reversesSign
                        ? 'border-[#D99A17] bg-[#FCF8EE]'
                        : 'border-[#DDE3EA] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#8A5B00]">
                        Paso 0{idx + 1}
                      </span>
                      {step.reversesSign && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#082B47]">
                          <ArrowLeftRight className="h-3.5 w-3.5 text-[#8A5B00]" aria-hidden="true" />
                          Invierte el sentido
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                      {step.instruction}
                    </p>
                    <p className="mt-2 font-mono text-sm font-semibold text-[#082B47]">
                      {step.expression}
                    </p>
                    {step.note && (
                      <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                        {step.note}
                      </p>
                    )}
                  </li>
                ))}
              </ol>

              <p className="text-xs leading-relaxed text-[#475569]">
                <strong className="font-semibold text-[#082B47]">
                  Interpretación en contexto:
                </strong>{' '}
                {scenario.contextInterpretation}
              </p>
            </div>
          </div>
        </div>

        {/* Before vs After Rubric Comparison */}
        <div className="mt-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium text-[#8A5B00]">
                Evaluación alineada · Total 1,00 punto
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#082B47]">
                Comparativa de rúbrica: antes vs. después
              </h3>
            </div>

            <div className="inline-flex rounded-lg bg-[#E4ECF3] p-1 self-start md:self-auto">
              {(
                [
                  ['comparativa', 'Antes vs. Después'],
                  ['tradicional', 'Rúbrica tradicional'],
                  ['inclusiva', 'Rúbrica inclusiva'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={rubricView === id}
                  onClick={() => setRubricView(id)}
                  className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    rubricView === id
                      ? 'bg-white text-[#082B47] shadow-xs'
                      : 'text-[#475569] hover:text-[#082B47]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-6 grid gap-6 ${
              rubricView === 'comparativa' ? 'lg:grid-cols-12' : 'grid-cols-1'
            }`}
          >
            {/* Traditional Rubric */}
            {(rubricView === 'comparativa' || rubricView === 'tradicional') && (
              <div
                className={`rounded-xl border border-[#DDE3EA] bg-white p-6 ${
                  rubricView === 'comparativa' ? 'lg:col-span-5' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#DDE3EA] pb-3">
                  <h4 className="font-serif text-lg font-bold text-[#0E1726]">
                    El fallo de la rúbrica tradicional
                  </h4>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#64748B]">
                    1,00 pt
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-[#EDF1F5] text-sm">
                  <li className="flex items-center justify-between gap-4 py-3">
                    <span className="text-[#334155]">
                      Hallar el mcm o eliminar paréntesis
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-[#0E1726] whitespace-nowrap">
                      0,25 pt
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-4 py-3">
                    <span className="text-[#334155]">Proceso algebraico</span>
                    <span className="font-mono font-semibold tabular-nums text-[#0E1726] whitespace-nowrap">
                      0,50 pt
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-4 py-3">
                    <span className="text-[#334155]">Intervalo resultado</span>
                    <span className="font-mono font-semibold tabular-nums text-[#0E1726] whitespace-nowrap">
                      0,25 pt
                    </span>
                  </li>
                </ul>

                <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#991B1B]/20 bg-[#FDF2F2] p-4 text-sm leading-relaxed text-[#7F1D1D]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>
                    <strong>Problema:</strong> no evalúa la gráfica en la recta numérica, omite la comprensión en contexto y castiga el error de signo sin comprobar si el estudiante entendió el concepto.
                  </p>
                </div>
              </div>
            )}

            {/* Inclusive & Aligned Rubric with live teacher score calculator */}
            {(rubricView === 'comparativa' || rubricView === 'inclusiva') && (
              <div
                className={`rounded-xl border border-[#082B47]/30 bg-white p-6 ${
                  rubricView === 'comparativa' ? 'lg:col-span-7' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3EA] pb-3">
                  <h4 className="font-serif text-lg font-bold text-[#082B47]">
                    Rúbrica inclusiva y alineada
                  </h4>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#8A5B00]">
                    Total simulado: {formatDecimalEs(totalScore)} / 1,00 pt
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DDE3EA] text-xs font-semibold text-[#475569]">
                        <th className="py-2.5 pr-4">Criterio propuesto</th>
                        <th className="py-2.5 pr-4 text-right whitespace-nowrap">
                          Puntaje máx.
                        </th>
                        <th className="py-2.5 text-right whitespace-nowrap">
                          Simular nota
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EDF1F5]">
                      {INCLUSIVE_RUBRIC.map((row) => (
                        <tr key={row.id}>
                          <td className="py-3.5 pr-4 align-top">
                            <p className="font-semibold text-[#082B47]">
                              {row.criterion}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                              {row.justification}
                            </p>
                          </td>
                          <td className="py-3.5 pr-4 text-right align-top font-mono font-semibold tabular-nums text-[#0E1726] whitespace-nowrap">
                            {formatDecimalEs(row.maxPoints)} pt
                          </td>
                          <td className="py-3.5 text-right align-top">
                            <label className="sr-only" htmlFor={`score-${row.id}`}>
                              Puntaje asignado para {row.criterion}
                            </label>
                            <select
                              id={`score-${row.id}`}
                              value={scores[row.id] ?? row.maxPoints}
                              onChange={(e) =>
                                setScores((prev) => ({
                                  ...prev,
                                  [row.id]: Number(e.target.value),
                                }))
                              }
                              className="rounded-md border border-[#CBD5E1] bg-[#F8F9FA] px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-[#082B47]"
                            >
                              {row.options.map((opt) => (
                                <option key={opt.label} value={opt.score}>
                                  {opt.label} pt
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#082B47] px-4 py-3 text-white">
                  <span className="text-xs text-[#CBD5E1]">
                    Ajusta cada selector para simular una calificación inclusiva
                  </span>
                  <span className="font-mono text-base font-semibold tabular-nums text-[#E6B13E]">
                    {formatDecimalEs(totalScore)} / 1,00 pt
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
