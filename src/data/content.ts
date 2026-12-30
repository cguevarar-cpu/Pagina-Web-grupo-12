export type LegalFilter = 'todos' | 'loei' | 'acuerdo295' | 'iee';

export interface LegalPillar {
  id: string;
  source: Exclude<LegalFilter, 'todos'>;
  sourceLabel: string;
  article: string;
  title: string;
  summary: string;
  details?: string[];
}

export interface EquivalenceRow {
  id: string;
  condition: string;
  equivalent: number;
  note: string;
}

export interface UdaiMember {
  role: string;
  count: number;
  detail: string;
}

export interface AdaptationCard {
  id: string;
  index: string;
  title: string;
  description: string;
  examples: string;
  modifies: {
    metodologia: boolean;
    acceso: boolean;
    evaluacionCondiciones: boolean;
    objetivosDcd: boolean;
  };
  levelLabel: string;
}

export interface DuaPillar {
  id: string;
  index: string;
  question: string;
  title: string;
  description: string;
  strategies: string[];
}

export interface MathScenario {
  id: string;
  label: string;
  originalLatex: string;
  contextProblem: string;
  steps: {
    instruction: string;
    expression: string;
    reversesSign?: boolean;
    note?: string;
  }[];
  /** Final inequality is of the form x <op> bound */
  operator: '<' | '<=' | '>' | '>=';
  bound: number;
  intervalNotation: string;
  verifyLeft: (x: number) => number;
  verifyRight: (x: number) => number;
  originalOp: '<' | '<=' | '>' | '>=';
  sampleWitnessGood: number;
  sampleWitnessBad: number;
  contextInterpretation: string;
}

export interface RubricCriterion {
  id: string;
  criterion: string;
  maxPoints: number;
  justification: string;
  options: { label: string; score: number }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  citation: string;
}

export const ACADEMIC_CREDITS = {
  institution: 'UNEMI Posgrados',
  university: 'Universidad Estatal de Milagro',
  program: 'Maestría en Educación de Bachillerato',
  mention: 'Pedagogía de la Matemática',
  assignment: 'Tarea Grupal #3',
  group: 'Grupo 12',
  module: 'Planificación, Innovación y Gestión Curricular',
  teacher: 'MSc. Verónica J. Zaldumbide López',
  tutor: 'MSc. Valeria Andrea Alcivar Román',
  members: [
    'Ronald Ivan Bastidas Palacios',
    'Elvis Arturo Calderon Mallitaxi',
    'Christian Edison Guevara Ramirez',
    'Freddy Eduardo Peralta Ochoa',
    'Alexander Fausto Piedra Boada',
  ],
  logoSrc: '/assets/aistudio/Logo_para_posgrado_800acf9c.png',
  coverSheetSrc: '/assets/aistudio/imagen_77a95d16.png',
};

