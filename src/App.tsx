import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_BOOKS } from './data/defaultBooks';
import { BIBLE_CANON } from './data/bibleCanon';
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
import { loadFullOfflineBook } from './utils/bibleLoader';
import { normalizeSearchText, verseMatchesQuery } from './utils/search';
import {
  BookOpenIcon,
  CloseIcon,
  LexiconIcon,
  LibraryIcon,
  MoonIcon,
  PrinterIcon,
  SearchIcon,
  SlidersIcon,
  SunIcon,
} from './components/Icons';
import { VerseBlock } from './components/VerseBlock';
import { LexiconView } from './components/LexiconView';
import { DataManagerView } from './components/DataManagerView';
import appLogo from './assets/images/app_logo_emblem_1796852568739.jpg';

type ActiveTab = 'leitura' | 'lexico' | 'dados';
type SearchScope = 'chapter' | 'library';

export default function App() {
  const [customBooks, setCustomBooks] = useState<Book[]>(() => loadCustomBooks());
  const [loadedFullBooks, setLoadedFullBooks] = useState<Record<string, Book>>({});
  const [loadingBookId, setLoadingBookId] = useState<string | null>(null);
  const [notes, setNotes] = useState<StudyNotesMap>(() => loadNotes());
  const [preferences, setPreferences] = useState<AppPreferences>(() => loadPreferences());

  const baseBooks = useMemo(
    () => DEFAULT_BOOKS.map((b) => loadedFullBooks[b.id] ?? b),
    [loadedFullBooks]
  );

  const allBooks = useMemo(
    () => mergeBooks(baseBooks, customBooks),
    [baseBooks, customBooks]
  );

  const otBooks = useMemo(
    () => allBooks.filter((b) => b.testament === 'AT'),
    [allBooks]
  );
  const ntBooks = useMemo(
    () => allBooks.filter((b) => b.testament === 'NT'),
    [allBooks]
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>('leitura');
  const [selectedBookId, setSelectedBookId] = useState<string>('genesis');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchScope, setSearchScope] = useState<SearchScope>('chapter');
  const [lexiconFilter, setLexiconFilter] = useState<string>('');
  const [pendingScrollVerse, setPendingScrollVerse] = useState<number | null>(null);
  const [mobileOptionsOpen, setMobileOptionsOpen] = useState<boolean>(false);

  // Load the complete local offline JSON (all chapters & verses) for the active book
  useEffect(() => {
    if (loadedFullBooks[selectedBookId]) {
      setLoadingBookId(null);
      return;
    }
    let cancelled = false;
    setLoadingBookId(selectedBookId);
    loadFullOfflineBook(selectedBookId).then((fullBook) => {
      if (cancelled) return;
      if (fullBook) {
        setLoadedFullBooks((prev) => ({ ...prev, [selectedBookId]: fullBook }));
      }
      setLoadingBookId((curr) => (curr === selectedBookId ? null : curr));
    });
    return () => {
      cancelled = true;
    };
  }, [selectedBookId, loadedFullBooks]);

  // Sync dark class & Android status bar theme color
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', preferences.theme === 'dark' ? '#11100F' : '#FBF9F5');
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

  const currentBookCanonMeta = useMemo(
    () => BIBLE_CANON.find((c) => c.id === currentBook?.id),
    [currentBook]
  );

  const availableChapterNums = useMemo(() => {
    if (!currentBook) return [1];
    const total = currentBookCanonMeta?.totalChapters ?? 0;
    const nums = new Set<number>(currentBook.chapters.map((c) => c.chapter));
    for (let i = 1; i <= total; i++) nums.add(i);
    return Array.from(nums).sort((a, b) => a - b);
  }, [currentBook, currentBookCanonMeta]);

  function handleSelectBook(bookId: string) {
    setSelectedBookId(bookId);
    setSelectedChapterNum(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenBookFromCatalog(bookId: string, chapterNum?: number) {
    const targetBook = allBooks.find((b) => b.id === bookId);
    if (!targetBook) return;
    setSelectedBookId(targetBook.id);
    setSelectedChapterNum(chapterNum ?? 1);
    setSearchQuery('');
    setSearchScope('chapter');
    setActiveTab('leitura');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const chapterNoteKey =
    currentBook && currentChapter
      ? `${currentBook.id}:${currentChapter.chapter}:chapter`
      : '';
  const chapterNote = chapterNoteKey ? notes[chapterNoteKey] ?? '' : '';

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FBF9F5] text-[#1C1917] transition-colors duration-150 dark:bg-[#11100F] dark:text-[#F2EFE9]">
      {/* Responsive Top Navigation Bar (Compact on Android/Mobile, Full 3-Zone on Desktop, Hidden on Print) */}
      <header className="no-print pt-safe sticky top-0 z-30 w-full border-b border-[#DFD8CC] bg-[#FBF9F5]/95 backdrop-blur-xs dark:border-[#2E2B27] dark:bg-[#11100F]/95">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-3 px-4 py-2.5 sm:px-5 sm:py-3.5">
          {/* Zone 1: Brand Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('leitura')}
            className="flex min-w-0 cursor-pointer items-center gap-2.5 text-left"
          >
            <img
              src={appLogo}
              alt="Logotipo Manual Interlinear Bíblico"
              className="h-8 w-8 shrink-0 rounded-md border border-[#C6A75E]/50 object-cover sm:h-9 sm:w-9"
            />
            <span className="font-editorial truncate text-base font-bold tracking-tight text-[#1C1917] sm:text-lg dark:text-[#F2EFE9]">
              Manual Interlinear
            </span>
          </button>

          {/* Zone 2: Desktop Navigation Links (Mobile uses Fixed Bottom Tab Bar) */}
          <nav
            aria-label="Secções principais"
            className="hidden items-center gap-6 text-sm font-medium md:flex"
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
              Livros e Backup
            </button>
          </nav>

          {/* Zone 3: Print CTA (Compact on Mobile, Full Label on Desktop) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              aria-label="Imprimir Capítulo ou Guardar PDF"
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#34302C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:gap-2 sm:px-3.5 sm:py-2 dark:bg-[#F2EFE9] dark:text-[#11100F] dark:hover:bg-[#DDD7CD]"
            >
              <PrinterIcon className="h-4 w-4 shrink-0" />
              <span className="sm:hidden">PDF</span>
              <span className="hidden sm:inline">Imprimir Capítulo / PDF</span>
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
          <div className="mx-auto max-w-[1160px] px-4 py-3 sm:px-5">
            {/* Row 1 on Mobile: Book + Chapter side-by-side; Inline flex row on Desktop */}
            <div className="grid grid-cols-12 gap-2 md:flex md:flex-wrap md:items-center md:gap-2.5">
              {/* Book Selector grouped by Testament */}
              <select
                aria-label="Selecionar Livro"
                value={currentBook.id}
                onChange={(e) => handleSelectBook(e.target.value)}
                className="col-span-7 min-h-[44px] w-full min-w-0 cursor-pointer rounded-md border border-[#D4CBBF] bg-white px-2.5 py-1.5 text-sm font-medium text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none md:min-h-[38px] md:w-auto md:px-3 dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]"
              >
                {otBooks.length > 0 && (
                  <optgroup label={`Antigo Testamento (${otBooks.length} livros · Hebraico/Aramaico)`}>
                    {otBooks.map((book) => (
                      <option key={book.id} value={book.id}>
                        {book.name}
                      </option>
                    ))}
                  </optgroup>
                )}
                {ntBooks.length > 0 && (
                  <optgroup label={`Novo Testamento (${ntBooks.length} livros · Grego)`}>
                    {ntBooks.map((book) => (
                      <option key={book.id} value={book.id}>
                        {book.name}
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>

              {/* Chapter Selector (Shows all chapters 1..N of the selected book) */}
              <select
                aria-label="Selecionar Capítulo"
                value={selectedChapterNum}
                onChange={(e) => {
                  setSelectedChapterNum(Number(e.target.value));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="col-span-5 min-h-[44px] w-full min-w-0 cursor-pointer rounded-md border border-[#D4CBBF] bg-white px-2.5 py-1.5 text-sm font-medium text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none md:min-h-[38px] md:w-auto md:px-3 dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]"
              >
                {availableChapterNums.map((chNum) => (
                  <option key={chNum} value={chNum}>
                    Cap. {chNum}
                  </option>
                ))}
              </select>

              {/* Row 2 on Mobile: Search Input + Collapsible Reading Options Toggle */}
              <div className="col-span-12 flex items-center gap-2 md:contents">
                <div className="relative min-w-0 flex-1 md:min-w-[220px]">
                  <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E] dark:text-stone-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Pesquisar palavra, transliteração ou Strong..."
                    className="min-h-[44px] w-full rounded-md border border-[#D4CBBF] bg-white py-1.5 pl-9 pr-8 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none md:min-h-[38px] dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Limpar pesquisa"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-1.5 text-[#57534E] hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-white"
                    >
                      <CloseIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Mobile-only Options Toggle Button */}
                <button
                  type="button"
                  onClick={() => setMobileOptionsOpen((prev) => !prev)}
                  aria-expanded={mobileOptionsOpen}
                  aria-label="Opções de leitura e letra"
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors md:hidden ${
                    mobileOptionsOpen
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5] dark:border-[#F2EFE9] dark:bg-[#F2EFE9] dark:text-[#11100F]'
                      : 'border-[#D4CBBF] bg-white text-[#1C1917] dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]'
                  }`}
                >
                  <SlidersIcon className="h-4 w-4 shrink-0" />
                  <span>Opções</span>
                </button>
              </div>

              {/* Desktop Inline Font Size Controls */}
              <div className="hidden items-center rounded-md border border-[#D4CBBF] bg-white md:flex dark:border-[#302C28] dark:bg-[#1E1C19]">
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

              {/* Desktop Inline High-Contrast Light / Dark Toggle */}
              <button
                type="button"
                onClick={() =>
                  setPreferences((prev) => ({
                    ...prev,
                    theme: prev.theme === 'dark' ? 'light' : 'dark',
                  }))
                }
                aria-label="Alternar modo claro e escuro"
                className="hidden min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#D4CBBF] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EAE2D6] md:inline-flex dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9] dark:hover:bg-[#2A2723]"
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

            {/* Collapsible Mobile Options Panel + Always-Visible Desktop Secondary Options Row */}
            <div
              className={`${
                mobileOptionsOpen ? 'mt-3 block' : 'hidden'
              } border-t border-[#E6DFD3] pt-3 text-xs md:mt-2.5 md:block md:pt-2.5 dark:border-[#262320]`}
            >
              {/* Mobile-only Font & Theme row inside collapsible drawer */}
              <div className="mb-3 flex items-center justify-between gap-2 md:hidden">
                <div className="flex items-center rounded-md border border-[#D4CBBF] bg-white dark:border-[#302C28] dark:bg-[#1E1C19]">
                  <button
                    type="button"
                    onClick={() => adjustFontScale(-0.1)}
                    aria-label="Diminuir tamanho da letra"
                    className="min-h-[42px] cursor-pointer px-3.5 text-sm font-semibold text-[#1C1917] dark:text-[#F2EFE9]"
                  >
                    A−
                  </button>
                  <span className="border-x border-[#EBE5DA] px-2.5 font-mono-ref text-xs text-[#57534E] dark:border-[#2E2B27] dark:text-stone-400">
                    {Math.round(preferences.fontScale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustFontScale(0.1)}
                    aria-label="Aumentar tamanho da letra"
                    className="min-h-[42px] cursor-pointer px-3.5 text-sm font-semibold text-[#1C1917] dark:text-[#F2EFE9]"
                  >
                    A+
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPreferences((prev) => ({
                      ...prev,
                      theme: prev.theme === 'dark' ? 'light' : 'dark',
                    }))
                  }
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-md border border-[#D4CBBF] bg-white px-3.5 text-xs font-medium text-[#1C1917] dark:border-[#302C28] dark:bg-[#1E1C19] dark:text-[#F2EFE9]"
                >
                  {preferences.theme === 'dark' ? (
                    <>
                      <SunIcon className="h-4 w-4" />
                      <span>Modo Claro</span>
                    </>
                  ) : (
                    <>
                      <MoonIcon className="h-4 w-4" />
                      <span>Modo Escuro</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col gap-2.5 md:flex-row md:flex-wrap md:items-center md:justify-between">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[#57534E] md:flex md:flex-wrap md:items-center md:gap-4 dark:text-stone-400">
                  <label className="inline-flex min-h-[32px] cursor-pointer items-center gap-2 md:min-h-0 md:gap-1.5">
                    <input
                      type="checkbox"
                      checked={preferences.showTranslit}
                      onChange={(e) =>
                        setPreferences((p) => ({ ...p, showTranslit: e.target.checked }))
                      }
                      className="h-4 w-4 accent-[#1E3A8A] md:h-3.5 md:w-3.5"
                    />
                    <span>Transliteração</span>
                  </label>
                  <label className="inline-flex min-h-[32px] cursor-pointer items-center gap-2 md:min-h-0 md:gap-1.5">
                    <input
                      type="checkbox"
                      checked={preferences.showStrong}
                      onChange={(e) =>
                        setPreferences((p) => ({ ...p, showStrong: e.target.checked }))
                      }
                      className="h-4 w-4 accent-[#1E3A8A] md:h-3.5 md:w-3.5"
                    />
                    <span>Strong</span>
                  </label>
                  <label className="inline-flex min-h-[32px] cursor-pointer items-center gap-2 md:min-h-0 md:gap-1.5">
                    <input
                      type="checkbox"
                      checked={preferences.showMorph}
                      onChange={(e) =>
                        setPreferences((p) => ({ ...p, showMorph: e.target.checked }))
                      }
                      className="h-4 w-4 accent-[#1E3A8A] md:h-3.5 md:w-3.5"
                    />
                    <span>Morfologia</span>
                  </label>
                  <label className="inline-flex min-h-[32px] cursor-pointer items-center gap-2 md:min-h-0 md:gap-1.5">
                    <input
                      type="checkbox"
                      checked={preferences.showAlmeida}
                      onChange={(e) =>
                        setPreferences((p) => ({ ...p, showAlmeida: e.target.checked }))
                      }
                      className="h-4 w-4 accent-[#1E3A8A] md:h-3.5 md:w-3.5"
                    />
                    <span>Tradução Almeida</span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveTab('dados')}
                    className="cursor-pointer py-1 text-xs font-medium text-[#1E3A8A] underline-offset-2 hover:underline dark:text-blue-300"
                  >
                    {allBooks.length} livros carregados · Catálogo dos 66 livros →
                  </button>
                </div>
              </div>
            </div>

            {/* Search Scope Switcher (Visible whenever user types a search query) */}
            {searchQuery.trim() && (
              <div className="mt-2.5 flex items-center gap-1 rounded border border-[#D4CBBF] bg-white p-0.5 sm:inline-flex dark:border-[#302C28] dark:bg-[#1E1C19]">
                <button
                  type="button"
                  onClick={() => setSearchScope('chapter')}
                  className={`min-h-[34px] flex-1 cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium sm:min-h-0 sm:flex-none ${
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
                  className={`min-h-[34px] flex-1 cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium sm:min-h-0 sm:flex-none ${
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
        </section>
      )}

      {/* Main Views (Extra bottom padding on mobile for fixed Bottom Tab Bar) */}
      <main className="pb-24 md:pb-8">
        {activeTab === 'leitura' && currentBook && currentChapter && (
          <div className="print-container mx-auto max-w-[1160px] px-4 py-6 sm:px-5 sm:py-8">
            {/* Editorial Chapter Header (Also serves as crisp Print Title Header) */}
            <div className="border-b border-[#DFD8CC] pb-4 sm:pb-5 dark:border-[#2E2B27]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-stone-400">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span>
                    {currentBook.testament === 'AT'
                      ? 'Antigo Testamento'
                      : 'Novo Testamento'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {currentBook.language === 'grego'
                      ? 'Grego Koiné (LTR)'
                      : currentBook.language === 'aramaico'
                        ? 'Aramaico Bíblico (RTL)'
                        : 'Hebraico Massorético (RTL)'}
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

              <h1 className="font-editorial mt-2 text-2xl font-semibold tracking-tight text-balance text-[#1C1917] sm:text-4xl dark:text-[#F2EFE9]">
                {currentBook.name} {currentChapter.chapter}
                {currentChapter.title && (
                  <span className="ml-2 font-normal text-[#57534E] sm:ml-3 dark:text-stone-400">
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
                        <div className="min-w-0">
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
                  <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-stone-400">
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
                {loadingBookId === currentBook.id && currentChapter.chapter !== selectedChapterNum ? (
                  <div className="my-10 rounded-md border border-[#DFD8CC] bg-white p-8 text-center text-sm text-[#57534E] dark:border-[#2E2B27] dark:bg-[#161412] dark:text-stone-400">
                    A abrir {currentBook.name} {selectedChapterNum} a partir do armazenamento offline...
                  </div>
                ) : chapterVerses.length === 0 ? (
                  <div className="my-10 rounded-md border border-[#DFD8CC] bg-white p-8 text-center text-sm text-[#57534E] dark:border-[#2E2B27] dark:bg-[#161412] dark:text-stone-400">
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

                {/* Previous / Next Chapter Navigation (Mobile & Desktop) */}
                {availableChapterNums.length > 1 && (
                  <div className="no-print mt-6 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={selectedChapterNum <= availableChapterNums[0]}
                      onClick={() => {
                        const idx = availableChapterNums.indexOf(selectedChapterNum);
                        if (idx > 0) {
                          setSelectedChapterNum(availableChapterNums[idx - 1]);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="min-h-[42px] cursor-pointer rounded-md border border-[#DFD8CC] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F4EFE6] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2E2B27] dark:bg-[#1A1816] dark:text-[#F2EFE9]"
                    >
                      ← Cap. anterior
                    </button>
                    <span className="font-mono-ref text-xs text-[#57534E] dark:text-stone-400">
                      {currentBook.name} {selectedChapterNum}/{availableChapterNums[availableChapterNums.length - 1]}
                    </span>
                    <button
                      type="button"
                      disabled={selectedChapterNum >= availableChapterNums[availableChapterNums.length - 1]}
                      onClick={() => {
                        const idx = availableChapterNums.indexOf(selectedChapterNum);
                        if (idx >= 0 && idx < availableChapterNums.length - 1) {
                          setSelectedChapterNum(availableChapterNums[idx + 1]);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="min-h-[42px] cursor-pointer rounded-md border border-[#DFD8CC] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F4EFE6] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2E2B27] dark:bg-[#1A1816] dark:text-[#F2EFE9]"
                    >
                      Cap. seguinte →
                    </button>
                  </div>
                )}

                {/* Chapter-level General Study Notes */}
                <section
                  className={`verse-block mt-8 rounded-md border border-[#DFD8CC] bg-[#F4EFE6]/60 p-4 sm:p-5 dark:border-[#2E2B27] dark:bg-[#161412] ${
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
                    <p className="print-only mt-2 hidden whitespace-pre-wrap text-sm text-black">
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
            onOpenBook={handleOpenBookFromCatalog}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (Desktop only; Hidden on Mobile & Print) */}
      <footer className="no-print hidden border-t border-[#DFD8CC] py-6 md:block dark:border-[#2E2B27]">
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
              Catálogo 66 Livros / Backup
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

      {/* Native-Style Fixed Bottom Tab Bar for Android / Mobile Touchscreens (Hidden on Desktop & Print) */}
      <nav
        aria-label="Navegação inferior"
        className="no-print pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#DFD8CC] bg-[#FBF9F5]/95 backdrop-blur-xs md:hidden dark:border-[#2E2B27] dark:bg-[#11100F]/95"
      >
        <div className="grid grid-cols-3">
          <button
            type="button"
            onClick={() => {
              setActiveTab('leitura');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-medium transition-colors ${
              activeTab === 'leitura'
                ? 'text-[#1C1917] dark:text-[#F2EFE9]'
                : 'text-[#78716C] dark:text-stone-400'
            }`}
          >
            <BookOpenIcon className="h-5 w-5" />
            <span>Leitura</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('lexico');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-medium transition-colors ${
              activeTab === 'lexico'
                ? 'text-[#1C1917] dark:text-[#F2EFE9]'
                : 'text-[#78716C] dark:text-stone-400'
            }`}
          >
            <LexiconIcon className="h-5 w-5" />
            <span>Strong</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('dados');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-medium transition-colors ${
              activeTab === 'dados'
                ? 'text-[#1C1917] dark:text-[#F2EFE9]'
                : 'text-[#78716C] dark:text-stone-400'
            }`}
          >
            <LibraryIcon className="h-5 w-5" />
            <span>Livros ({allBooks.length}/66)</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
