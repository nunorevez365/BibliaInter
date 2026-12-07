import type { AppPreferences, BiblicalLanguage, InterlinearWord } from '../types/bible';
import { explainMorphology } from '../data/morphology';

interface WordCardProps {
  word: InterlinearWord;
  language: BiblicalLanguage;
  preferences: AppPreferences;
  isHighlighted: boolean;
  onSelectStrong: (strongCode: string) => void;
}

export function WordCard({
  word,
  language,
  preferences,
  isHighlighted,
  onSelectStrong,
}: WordCardProps) {
  const isHebrewOrAramaic = language === 'hebraico' || language === 'aramaico';
  const morphFull = explainMorphology(word.morph, language);
  const scale = preferences.fontScale;

  return (
    <div
      className={`word-card flex flex-col justify-between rounded-md border px-2.5 py-2 transition-colors duration-150 ${
        isHighlighted
          ? 'border-amber-700 bg-amber-100/80 dark:border-amber-400 dark:bg-amber-950/60'
          : 'border-[#DFD8CC] bg-white dark:border-[#2E2B27] dark:bg-[#1A1816]'
      }`}
      style={{ minWidth: `${Math.round(86 * Math.min(scale, 1.25))}px` }}
    >
      <div>
        <div
          dir={isHebrewOrAramaic ? 'rtl' : 'ltr'}
          className={`font-semibold tracking-normal ${
            isHebrewOrAramaic
              ? 'font-hebrew text-[#78350F] dark:text-amber-300'
              : 'font-greek text-[#1E3A8A] dark:text-blue-300'
          }`}
          style={{ fontSize: `${(1.42 * scale).toFixed(3)}rem` }}
        >
          {word.orig}
        </div>

        {preferences.showTranslit && (
          <div
            dir="ltr"
            className="print-muted mt-0.5 italic text-[#57534E] dark:text-stone-400"
            style={{ fontSize: `${(0.76 * scale).toFixed(3)}rem` }}
          >
            {word.translit}
          </div>
        )}

        <div
          dir="ltr"
          className="mt-1 font-medium text-[#1C1917] dark:text-[#F2EFE9]"
          style={{ fontSize: `${(0.86 * scale).toFixed(3)}rem` }}
        >
          {word.lit}
        </div>
      </div>

      {(preferences.showStrong || preferences.showMorph) && (
        <div
          dir="ltr"
          className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 border-t border-[#EBE5DA] pt-1.5 font-mono-ref text-[11px] text-[#57534E] dark:border-[#2E2B27] dark:text-stone-400"
        >
          {preferences.showStrong && (
            <button
              type="button"
              onClick={() => onSelectStrong(word.strong)}
              title={`Consultar ocorrências de ${word.strong} na concordância`}
              className="cursor-pointer font-semibold text-[#1E3A8A] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E3A8A] dark:text-blue-300"
            >
              {word.strong}
            </button>
          )}
          {preferences.showStrong && preferences.showMorph && (
            <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">
              ·
            </span>
          )}
          {preferences.showMorph && (
            <span
              className="print-muted cursor-help"
              title={morphFull}
            >
              {word.morph}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