export const LEGAL_PILLARS: LegalPillar[] = [
  {
    id: 'loei-2e',
    source: 'loei',
    sourceLabel: 'LOEI',
    article: 'Art. 2, literal e)',
    title: 'Atención prioritaria y especializada',
    summary:
      'Reconoce la atención e integración prioritaria y especializada de niñas, niños y adolescentes con discapacidad o enfermedades catastróficas de alta complejidad.',
  },
  {
    id: 'loei-6o',
    source: 'loei',
    sourceLabel: 'LOEI',
    article: 'Art. 6, literal o)',
    title: 'Obligación estatal de adaptar el currículo',
    summary:
      'Establece como obligación del Estado elaborar y ejecutar las adaptaciones curriculares necesarias para garantizar la inclusión y permanencia dentro del sistema educativo.',
  },
  {
    id: 'loei-47',
    source: 'loei',
    sourceLabel: 'LOEI',
    article: 'Art. 47',
    title: 'Eliminación integral de barreras',
    summary:
      'Dispone que tanto la educación formal como la no formal deben eliminar las barreras de aprendizaje en los componentes afectivo, cognitivo y psicomotriz, impidiendo que una necesidad educativa sea un obstáculo para el acceso a la educación.',
  },
  {
    id: 'am-1-2',
    source: 'acuerdo295',
    sourceLabel: 'Acuerdo Ministerial 295',
    article: 'Arts. 1 y 2',
    title: 'Ámbito de regulación nacional',
    summary:
      'Regula la atención a estudiantes con Necesidades Educativas Especiales (NEE) en establecimientos de educación escolarizada ordinaria y en Instituciones de Educación Especializada (IEE), conforme al Registro Oficial 93.',
  },
  {
    id: 'am-14-15',
    source: 'acuerdo295',
    sourceLabel: 'Acuerdo Ministerial 295',
    article: 'Arts. 14 y 15',
    title: 'Responsabilidades de instituciones y docentes',
    summary:
      'Define el deber de las instituciones ordinarias, directivos y docentes: fomentar la cultura inclusiva, responder a la heterogeneidad del grupo, desarrollar adaptaciones curriculares en el aula y orientar a las familias.',
  },
  {
    id: 'am-17',
    source: 'acuerdo295',
    sourceLabel: 'Acuerdo Ministerial 295',
    article: 'Art. 17',
    title: 'Flexibilidad curricular en cuatro áreas',
    summary:
      'Permite adaptar el currículo escolar según las necesidades educativas del estudiante en cuatro dimensiones concretas:',
    details: [
      '1. Objetivos y contenidos.',
      '2. Metodología, estrategias y recursos.',
      '3. Secuencia y temporalidad.',
      '4. Evaluación y criterios de promoción.',
    ],
  },
  {
    id: 'am-18',
    source: 'acuerdo295',
    sourceLabel: 'Acuerdo Ministerial 295',
    article: 'Art. 18',
    title: 'Evaluación inclusiva con apoyos específicos',
    summary:
      'Exige considerar los requerimientos transitorios, los estilos de aprendizaje y los apoyos tecnológicos o no tecnológicos propios de cada discapacidad, como la lengua de señas ecuatoriana, el sistema braille o ayudas específicas de comunicación.',
  },
  {
    id: 'iee-ultima-instancia',
    source: 'iee',
    sourceLabel: 'Educación Especializada',
    article: 'Acuerdo 295 · Art. 25',
    title: 'Derivación a IEE como última instancia',
    summary:
      'La derivación a una Institución de Educación Especializada (IEE) está reservada únicamente para casos donde una evaluación multidisciplinaria integral determine que la inclusión en el aula ordinaria no es viable.',
  },
];

export const EQUIVALENCE_TABLE: EquivalenceRow[] = [
  {
    id: 'visual',
    condition: 'Discapacidad Visual',
    equivalent: 3,
    note: 'Requiere accesibilidad tiflológica, braille o macrotipo.',
  },
  {
    id: 'auditiva',
    condition: 'Discapacidad Auditiva',
    equivalent: 2,
    note: 'Apoyos visuales, lengua de señas ecuatoriana o mediación comunicativa.',
  },
  {
    id: 'intelectual',
    condition: 'Discapacidad Intelectual',
    equivalent: 4,
    note: 'Acompañamiento pedagógico cercano y posibles ajustes al currículo.',
  },
  {
    id: 'fisica',
    condition: 'Discapacidad Física',
    equivalent: 2,
    note: 'Adaptaciones espaciales, de mobiliario y acceso tecnológico.',
  },
  {
    id: 'autismo',
    condition: 'Autismo',
    equivalent: 5,
    note: 'Estructuración ambiental, anticipación y apoyo comunicativo especializado.',
  },
];

export const UDAI_TEAM: UdaiMember[] = [
  { role: 'Psicólogos educativos', count: 2, detail: 'Uno de ellos coordina la unidad distrital.' },
  { role: 'Pedagogos', count: 2, detail: 'Especialistas en diseño y adaptación curricular.' },
  { role: 'Psicólogo clínico', count: 1, detail: 'Soporte emocional e integral sin etiquetado.' },
  { role: 'Terapistas de lenguaje', count: 2, detail: 'Comunicación alternativa y lengua de señas.' },
  { role: 'Terapista ocupacional', count: 1, detail: 'Autonomía, acceso sensorial y ayudas técnicas.' },
];

export const UDAI_FUNCTIONS: string[] = [
  'Evaluar fortalezas, debilidades y formas de aprendizaje de los estudiantes con NEE (asociadas o no a la discapacidad). Importante: la norma prohíbe usar esta evaluación para etiquetar trastornos, síndromes o clasificaciones psicopatológicas.',
  'Brindar intervención psicopedagógica y seguimiento continuo al progreso del estudiante.',
  'Orientar a los docentes sobre estrategias de aula, adaptaciones curriculares y evaluación diferenciada.',
  'Determinar junto con los equipos de las IEE la posibilidad de ingreso o cambio entre educación ordinaria y especializada (Art. 25).',
];

