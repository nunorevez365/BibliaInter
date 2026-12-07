import { useMemo, useState } from 'react';
import type { Book } from '../types/bible';
import { explainMorphology } from '../data/morphology';
import { buildStrongIndex, normalizeSearchText } from '../utils/search';
import { SearchIcon } from './Icons';

interface LexiconViewProps {
  books: Book[];
  initialStrongFilter: string;
  onJumpToVerse: (bookId: string, chapter: number, verseNum: number) => void;
}

export function LexiconView({
  books,
  initialStrongFilter,
  onJumpToVerse,
}: LexiconViewProps) {
  const [filterText, setFilterText] = useState(initialStrongFilter);
  const [langFilter, setLangFilter] = useState<'all' | 'hebraico' | 'grego'>('all');
  const [selectedCode, setSelectedCode] = useState<string>(initialStrongFilter.toUpperCase());

  const strongEntries = useMemo(() => buildStrongIndex(books), [books]);

  const filteredEntries = useMemo(() => {
    const q = normalizeSearchText(filterText);
    return strongEntries.filter((entry) => {
      if (langFilter !== 'all' && entry.language !== langFilter) return false;
      if (!q) return true;
      return (
        normalizeSearchText(entry.code).includes(q) ||
        normalizeSearchText(entry.sampleTranslit).includes(q) ||
        normalizeSearchText(entry.sampleOrig).includes(q) ||
        entry.glosses.some((g) => normalizeSearchText(g).includes(q))
      );
    });
  }, [strongEntries, filterText, langFilter]);

  const activeEntry = useMemo(() => {
    if (selectedCode) {
      const found = filteredEntries.find((e) => e.code === selectedCode);
      if (found) return found;
    }
    return filteredEntries[0] ?? null;
  }, [filteredEntries, selectedCode]);

  return (
    <section className="mx-auto max-w-[1160px] px-5 py-8">
      <div className="border-b border-[#DFD8CC] pb-6 dark:border-[#2E2B27]">
        <p className="text-xs text-[#57534E] dark:text-stone-400">
          Índice Lexical Local · {strongEntries.length} códigos Strong carregados
        </p>
        <h1 className="font-editorial mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2EFE9]">
          Concordância de Strong e Morfologia
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#57534E] dark:text-stone-400">
          Pesquise qualquer código Strong (ex.: H430, H1254, G3056, G2316), transliteração ou glosa em português para consultar todas as ocorrências nos capítulos carregados localmente.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1 max-w-md">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E] dark:text-stone-400" />
            <input
              type="search"
              value={filterText}
              onChange={(e) => {
                setFilterText(e.target.value);
                setSelectedCode('');
              }}
              placeholder="Filtrar por código Strong, transliteração ou tradução..."
              className="w-full rounded-md border border-[#DFD8CC] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none dark:border-[#2E2B27] dark:bg-[#1A1816] dark:text-[#F2EFE9]"
            />
          </div>

          <div className="flex items-center gap-1 rounded-md border border-[#DFD8CC] bg-[#F4EFE6] p-1 dark:border-[#2E2B27] dark:bg-[#1A1816]">
            {([
              { id: 'all', label: 'Todos' },
              { id: 'hebraico', label: 'Hebraico (H)' },
              { id: 'grego', label: 'Grego (G)' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLangFilter(tab.id)}
                className={`cursor-pointer whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  langFilter === tab.id
                    ? 'bg-white text-[#1C1917] shadow-xs dark:bg-[#2B2824] dark:text-[#F2EFE9]'
                    : 'text-[#57534E] hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="py-16 text-center text-sm text-[#57534E] dark:text-stone-400">
          Nenhum termo encontrado para «{filterText}».
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Strong list */}
          <div className="lg:col-span-5">
            <div className="max-h-[65vh] overflow-y-auto rounded-md border border-[#DFD8CC] bg-white dark:border-[#2E2B27] dark:bg-[#161412]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="sticky top-0 border-b border-[#DFD8CC] bg-[#F4EFE6] text-xs text-[#57534E] dark:border-[#2E2B27] dark:bg-[#1E1C19] dark:text-stone-400">
                  <tr>
                    <th className="px-3 py-2.5 font-medium">Strong</th>
                    <th className="px-3 py-2.5 font-medium">Original</th>
                    <th className="px-3 py-2.5 font-medium">Glosa</th>
                    <th className="px-3 py-2.5 text-right font-medium">Freq.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBE5DA] dark:divide-[#262320]">
                  {filteredEntries.map((entry) => {
                    const isSelected = activeEntry?.code === entry.code;
                    const isHeb = entry.language !== 'grego';
                    return (
                      <tr
                        key={entry.code}
                        onClick={() => setSelectedCode(entry.code)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#F4EFE6] dark:bg-[#25221E]'
                            : 'hover:bg-[#FAF7F1] dark:hover:bg-[#1C1A17]'
                        }`}
                      >
                        <td className="px-3 py-2.5 font-mono-ref text-xs font-semibold text-[#1E3A8A] dark:text-blue-300">
                          {entry.code}
                        </td>
                        <td
                          dir={entry.direction}
                          className={`px-3 py-2.5 text-base font-semibold ${
                            isHeb
                              ? 'font-hebrew text-[#78350F] dark:text-amber-300'
                              : 'font-greek text-[#1E3A8A] dark:text-blue-300'
                          }`}
                        >
                          {entry.sampleOrig}
                        </td>
                        <td className="max-w-[150px] truncate px-3 py-2.5 text-xs text-[#1C1917] dark:text-stone-200">
                          {entry.glosses.join(', ')}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono-ref text-xs text-[#57534E] dark:text-stone-400">
                          {entry.occurrences.length}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right column: Concordance details */}
          <div className="lg:col-span-7">
            {activeEntry && (
              <div className="rounded-md border border-[#DFD8CC] bg-white p-6 dark:border-[#2E2B27] dark:bg-[#161412]">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#EBE5DA] pb-4 dark:border-[#2E2B27]">
                  <div>
                    <p className="font-mono-ref text-xs font-semibold text-[#1E3A8A] dark:text-blue-300">
                      {activeEntry.code} · {activeEntry.language === 'grego' ? 'Grego Koiné' : 'Hebraico Massorético'}
                    </p>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span
                        dir={activeEntry.direction}
                        className={`text-3xl font-semibold ${
                          activeEntry.language !== 'grego'
                            ? 'font-hebrew text-[#78350F] dark:text-amber-300'
                            : 'font-greek text-[#1E3A8A] dark:text-blue-300'
                        }`}
                      >
                        {activeEntry.sampleOrig}
                      </span>
                      <span className="text-base italic text-[#57534E] dark:text-stone-400">
                        {activeEntry.sampleTranslit}
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono-ref text-xs text-[#57534E] dark:text-stone-400">
                    {activeEntry.occurrences.length} ocorrência{activeEntry.occurrences.length === 1 ? '' : 's'}
                  </div>
                </div>

                <div className="mt-4 text-sm text-[#1C1917] dark:text-stone-200">
                  <span className="font-medium text-[#57534E] dark:text-stone-400">Traduções literais registadas: </span>
                  {activeEntry.glosses.join(' · ')}
                </div>

                <div className="mt-5 divide-y divide-[#EBE5DA] dark:divide-[#262320]">
                  {activeEntry.occurrences.map((occ, idx) => (
                    <div key={`${occ.bookId}-${occ.chapter}-${occ.verse}-${idx}`} className="py-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onJumpToVerse(occ.bookId, occ.chapter, occ.verse)}
                          className="cursor-pointer font-editorial text-sm font-semibold text-[#1E3A8A] underline-offset-2 hover:underline dark:text-blue-300"
                        >
                          {occ.bookName} {occ.chapter}:{occ.verse}
                        </button>
                        <div className="flex items-center gap-2 text-xs text-[#57534E] dark:text-stone-400">
                          <span
                            dir={occ.direction}
                            className={`text-base font-semibold ${
                              occ.language !== 'grego'
                                ? 'font-hebrew text-[#78350F] dark:text-amber-300'
                                : 'font-greek text-[#1E3A8A] dark:text-blue-300'
                            }`}
                          >
                            {occ.word.orig}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="italic">{occ.word.translit}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#1C1917] dark:text-stone-200">
                            «{occ.word.lit}»
                          </span>
                        </div>
                      </div>
                      <p className="mt-1 font-mono-ref text-[11px] text-[#57534E] dark:text-stone-400">
                        {occ.word.morph} — {explainMorphology(occ.word.morph, occ.language)}
                      </p>
                      <p className="font-editorial mt-1.5 text-sm text-[#44403C] dark:text-stone-300">
                        {occ.almeida}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
