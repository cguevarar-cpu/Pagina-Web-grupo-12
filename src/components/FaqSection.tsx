import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-b border-[#DDE3EA] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#8A5B00]">
            Sección 06 · Dudas habituales en la práctica docente
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#082B47] lg:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            Respuestas directas sustentadas en la normativa ecuatoriana vigente sobre el rol de las UDAI, las familias y la evaluación inclusiva.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#DDE3EA] border-y border-[#DDE3EA]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#082B47]"
                >
                  <span className="font-serif text-lg font-bold leading-snug text-[#082B47]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#8A5B00] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-8"
                  >
                    <p className="text-[15px] leading-relaxed text-[#334155]">
                      {item.answer}
                    </p>
                    <p className="mt-2 font-mono text-xs font-medium text-[#8A5B00]">
                      Referencia: {item.citation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