export const DIAC_STEPS = [
  {
    step: '01',
    title: 'Evaluación psicopedagógica',
    actor: 'UDAI distrital',
    detail: 'Identifica fortalezas, barreras y estilo de aprendizaje sin diagnósticos etiquetadores.',
  },
  {
    step: '02',
    title: 'Elaboración del DIAC',
    actor: 'UDAI + equipo docente',
    detail: 'Consigna los acuerdos técnicos, apoyos y adaptaciones necesarias para el período.',
  },
  {
    step: '03',
    title: 'Ejecución en aula ordinaria',
    actor: 'Docentes de asignatura',
    detail: 'Aplica las estrategias metodológicas, de acceso y evaluación con calidad y calidez.',
  },
  {
    step: '04',
    title: 'Seguimiento y revisión',
    actor: 'UDAI · Institución · Familia',
    detail: 'Verifica la efectividad de las adaptaciones y actualiza los apoyos según la evolución.',
  },
];

export const ADAPTATION_CARDS: AdaptationCard[] = [
  {
    id: 'metodologicas',
    index: '01',
    title: 'Adaptaciones Metodológicas',
    description:
      'Cambian cómo se presenta la información y cómo realiza la tarea el estudiante. Mantienen intactos los contenidos, destrezas y criterios de evaluación.',
    examples: 'Aprendizaje cooperativo, consignas paso a paso, organizadores gráficos, manipulación concreta.',
    modifies: {
      metodologia: true,
      acceso: false,
      evaluacionCondiciones: false,
      objetivosDcd: false,
    },
    levelLabel: 'Grado 2 · No significativa',
  },
  {
    id: 'acceso',
    index: '02',
    title: 'Adaptaciones de Acceso',
    description:
      'Incorporan recursos espaciales, materiales o tecnológicos para eliminar barreras físicas o sensoriales en el entorno escolar.',
    examples: 'Sistema braille, lengua de señas ecuatoriana, lectores de pantalla, formatos macrotipo o mobiliario adaptado.',
    modifies: {
      metodologia: false,
      acceso: true,
      evaluacionCondiciones: false,
      objetivosDcd: false,
    },
    levelLabel: 'Grado 1 · Acceso al currículo',
  },
  {
    id: 'evaluacion',
    index: '03',
    title: 'Adaptaciones en la Evaluación',
    description:
      'Ajustan las condiciones de evaluación sin bajar el nivel de exigencia de lo que se mide ni alterar el indicador de logro.',
    examples: 'Tiempo adicional, consignas fragmentadas, cambio de prueba escrita a oral o uso de material concreto.',
    modifies: {
      metodologia: false,
      acceso: false,
      evaluacionCondiciones: true,
      objetivosDcd: false,
    },
    levelLabel: 'Grado 2 · Condiciones de prueba',
  },
  {
    id: 'significativas',
    index: '04',
    title: 'Adaptaciones Curriculares Significativas (DIAC)',
    description:
      'Modifican los objetivos, contenidos esenciales (DCD) y criterios de evaluación. Requieren una evaluación psicopedagógica formal y se aplican como último recurso.',
    examples: 'Priorización o modificación de destrezas con criterio de desempeño respaldada formalmente en el DIAC.',
    modifies: {
      metodologia: true,
      acceso: true,
      evaluacionCondiciones: true,
      objetivosDcd: true,
    },
    levelLabel: 'Grado 3 · Último recurso',
  },
];

export const DUA_PILLARS: DuaPillar[] = [
  {
    id: 'representacion',
    index: '01',
    question: 'El qué del aprendizaje',
    title: 'Múltiples formas de representación',
    description:
      'Presentar la información en diversos canales perceptivos para que cada estudiante acceda al concepto sin depender de un único formato textual.',
    strategies: [
      'Formatos visuales, esquemas y rectas numéricas de colores.',
      'Explicaciones auditivas y mediación oral clara.',
      'Recursos manipulativos y material concreto en el aula.',
    ],
  },
  {
    id: 'accion-expresion',
    index: '02',
    question: 'El cómo del aprendizaje',
    title: 'Múltiples formas de acción y expresión',
    description:
      'Ofrecer alternativas variadas para que los estudiantes organicen sus ideas y demuestren lo que comprenden más allá del examen memorístico tradicional.',
    strategies: [
      'Resoluciones escritas o en pizarra compartida.',
      'Exposiciones orales y justificación conceptual verbal.',
      'Maquetas, tiras de color o resolución guiada por pasos.',
    ],
  },
  {
    id: 'implicacion',
    index: '03',
    question: 'El porqué del aprendizaje',
    title: 'Múltiples formas de implicación',
    description:
      'Conectar el contenido con situaciones reales y sostener la motivación intrínseca reduciendo la ansiedad frente al error.',
    strategies: [
      'Trabajo colaborativo con roles complementarios.',
      'Retos graduados acordes al ritmo de progreso.',
      'Pautas de autoevaluación y retroalimentación oportuna.',
    ],
  },
];

