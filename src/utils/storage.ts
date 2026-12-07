import type {
  AppPreferences,
  BackupPayload,
  Book,
  Chapter,
  StudyNotesMap,
} from '../types/bible';

const STORAGE_KEYS = {
  NOTES: 'mib_offline_notes_v1',
  CUSTOM_BOOKS: 'mib_offline_custom_books_v1',
  PREFS: 'mib_offline_prefs_v1',
} as const;

export const DEFAULT_PREFERENCES: AppPreferences = {
  theme: 'light',
  fontScale: 1,
  showTranslit: true,
  showMorph: true,
  showStrong: true,
  showAlmeida: true,
};

export function loadPreferences(): AppPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFS);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<AppPreferences>;
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
      fontScale:
        typeof parsed.fontScale === 'number'
          ? Math.min(1.4, Math.max(0.85, parsed.fontScale))
          : DEFAULT_PREFERENCES.fontScale,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: AppPreferences): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(prefs));
  } catch {
    // Storage quota or private browsing restriction
  }
}

export function loadNotes(): StudyNotesMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as StudyNotesMap) : {};
  } catch {
    return {};
  }
}

export function saveNotes(notes: StudyNotesMap): void {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  } catch {
    // Storage quota restriction
  }
}

export function loadCustomBooks(): Book[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_BOOKS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Book[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomBooks(books: Book[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_BOOKS, JSON.stringify(books));
  } catch {
    // Storage quota restriction
  }
}

/**
 * Merges base embedded books with user-imported custom books/chapters.
 * Matching book IDs combine chapters (custom chapter overrides same chapter number).
 */
export function mergeBooks(baseBooks: Book[], customBooks: Book[]): Book[] {
  const map = new Map<string, Book>();

  for (const book of baseBooks) {
    map.set(book.id, {
      ...book,
      chapters: book.chapters.map((c) => ({ ...c })),
    });
  }

  for (const custom of customBooks) {
    const existing = map.get(custom.id);
    if (!existing) {
      map.set(custom.id, {
        ...custom,
        isCustom: true,
        chapters: [...custom.chapters].sort((a, b) => a.chapter - b.chapter),
      });
    } else {
      const chapMap = new Map<number, Chapter>();
      for (const ch of existing.chapters) {
        chapMap.set(ch.chapter, ch);
      }
      for (const ch of custom.chapters) {
        chapMap.set(ch.chapter, ch);
      }
      map.set(custom.id, {
        ...existing,
        chapters: Array.from(chapMap.values()).sort((a, b) => a.chapter - b.chapter),
      });
    }
  }

  return Array.from(map.values());
}

/**
 * Merges newly imported custom books into existing custom books array.
 */
export function upsertCustomBooks(existing: Book[], incoming: Book[]): Book[] {
  const map = new Map<string, Book>();
  for (const b of existing) {
    map.set(b.id, { ...b, chapters: [...b.chapters] });
  }
  for (const inc of incoming) {
    const prev = map.get(inc.id);
    if (!prev) {
      map.set(inc.id, { ...inc, isCustom: true });
    } else {
      const chapMap = new Map<number, Chapter>();
      for (const ch of prev.chapters) chapMap.set(ch.chapter, ch);
      for (const ch of inc.chapters) chapMap.set(ch.chapter, ch);
      map.set(inc.id, {
        ...prev,
        ...inc,
        isCustom: true,
        chapters: Array.from(chapMap.values()).sort((a, b) => a.chapter - b.chapter),
      });
    }
  }
  return Array.from(map.values());
}

function isValidChapter(obj: unknown): obj is Chapter {
  if (!obj || typeof obj !== 'object') return false;
  const ch = obj as Record<string, unknown>;
  return typeof ch.chapter === 'number' && Array.isArray(ch.verses);
}

function normalizeBook(obj: Record<string, unknown>): Book | null {
  if (typeof obj.name !== 'string' || !Array.isArray(obj.chapters)) return null;
  const chapters = obj.chapters.filter(isValidChapter);
  if (chapters.length === 0) return null;

  const testament = obj.testament === 'NT' ? 'NT' : 'AT';
  const language =
    obj.language === 'grego'
      ? 'grego'
      : obj.language === 'aramaico'
        ? 'aramaico'
        : testament === 'NT'
          ? 'grego'
          : 'hebraico';
  const direction = obj.direction === 'ltr' || obj.direction === 'rtl'
    ? obj.direction
    : language === 'grego'
      ? 'ltr'
      : 'rtl';

  const id =
    typeof obj.id === 'string' && obj.id.trim()
      ? obj.id.trim().toLowerCase()
      : obj.name
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-');

  return {
    id,
    name: obj.name.trim(),
    originalName: typeof obj.originalName === 'string' ? obj.originalName : obj.name.trim(),
    testament,
    language,
    direction,
    chapters,
    isCustom: true,
  };
}

export interface ImportResult {
  books: Book[];
  notes: StudyNotesMap;
  preferences?: AppPreferences;
  chapterCount: number;
  noteCount: number;
}

/**
 * Parses and validates an imported JSON string.
 * Supports:
 * 1) Full BackupPayload ({ customBooks, notes, preferences })
 * 2) Wrapper { book: {...}, chapter: {...} }
 * 3) Single Book object ({ id, name, chapters: [...] })
 * 4) Array of Book objects ([{...}, ...])
 */
export function parseImportJson(rawText: string): ImportResult {
  const parsed = JSON.parse(rawText) as unknown;
  const importedBooks: Book[] = [];
  const importedNotes: StudyNotesMap = {};
  let importedPrefs: AppPreferences | undefined;

  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      if (item && typeof item === 'object') {
        const b = normalizeBook(item as Record<string, unknown>);
        if (b) importedBooks.push(b);
      }
    }
  } else if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;

    // Case 1: Full backup payload
    if (Array.isArray(obj.customBooks) || (obj.notes && typeof obj.notes === 'object')) {
      if (Array.isArray(obj.customBooks)) {
        for (const item of obj.customBooks) {
          if (item && typeof item === 'object') {
            const b = normalizeBook(item as Record<string, unknown>);
            if (b) importedBooks.push(b);
          }
        }
      }
      if (Array.isArray(obj.books)) {
        for (const item of obj.books) {
          if (item && typeof item === 'object') {
            const b = normalizeBook(item as Record<string, unknown>);
            if (b) importedBooks.push(b);
          }
        }
      }
      if (obj.notes && typeof obj.notes === 'object') {
        for (const [k, v] of Object.entries(obj.notes as Record<string, unknown>)) {
          if (typeof v === 'string' && v.trim()) {
            importedNotes[k] = v;
          }
        }
      }
      if (obj.preferences && typeof obj.preferences === 'object') {
        importedPrefs = {
          ...DEFAULT_PREFERENCES,
          ...(obj.preferences as Partial<AppPreferences>),
        };
      }
    } else if (obj.book && obj.chapter && typeof obj.book === 'object' && isValidChapter(obj.chapter)) {
      // Case 2: { book: {...}, chapter: {...} }
      const b = normalizeBook({
        ...(obj.book as Record<string, unknown>),
        chapters: [obj.chapter],
      });
      if (b) importedBooks.push(b);
    } else if (Array.isArray(obj.chapters)) {
      // Case 3: Single Book
      const b = normalizeBook(obj);
      if (b) importedBooks.push(b);
    }
  }

  const chapterCount = importedBooks.reduce((sum, b) => sum + b.chapters.length, 0);
  const noteCount = Object.keys(importedNotes).length;

  if (chapterCount === 0 && noteCount === 0) {
    throw new Error(
      'Nenhum capítulo válido ou nota pessoal encontrado no ficheiro JSON. Verifique o formato do modelo.'
    );
  }

  return {
    books: importedBooks,
    notes: importedNotes,
    preferences: importedPrefs,
    chapterCount,
    noteCount,
  };
}

export function buildBackupPayload(
  customBooks: Book[],
  notes: StudyNotesMap,
  preferences: AppPreferences
): BackupPayload {
  return {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    customBooks,
    notes,
    preferences,
  };
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
