import { useState } from 'react';
import type { AppPreferences, Book, Verse } from '../types/bible';
import { wordMatchesQuery } from '../utils/search';
import { NoteIcon } from './Icons';
import { WordCard } from './WordCard';

interface VerseBlockProps {
  book: Book;
  chapterNum: number;
  verse: Verse;
  preferences: AppPreferences;
  normalizedQuery: string;
  noteValue: string;
  onSaveNote: (noteKey: string, text: string) => void;
  onSelectStrong: (strongCode: string) => void;
}

export function VerseBlock({
  book,
  chapterNum,
  verse,
  preferences,
  normalizedQuery,
  noteValue,
  onSaveNote,
  onSelectStrong,
}: VerseBlockProps) {
  const [isEditingNote, setIsEditingNote] = useState(false);
  const noteKey = `${book.id}:${chapterNum}:${verse.num}`;
  const hasNote = noteValue.trim().length > 0;

  return (
    <article
      id={`v-${book.id}-${chapterNum}-${verse.num}`}
      className="verse-block border-b border-[#DFD8CC] py-5 sm:py-6 dark:border-[#2E2B27]"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className="font-editorial text-base sm:text-lg font-semibold tabular-nums text-[#1C1917] dark:text-[#F2EFE9]">
            {book.name} {chapterNum}:{verse.num}
          </span>
          <span className="text-xs text-[#57534E] dark:text-stone-400">
            {verse.words.length} termos
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsEditingNote((prev) => !prev)}
          className="no-print inline-flex min-h-[40px] sm:min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-[#DFD8CC] bg-[#F4EFE6] px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EAE2D6] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E3A8A] dark:border-[#2E2B27] dark:bg-[#1A1816] dark:text-stone-200 dark:hover:bg-[#24211E]"
        >
          <NoteIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="whitespace-nowrap">
            {isEditingNote ? 'Fechar nota' : hasNote ? 'Editar nota' : 'Nota'}
          </span>
        </button>
      </div>

      {/* Interlinear Word Flow respecting original script direction (RTL Hebrew / LTR Greek) */}
      <div
        dir={book.direction}
        className="mb-3.5 sm:mb-4 flex flex-wrap gap-1.5 sm:gap-2"
      >
        {verse.words.map((word, idx) => (
          <WordCard
            key={`${verse.num}-${idx}-${word.strong}`}
            word={word}
            language={book.language}
            preferences={preferences}
            isHighlighted={Boolean(normalizedQuery) && wordMatchesQuery(word, normalizedQuery)}
            onSelectStrong={onSelectStrong}
          />
        ))}
      </div>

      {/* Classical Almeida Fluid Reference Translation */}
      {preferences.showAlmeida && (
        <div className="verse-translation rounded-md border border-[#E6DFD3] bg-[#F4EFE6]/70 px-3 py-2.5 sm:px-4 sm:py-3 dark:border-[#2A2723] dark:bg-[#171513]">
          <p
            className="font-editorial leading-relaxed text-[#1C1917] dark:text-[#EDE9E0]"
            style={{ fontSize: `${(1.0 * preferences.fontScale).toFixed(3)}rem` }}
          >
            <span className="mr-2 font-sans text-xs font-semibold text-[#57534E] dark:text-stone-400">
              Almeida
            </span>
            {verse.almeida}
          </p>
        </div>
      )}

      {/* Saved Personal Note Display (visible in both reading and print mode) */}
      {hasNote && !isEditingNote && (
        <div className="verse-note-print mt-3 border-t border-dashed border-[#D3CABB] pt-2.5 text-sm text-[#44403C] dark:border-[#34302B] dark:text-stone-300">
          <span className="mr-1.5 font-semibold text-[#1C1917] dark:text-stone-100">
            Nota pessoal:
          </span>
          <span className="whitespace-pre-wrap">{noteValue}</span>
        </div>
      )}

      {/* Personal Note Editor (localStorage auto-save, hidden on print) */}
      {isEditingNote && (
        <div className="no-print mt-3 rounded-md border border-[#D8D0C3] bg-white p-3 dark:border-[#34302B] dark:bg-[#161412]">
          <label
            htmlFor={`note-${noteKey}`}
            className="mb-1.5 block text-xs font-medium text-[#57534E] dark:text-stone-400"
          >
            Nota de estudo para {book.name} {chapterNum}:{verse.num} (guardada automaticamente no navegador)
          </label>
          <textarea
            id={`note-${noteKey}`}
            rows={3}
            value={noteValue}
            onChange={(e) => onSaveNote(noteKey, e.target.value)}
            placeholder="Escreva observações exegéticas, paralelos ou notas lexicais..."
            className="w-full resize-y rounded border border-[#DFD8CC] bg-[#FBF9F5] p-2.5 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none dark:border-[#2E2B27] dark:bg-[#11100F] dark:text-[#F2EFE9]"
          />
          <div className="mt-2 flex items-center justify-between text-xs text-[#57534E] dark:text-stone-400">
            <span>Sincronizado localmente em localStorage</span>
            {hasNote && (
              <button
                type="button"
                onClick={() => onSaveNote(noteKey, '')}
                className="cursor-pointer text-red-700 hover:underline dark:text-red-400"
              >
                Limpar nota
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
