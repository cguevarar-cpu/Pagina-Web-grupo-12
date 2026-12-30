import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ACADEMIC_CREDITS } from '../data/content';
import { UnemiLogo } from './UnemiLogo';

interface CreditsModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreditsModal({ open, onClose }: CreditsModalProps) {
  const [tab, setTab] = useState<'ficha' | 'original'>('ficha');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041A2C]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credits-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#DDE3EA] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DDE3EA] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#8A5B00]">
              {ACADEMIC_CREDITS.institution} · {ACADEMIC_CREDITS.group}
            </p>
            <h2
              id="credits-modal-title"
              className="font-serif text-xl font-bold text-[#082B47]"
            >
              Créditos académicos
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DDE3EA] text-[#334155] transition-colors hover:bg-[#F1F4F8] hover:text-[#082B47]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Interactive segmented tab */}
        <div className="border-b border-[#DDE3EA] bg-[#F8F9FA] px-6 py-3">
          <div role="group" aria-label="Vista de créditos" className="inline-flex rounded-lg bg-[#E4ECF3] p-1">
            <button
              type="button"
              aria-pressed={tab === 'ficha'}
              onClick={() => setTab('ficha')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === 'ficha'
                  ? 'bg-white text-[#082B47] shadow-xs'
                  : 'text-[#475569] hover:text-[#082B47]'
              }`}
            >
              Ficha de integrantes
            </button>
            <button
              type="button"
              aria-pressed={tab === 'original'}
              onClick={() => setTab('original')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === 'original'
                  ? 'bg-white text-[#082B47] shadow-xs'
                  : 'text-[#475569] hover:text-[#082B47]'
              }`}
            >
              Portada original
            </button>
          </div>
        </div>

        <div className="p-6">
          {tab === 'ficha' ? (
            <div className="space-y-6">
              <div className="max-w-xs">
                <UnemiLogo compact className="border border-[#E2E6EC]" />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-[#64748B]">Programa</p>
                    <p className="font-semibold text-[#082B47]">
                      {ACADEMIC_CREDITS.program}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Mención</p>
                    <p className="font-medium text-[#0E1726]">
                      {ACADEMIC_CREDITS.mention}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Actividad</p>
                    <p className="font-medium text-[#0E1726]">
                      {ACADEMIC_CREDITS.assignment} · {ACADEMIC_CREDITS.group}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Módulo</p>
                    <p className="font-medium text-[#0E1726]">
                      {ACADEMIC_CREDITS.module}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Docente</p>
                    <p className="font-medium text-[#0E1726]">
                      {ACADEMIC_CREDITS.teacher}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Tutor virtual</p>
                    <p className="font-medium text-[#0E1726]">
                      {ACADEMIC_CREDITS.tutor}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-medium text-[#64748B]">
                    Integrantes del equipo
                  </p>
                  <ol className="divide-y divide-[#DDE3EA] rounded-lg border border-[#DDE3EA] bg-[#F8F9FA]">
                    {ACADEMIC_CREDITS.members.map((member, idx) => (
                      <li
                        key={member}
                        className="flex items-center gap-3 px-4 py-3 text-sm"
                      >
                        <span className="font-mono text-xs tabular-nums text-[#8A5B00]">
                          0{idx + 1}
                        </span>
                        <span className="font-medium text-[#0E1726]">
                          {member}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {imgFailed ? (
                <div className="flex h-64 items-center justify-center rounded-lg border border-[#DDE3EA] bg-[#F8F9FA] p-6 text-center text-sm text-[#475569]">
                  No se pudo mostrar la vista previa de la portada original. Consulta los datos completos en la pestaña «Ficha de integrantes».
                </div>
              ) : (
                <div className="overflow-hidden rounded-lg border border-[#DDE3EA] bg-[#F8F9FA]">
                  <img
                    src={ACADEMIC_CREDITS.coverSheetSrc}
                    alt="Portada académica Tarea Grupal #3 — UNEMI Posgrados Grupo 12"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full object-contain"
                  />
                </div>
              )}
              <p className="text-xs text-[#64748B]">
                Documento de identificación académica adjunto por el Grupo 12 — Maestría en Educación de Bachillerato.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