export const MATH_SCENARIOS: MathScenario[] = [
  {
    id: 'negativo',
    label: 'Con cambio de signo (−2x + 4 ≤ 10)',
    originalLatex: '−2x + 4 ≤ 10',
    contextProblem:
      'En una jornada escolar, un presupuesto de reserva disminuye en $2 por cada ficha adicional utilizada. Si inicia en 4 unidades extra y no debe superar un déficit equivalente a 10 en la escala de balance, ¿qué valores de x mantienen válida la desigualdad?',
    steps: [
      {
        instruction: 'Despejamos el término constante restando 4 en ambos miembros.',
        expression: '−2x ≤ 10 − 4  ⇒  −2x ≤ 6',
      },
      {
        instruction: 'Dividimos ambos miembros por −2. Al dividir por un número negativo, el orden en la recta real se invierte.',
        expression: 'x ≥ 6 / (−2)  ⇒  x ≥ −3',
        reversesSign: true,
        note: 'Ejemplo intuitivo: 4 < 6 es verdadero, pero al multiplicar por −1 obtenemos −4 > −6.',
      },
      {
        instruction: 'Representamos con tira cerrada en −3 (porque incluye el igual) hacia +∞.',
        expression: 'S = [−3, +∞)',
      },
    ],
    operator: '>=',
    bound: -3,
    intervalNotation: '[−3, +∞)',
    verifyLeft: (x) => -2 * x + 4,
    verifyRight: () => 10,
    originalOp: '<=',
    sampleWitnessGood: 0,
    sampleWitnessBad: -5,
    contextInterpretation:
      'Todo número real mayor o igual que −3 (incluido el límite −3) satisface la condición del modelo; por ejemplo, x = 0 da 4 ≤ 10.',
  },
  {
    id: 'estricto',
    label: 'Límite abierto (−x − 1 > 2)',
    originalLatex: '−x − 1 > 2',
    contextProblem:
      'Determina el conjunto de valores reales x cuya temperatura ajustada (−x − 1) supera estrictamente los 2 °C.',
    steps: [
      {
        instruction: 'Sumamos 1 en ambos miembros para aislar −x.',
        expression: '−x > 2 + 1  ⇒  −x > 3',
      },
      {
        instruction: 'Multiplicamos ambos miembros por −1, invirtiendo el sentido de la desigualdad estricta.',
        expression: 'x < −3',
        reversesSign: true,
        note: 'Como el signo es estricto (<), el extremo −3 queda abierto: no pertenece al conjunto solución.',
      },
      {
        instruction: 'Marcamos el límite abierto en −3 y sombreamos hacia −∞.',
        expression: 'S = (−∞, −3)',
      },
    ],
    operator: '<',
    bound: -3,
    intervalNotation: '(−∞, −3)',
    verifyLeft: (x) => -x - 1,
    verifyRight: () => 2,
    originalOp: '>',
    sampleWitnessGood: -5,
    sampleWitnessBad: 0,
    contextInterpretation:
      'Solo valores estrictamente menores que −3 cumplen la condición (en x = −3 se obtiene 2 > 2, que es falso).',
  },
  {
    id: 'directo',
    label: 'Sin cambio de signo (2x − 1 < 5)',
    originalLatex: '2x − 1 < 5',
    contextProblem:
      'Una producción planificada duplica las unidades x menos una muestra de control, debiendo mantenerse por debajo de 5 unidades.',
    steps: [
      {
        instruction: 'Sumamos 1 en ambos miembros de la desigualdad.',
        expression: '2x < 5 + 1  ⇒  2x < 6',
      },
      {
        instruction: 'Dividimos ambos miembros por 2 (positivo). El sentido de la desigualdad se conserva.',
        expression: 'x < 3',
        reversesSign: false,
        note: 'Dividir por un valor positivo mantiene el orden relativo en la recta numérica.',
      },
      {
        instruction: 'Representamos con extremo abierto en 3 hacia −∞.',
        expression: 'S = (−∞, 3)',
      },
    ],
    operator: '<',
    bound: 3,
    intervalNotation: '(−∞, 3)',
    verifyLeft: (x) => 2 * x - 1,
    verifyRight: () => 5,
    originalOp: '<',
    sampleWitnessGood: 1,
    sampleWitnessBad: 4,
    contextInterpretation:
      'Cualquier valor menor que 3 mantiene el indicador por debajo de 5; por ejemplo, x = 1 produce 1 < 5.',
  },
];

