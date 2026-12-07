import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_BOOKS } from './data/defaultBooks';
import type { AppPreferences, Book, StudyNotesMap } from './types/bible';
import {
  loadCustomBooks,
  loadNotes,
  loadPreferences,
  mergeBooks,
  saveCustomBooks,
  saveNotes,
  savePreferences,
  upsertCustomBooks,
} from './utils/storage';
import { normalizeSearchText, verseMatchesQuery } from './utils/search';
import { CloseIcon, MoonIcon, PrinterIcon, SearchIcon, SunIcon } from './components/Icons';
import { VerseBlock } from './components/VerseBlock';
import { LexiconView } from './components/LexiconView';
import { DataManagerView } from './components/DataManagerView';

type ActiveTab = 'leitura' | 'lexico' | 'dados';
type SearchScope = 'chapter' | 'library';

export default function App() {
  const [customBooks, setCustomBooks] = useState<Book[]>(() => loadCustomBooks());
  const [notes, setNotes] = useState<StudyNotesMap>(() => loadNotes());
  const [preferences, setPreferences] = useState<AppPreferences>(() => loadPreferences());

  const allBooks = useMemo(
    () => mergeBooks(DEFAULT_BOOKS, customBooks),
    [customBooks]
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>('leitura');
  const [selectedBookId, setSelectedBookId] = useState<string>('genesis');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchScope, setSearchScope] = useState<SearchScope>('chapter');
  const [lexiconFilter, setLexiconFilter] = useState<string>('');
  const [pendingScrollVerse, setPendingScrollVerse] = useState<number | null>(null);

  // Sync dark class on <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    savePreferences(preferences);
  }, [preferences]);

  // Persist notes and custom books to localStorage
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  useEffect(() => {
    saveCustomBooks(customBooks);
  }, [customBooks]);

  const currentBook = useMemo(() => {
    return allBooks.find((b) => b.id === selectedBookId) ?? allBooks[0];
  }, [allBooks, selectedBookId]);

  const currentChapter = useMemo(() => {
    if (!currentBook) return undefined;
    return (
      currentBook.chapters.find((c) => c.chapter === selectedChapterNum) ??
      currentBook.chapters[0]
    );
  }, [currentBook, selectedChapterNum]);

  // Handle scrolling to a specific verse after jumping from Concordance or global search
  useEffect(() => {
    if (pendingScrollVerse === null || activeTab !== 'leitura' || !currentBook || !currentChapter) {
      return;
    }
    const elId = `v-${currentBook.id}-${currentChapter.chapter}-${pendingScrollVerse}`;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(elId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollVerse(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pendingScrollVerse, activeTab, currentBook, currentChapter]);

  const normalizedQuery = useMemo(
    () => normalizeSearchText(searchQuery),
    [searchQuery]
  );

  // Filtered verses for current chapter
  const chapterVerses = useMemo(() => {
    if (!currentChapter) return [];
    if (!normalizedQuery) return currentChapter.verses;
    return currentChapter.verses.filter((v) => verseMatchesQuery(v, normalizedQuery));
  }, [currentChapter, normalizedQuery]);

  // Cross-library search results when scope === 'library'
  const libraryMatches = useMemo(() => {
    if (searchScope !== 'library' || !normalizedQuery) return [];
    const results: Array<{ book: Book; chapter: number; verseNum: number; almeida: string }> = [];
    for (const b of allBooks) {
      for (const ch of b.chapters) {
        for (const v of ch.verses) {
          if (verseMatchesQuery(v, normalizedQuery)) {
            results.push({
              book: b,
              chapter: ch.chapter,
              verseNum: v.num,
              almeida: v.almeida,
            });
          }
        }
      }
    }
    return results;
  }, [allBooks, searchScope, normalizedQuery]);

  function handleSelectBook(bookId: string) {
    setSelectedBookId(bookId);
    const nextBook = allBooks.find((b) => b.id === bookId);
    if (nextBook && nextBook.chapters[0]) {
      setSelectedChapterNum(nextBook.chapters[0].chapter);
    }
  }

  function handleSaveNote(noteKey: string, value: string) {
    setNotes((prev) => {
      const next = { ...prev };
      if (value.trim() === '') {
        delete next[noteKey];
      } else {
        next[noteKey] = value;
      }
      return next;
    });
  }

  function handleSelectStrong(strongCode: string) {
    setLexiconFilter(strongCode);
    setActiveTab('lexico');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleJumpToVerse(bookId: string, chapter: number, verseNum: number) {
    setSelectedBookId(bookId);
    setSelectedChapterNum(chapter);
    setSearchQuery('');
    setSearchScope('chapter');
    setActiveTab('leitura');
    setPendingScrollVerse(verseNum);
  }

  function handleImportData(
    incomingBooks: Book[],
    incomingNotes: StudyNotesMap,
    incomingPrefs?: AppPreferences
  ) {
    if (incomingBooks.length > 0) {
      setCustomBooks((prev) => upsertCustomBooks(prev, incomingBooks));
    }
    if (Object.keys(incomingNotes).length > 0) {
      setNotes((prev) => ({ ...prev, ...incomingNotes }));
    }
    if (incomingPrefs) {
      setPreferences(incomingPrefs);
    }
  }

  function handleRemoveCustomBook(bookId: string) {
    setCustomBooks((prev) => prev.filter((b) => b.id !== bookId));
    if (selectedBookId === bookId) {
      setSelectedBookId('genesis');
      setSelectedChapterNum(1);
    }
  }

  function adjustFontScale(delta: number) {
    setPreferences((prev) => ({
      ...prev,
      fontScale: Number(Math.min(1.4, Math.max(0.85, prev.fontScale + delta)).toFixed(2)),
    }));
  }

  function handlePrint() {
    if (activeTab !== 'leitura') {
      setActiveTab('leitura');
      window.setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  }

  const chapterNoteKey = currentBook && currentChapter
    ? `${currentBook.id}:${currentChapter.chapter}:chapter`
    : '';
  const chapterNote = chapterNoteKey ? notes[chapterNoteKey] ?? '' : '';

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] transition-colors duration-150 dark:bg-[#11100F] dark:text-[#F2EFE9]">
      {/* Strict 3-Zone Top Navigation Bar (Hidden on Print) */}
      <header className="no-print sticky top-0 z-30 border-b border-[#DFD8CC] bg-[#FBF9F5]/95 backdrop-blur-xs dark:border-[#2E2B27] dark:bg-[#11100F]/95">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-6 px-5 py-3.5">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('leitura')}
            className="font-editorial cursor-pointer whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#1C1917] dark:text-[#F2EFE9]"
          >
            Manual Interlinear
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Secções principais"
            className="flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveTab('leitura')}
              className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                activeTab === 'leitura'
                  ? 'border-[#1C1917] text-[#1C1917] dark:border-[#F2EFE9] dark:text-[#F2EFE9]'
                  : 'border-transparent text-[#57534E] hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              Leitura
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('lexico')}
              className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                activeTab === 'lexico'
                  ? 'border-[#1C1917] text-[#1C1917] dark:border-[#F2EFE9] dark:text-[#F2EFE9]'
                  : 'border-transparent text-[#57534E] hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              Concordância Strong
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dados')}
              className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                activeTab === 'dados'
                  ? 'border-[#1C1917] text-[#1C1917] dark:border-[#F2EFE9] dark:text-[#F2EFE9]'
                  : 'border-transparent text-[#57534E] hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              Backup e Importação
            </button>
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#1C1917] px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#34302C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:bg-[#F2EFE9] dark:text-[#11100F] dark:hover:bg-[#DDD7CD]"
            >
              <PrinterIcon className="h-4 w-4" />
              <span>Imprimir Capítulo / PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Study Workspace Toolbar (Visible in Reading Mode, Hidden on Print) */}
      {activeTab === 'leitura' && currentBook && currentChapter && (
        <section
          aria-label="Controlos de leitura e pesquisa"
          className="no-print border-b border-[#DFD8CC] bg-[#F4EFE6] dark:border-[#2E2B27] dark:bg-[#171513]"
        >
          <div className="mx-auto max-w-[1160px] px-5 py-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Book Selector */}
              <select
                aria-label="Selecionar Livro"
                value={currentBook.id}
                onChange={(e) => handleSelectBook(e.target.value)}
                className="min-h-[38px] cursor-pointer rounded-md border border-[#D4CBBF] bg-white px-3 py-1.5 text-sm font-medium text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]"
              >
                {allBooks.map((book) => (
                  <option key={book.id} value={book.id}>
                    {book.name} ({book.testament})
                  </option>
                ))}
              </select>

              {/* Chapter Selector */}
              <select
                aria-label="Selecionar Capítulo"
                value={currentChapter.chapter}
                onChange={(e) => setSelectedChapterNum(Number(e.target.value))}
                className="min-h-[38px] cursor-pointer rounded-md border border-[#D4CBBF] bg-white px-3 py-1.5 text-sm font-medium text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]"
              >
                {currentBook.chapters.map((ch) => (
                  <option key={ch.chapter} value={ch.chapter}>
                    Capítulo {ch.chapter}
                  </option>
                ))}
              </select>

              {/* Instant Local Search */}
              <div className="relative min-w-[220px] flex-1">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E] dark:text-stone-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar português, transliteração ou Strong (ex: H430, G3056, luz)..."
                  className="min-h-[38px] w-full rounded-md border border-[#D4CBBF] bg-white py-1.5 pl-9 pr-8 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Limpar pesquisa"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#57534E] hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-white"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Font Size Controls */}
              <div className="flex items-center rounded-md border border-[#D4CBBF] bg-white dark:border-[#302C28] dark:bg-[#1E1C19]">
                <button
                  type="button"
                  onClick={() => adjustFontScale(-0.1)}
                  title="Diminuir tamanho da letra"
                  aria-label="Diminuir tamanho da letra"
                  className="min-h-[36px] cursor-pointer px-2.5 text-sm font-semibold text-[#1C1917] hover:bg-[#F4EFE6] dark:text-[#F2EFE9] dark:hover:bg-[#2A2723]"
                >
                  A−
                </button>
                <span className="border-x border-[#EBE5DA] px-2 font-mono-ref text-xs text-[#57534E] dark:border-[#2E2B27] dark:text-stone-400">
                  {Math.round(preferences.fontScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => adjustFontScale(0.1)}
                  title="Aumentar tamanho da letra"
                  aria-label="Aumentar tamanho da letra"
                  className="min-h-[36px] cursor-pointer px-2.5 text-sm font-semibold text-[#1C1917] hover:bg-[#F4EFE6] dark:text-[#F2EFE9] dark:hover:bg-[#2A2723]"
                >
                  A+
                </button>
              </div>

              {/* High-Contrast Light / Dark Toggle */}
              <button
                type="button"
                onClick={() =>
                  setPreferences((prev) => ({
                    ...prev,
                    theme: prev.theme === 'dark' ? 'light' : 'dark',
                  }))
                }
                aria-label="Alternar modo claro e escuro"
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#D4CBBF] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EAE2D6] dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9] dark:hover:bg-[#2A2723]"
              >
                {preferences.theme === 'dark' ? (
                  <>
                    <SunIcon className="h-4 w-4" />
                    <span>Claro</span>
                  </>
                ) : (
                  <>
                    <MoonIcon className="h-4 w-4" />
                    <span>Escuro</span>
                  </>
                )}
              </button>
            </div>

            {/* Secondary Compact Reading Options Row */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD3] pt-2.5 text-xs dark:border-[#262320]">
              <div className="flex flex-wrap items-center gap-4 text-[#57534E] dark:text-stone-400">
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={preferences.showTranslit}
                    onChange={(e) =>
                      setPreferences((p) => ({ ...p, showTranslit: e.target.checked }))
                    }
                    className="accent-[#1E3A8A]"
                  />
                  <span>Transliteração</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={preferences.showStrong}
                    onChange={(e) =>
                      setPreferences((p) => ({ ...p, showStrong: e.target.checked }))
                    }
                    className="accent-[#1E3A8A]"
                  />
                  <span>Strong</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={preferences.showMorph}
                    onChange={(e) =>
                      setPreferences((p) => ({ ...p, showMorph: e.target.checked }))
                    }
                    className="accent-[#1E3A8A]"
                  />
                  <span>Morfologia</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={preferences.showAlmeida}
                    onChange={(e) =>
                      setPreferences((p) => ({ ...p, showAlmeida: e.target.checked }))
                    }
                    className="accent-[#1E3A8A]"
                  />
                  <span>Tradução Almeida</span>
                </label>
              </div>

              {searchQuery.trim() && (
                <div className="flex items-center gap-1 rounded border border-[#D4CBBF] bg-white p-0.5 dark:border-[#302C28] dark:bg-[#1E1C19]">
                  <button
                    type="button"
                    onClick={() => setSearchScope('chapter')}
                    className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium ${
                      searchScope === 'chapter'
                        ? 'bg-[#1C1917] text-white dark:bg-[#F2EFE9] dark:text-[#11100F]'
                        : 'text-[#57534E] dark:text-stone-400'
                    }`}
                  >
                    Capítulo atual ({chapterVerses.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchScope('library')}
                    className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium ${
                      searchScope === 'library'
                        ? 'bg-[#1C1917] text-white dark:bg-[#F2EFE9] dark:text-[#11100F]'
                        : 'text-[#57534E] dark:text-stone-400'
                    }`}
                  >
                    Toda a biblioteca
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Main Views */}
      <main>
        {activeTab === 'leitura' && currentBook && currentChapter && (
          <div className="print-container mx-auto max-w-[1160px] px-5 py-8">
            {/* Editorial Chapter Header (Also serves as crisp Print Title Header) */}
            <div className="border-b border-[#DFD8CC] pb-5 dark:border-[#2E2B27]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-stone-400">
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    {currentBook.testament === 'AT'
                      ? 'Antigo Testamento'
                      : 'Novo Testamento'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {currentBook.language === 'grego'
                      ? 'Grego Koiné (esquerda → direita)'
                      : currentBook.language === 'aramaico'
                        ? 'Aramaico Bíblico (direita → esquerda)'
                        : 'Hebraico Massorético (direita → esquerda)'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {currentChapter.verses.length} versículos
                  </span>
                </div>

                <span
                  dir={currentBook.direction}
                  className={`text-base font-semibold ${
                    currentBook.language === 'grego'
                      ? 'font-greek text-[#1E3A8A] dark:text-blue-300'
                      : 'font-hebrew text-[#78350F] dark:text-amber-300'
                  }`}
                >
                  {currentBook.originalName}
                </span>
              </div>

              <h1 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-balance text-[#1C1917] sm:text-4xl dark:text-[#F2EFE9]">
                {currentBook.name} {currentChapter.chapter}
                {currentChapter.title && (
                  <span className="ml-3 font-normal text-[#57534E] dark:text-stone-400">
                    — {currentChapter.title}
                  </span>
                )}
              </h1>
            </div>

            {/* Cross-Library Search Panel (when scope === 'library') */}
            {searchScope === 'library' && normalizedQuery ? (
              <div className="mt-6">
                <p className="mb-4 text-sm text-[#57534E] dark:text-stone-400">
                  {libraryMatches.length} versículo(s) encontrados em toda a biblioteca para «{searchQuery}».
                </p>
                {libraryMatches.length === 0 ? (
                  <div className="rounded-md border border-[#DFD8CC] bg-white p-8 text-center text-sm text-[#57534E] dark:border-[#2E2B27] dark:bg-[#161412] dark:text-stone-400">
                    Nenhuma ocorrência encontrada nos livros carregados.
                  </div>
                ) : (
                  <div className="divide-y divide-[#DFD8CC] rounded-md border border-[#DFD8CC] bg-white dark:divide-[#2E2B27] dark:border-[#2E2B27] dark:bg-[#161412]">
                    {libraryMatches.map((m) => (
                      <div
                        key={`${m.book.id}-${m.chapter}-${m.verseNum}`}
                        className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-baseline sm:justify-between"
                      >
                        <div>
                          <button
                            type="button"
                            onClick={() => handleJumpToVerse(m.book.id, m.chapter, m.verseNum)}
                            className="cursor-pointer font-editorial text-base font-semibold text-[#1E3A8A] underline-offset-2 hover:underline dark:text-blue-300"
                          >
                            {m.book.name} {m.chapter}:{m.verseNum}
                          </button>
                          <p className="font-editorial mt-1 text-sm text-[#44403C] dark:text-stone-300">
                            {m.almeida}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs text-[#57534E] dark:text-stone-400">
                          {m.book.language === 'grego' ? 'Grego' : 'Hebraico'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Search status notice */}
                {normalizedQuery && (
                  <div className="no-print mt-4 flex items-center justify-between text-xs text-[#57534E] dark:text-stone-400">
                    <span>
                      A mostrar {chapterVerses.length} de {currentChapter.verses.length} versículos correspondentes a «{searchQuery}».
                    </span>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="cursor-pointer font-medium text-[#1E3A8A] hover:underline dark:text-blue-300"
                    >
                      Limpar filtro
                    </button>
                  </div>
                )}

                {/* Verses List */}
                {chapterVerses.length === 0 ? (
                  <div className="my-12 rounded-md border border-[#DFD8CC] bg-white p-10 text-center text-sm text-[#57534E] dark:border-[#2E2B27] dark:bg-[#161412] dark:text-stone-400">
                    Nenhum versículo em {currentBook.name} {currentChapter.chapter} corresponde a «{searchQuery}».
                  </div>
                ) : (
                  <div>
                    {chapterVerses.map((verse) => (
                      <VerseBlock
                        key={`${currentBook.id}-${currentChapter.chapter}-${verse.num}`}
                        book={currentBook}
                        chapterNum={currentChapter.chapter}
                        verse={verse}
                        preferences={preferences}
                        normalizedQuery={normalizedQuery}
                        noteValue={
                          notes[`${currentBook.id}:${currentChapter.chapter}:${verse.num}`] ?? ''
                        }
                        onSaveNote={handleSaveNote}
                        onSelectStrong={handleSelectStrong}
                      />
                    ))}
                  </div>
                )}

                {/* Chapter-level General Study Notes */}
                <section
                  className={`verse-block mt-8 rounded-md border border-[#DFD8CC] bg-[#F4EFE6]/60 p-5 dark:border-[#2E2B27] dark:bg-[#161412] ${
                    chapterNote.trim() ? '' : 'no-print'
                  }`}
                >
                  <h2 className="font-editorial text-lg font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
                    Apontamentos Gerais — {currentBook.name} {currentChapter.chapter}
                  </h2>
                  <textarea
                    rows={3}
                    value={chapterNote}
                    onChange={(e) => handleSaveNote(chapterNoteKey, e.target.value)}
                    placeholder="Escreva notas gerais sobre a estrutura literária, contexto histórico ou temas teológicos deste capítulo..."
                    className="no-print mt-2.5 w-full resize-y rounded border border-[#DFD8CC] bg-white p-3 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none dark:border-[#2E2B27] dark:bg-[#11100F] dark:text-[#F2EFE9]"
                  />
                  {chapterNote.trim() && (
                    <p className="print-only hidden mt-2 whitespace-pre-wrap text-sm text-black">
                      {chapterNote}
                    </p>
                  )}
                </section>
              </>
            )}
          </div>
        )}

        {activeTab === 'lexico' && (
          <LexiconView
            key={lexiconFilter}
            books={allBooks}
            initialStrongFilter={lexiconFilter}
            onJumpToVerse={handleJumpToVerse}
          />
        )}

        {activeTab === 'dados' && (
          <DataManagerView
            allBooks={allBooks}
            customBooks={customBooks}
            notes={notes}
            preferences={preferences}
            onImportData={handleImportData}
            onRemoveCustomBook={handleRemoveCustomBook}
            onClearAllNotes={() => setNotes({})}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (Hidden on Print) */}
      <footer className="no-print mt-12 border-t border-[#DFD8CC] py-6 dark:border-[#2E2B27]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-5 text-xs text-[#57534E] dark:text-stone-400">
          <span>
            Manual Interlinear Bíblico · Hebraico Massorético (WLC) e Grego Koiné · Referência Almeida Clássica
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('dados')}
              className="cursor-pointer hover:text-[#1C1917] hover:underline dark:hover:text-stone-200"
            >
              Exportar / Importar JSON
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="cursor-pointer hover:text-[#1C1917] hover:underline dark:hover:text-stone-200"
            >
              Imprimir Capítulo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
