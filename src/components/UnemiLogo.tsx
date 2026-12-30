import { useState } from 'react';
import { ACADEMIC_CREDITS } from '../data/content';

interface UnemiLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Displays the user-supplied UNEMI Posgrados emblem cleanly cropped to remove
 * the outer margin watermark while preserving sharp contrast and aspect ratio.
 */
export function UnemiLogo({ className = '', compact = false }: UnemiLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center gap-3 rounded-lg bg-[#082B47] px-4 py-3 text-white ${className}`}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E6B13E] font-serif text-sm font-bold text-[#E6B13E]">
          UP
        </div>
        <div className="leading-tight">
          <div className="font-serif text-sm font-semibold tracking-tight">
            UNEMI Posgrados
          </div>
          <div className="text-[11px] text-[#E6B13E]">
            Estudiante de Posgrado
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#FCFCFA] ${
        compact ? 'aspect-[2.3/1] w-44 rounded-md' : 'aspect-[2.35/1] w-full rounded-lg'
      } ${className}`}
    >
      <img
        src={ACADEMIC_CREDITS.logoSrc}
        alt="Emblema Estudiante de Posgrado — UNEMI Posgrados"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full scale-[1.22] object-cover object-[49%_46%]"
      />
    </div>
  );
}