export const INCLUSIVE_RUBRIC: RubricCriterion[] = [
  {
    id: 'planteo',
    criterion: 'Planteo y reducción algebraica',
    maxPoints: 0.25,
    justification: 'Evalúa la simplificación y el manejo sintáctico del problema.',
    options: [
      { label: '0,00', score: 0 },
      { label: '0,10', score: 0.1 },
      { label: '0,20', score: 0.2 },
      { label: '0,25', score: 0.25 },
    ],
  },
  {
    id: 'sentido',
    criterion: 'Sentido de desigualdad y comprobación con valor testigo',
    maxPoints: 0.35,
    justification:
      'Premia la justificación conceptual del cambio de signo y la verificación en la inecuación original.',
    options: [
      { label: '0,00', score: 0 },
      { label: '0,15', score: 0.15 },
      { label: '0,25', score: 0.25 },
      { label: '0,35', score: 0.35 },
    ],
  },
  {
    id: 'grafica',
    criterion: 'Gráfica en la recta numérica y notación del intervalo',
    maxPoints: 0.25,
    justification:
      'Garantiza la articulación entre el lenguaje gráfico y la notación de conjuntos exigida por el indicador.',
    options: [
      { label: '0,00', score: 0 },
      { label: '0,10', score: 0.1 },
      { label: '0,20', score: 0.2 },
      { label: '0,25', score: 0.25 },
    ],
  },
  {
    id: 'contexto',
    criterion: 'Interpretación breve en contexto',
    maxPoints: 0.15,
    justification:
      'Transforma el ejercicio abstracto en resolución de problemas cotidianos.',
    options: [
      { label: '0,00', score: 0 },
      { label: '0,08', score: 0.08 },
      { label: '0,15', score: 0.15 },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-etiqueta',
    question: '¿La evaluación de la UDAI sirve para poner una etiqueta o diagnóstico clínico?',
    answer:
      'No. El Art. 24 del Acuerdo Ministerial 295 prohíbe expresamente que la evaluación de la UDAI se use para delimitar trastornos, síndromes o clasificaciones psicopatológicas.',
    citation: 'Acuerdo Ministerial 295 · Art. 24',
  },
  {
    id: 'faq-familias',
    question: '¿Qué papel cumplen las familias en Ecuador?',
    answer:
      'Según el Art. 19 del Acuerdo 295, son actores activos que deben velar por la inclusión de sus representados, respetar las propuestas curriculares y mantener una buena relación con la institución.',
    citation: 'Acuerdo Ministerial 295 · Art. 19',
  },
  {
    id: 'faq-visual-auditiva',
    question: '¿Cómo se evalúa a un estudiante con discapacidad visual o auditiva?',
    answer:
      'Se deben incorporar los apoyos tecnológicos y no tecnológicos correspondientes, como el sistema braille, la lengua de señas ecuatoriana o ayudas específicas para la comunicación.',
    citation: 'Acuerdo Ministerial 295 · Art. 18',
  },
  {
    id: 'faq-exigencia',
    question: '¿Adaptar una evaluación reduce la exigencia académica?',
    answer:
      'No. Una adaptación metodológica o evaluativa cambia el cómo se enseña o se evalúa, asegurando que el instrumento mida lo que la DCD y el indicador realmente demandan.',
    citation: 'Principio de equidad y rigor curricular',
  },
];

export const OFFICIAL_SOURCES = [
  {
    title: 'Constitución de la República del Ecuador',
    detail: 'Art. 154, numeral 1.',
  },
  {
    title: 'Ley Orgánica de Educación Intercultural (LOEI)',
    detail: 'Arts. 2, 6, 25 y 47.',
  },
  {
    title: 'Reglamento General a la LOEI',
    detail: 'Arts. 229 y 230.',
  },
  {
    title: 'Ley Orgánica de Discapacidades',
    detail: 'Art. 19, literal c.',
  },
  {
    title: 'Acuerdo Ministerial 295',
    detail: 'Registro Oficial 93, 2 de octubre de 2013 — Ministerio de Educación de Ecuador.',
  },
];
