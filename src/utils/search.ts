import type { Book, InterlinearWord, StrongOccurrence, Verse } from '../types/bible';

/**
 * Removes Latin accents, Hebrew niqqud/cantillation marks (U+0591-U+05C7),
 * and Greek polytonic diacritics for tolerant instant offline search.
 */
export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u0591-\u05C7]/g, '')
    .toLowerCase()
    .trim();
}

export function wordMatchesQuery(word: InterlinearWord, normalizedQuery: string): boolean {
  if (!normalizedQuery) return false;
  return (
    normalizeSearchText(word.lit).includes(normalizedQuery) ||
    normalizeSearchText(word.translit).includes(normalizedQuery) ||
    normalizeSearchText(word.strong).includes(normalizedQuery) ||
    normalizeSearchText(word.orig).includes(normalizedQuery) ||
    normalizeSearchText(word.morph).includes(normalizedQuery)
  );
}

export function verseMatchesQuery(verse: Verse, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  if (normalizeSearchText(verse.almeida).includes(normalizedQuery)) return true;
  return verse.words.some((w) => wordMatchesQuery(w, normalizedQuery));
}

export interface StrongSummary {
  code: string;
  language: 'hebraico' | 'aramaico' | 'grego';
  direction: 'rtl' | 'ltr';
  sampleOrig: string;
  sampleTranslit: string;
  glosses: string[];
  occurrences: StrongOccurrence[];
}

export function buildStrongIndex(books: Book[]): StrongSummary[] {
  const map = new Map<string, StrongSummary>();

  for (const book of books) {
    for (const ch of book.chapters) {
      for (const verse of ch.verses) {
        for (const word of verse.words) {
          const code = word.strong.trim().toUpperCase();
          if (!code) continue;

          let entry = map.get(code);
          if (!entry) {
            entry = {
              code,
              language: book.language,
              direction: book.direction,
              sampleOrig: word.orig,
              sampleTranslit: word.translit,
              glosses: [],
              occurrences: [],
            };
            map.set(code, entry);
          }

          if (!entry.glosses.includes(word.lit) && entry.glosses.length < 5) {
            entry.glosses.push(word.lit);
          }

          entry.occurrences.push({
            bookId: book.id,
            bookName: book.name,
            chapter: ch.chapter,
            verse: verse.num,
            direction: book.direction,
            language: book.language,
            word,
            almeida: verse.almeida,
          });
        }
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.occurrences.length !== a.occurrences.length) {
      return b.occurrences.length - a.occurrences.length;
    }
    return a.code.localeCompare(b.code, undefined, { numeric: true });
  });
}
