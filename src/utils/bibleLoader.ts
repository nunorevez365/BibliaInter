import type { Book, Chapter, InterlinearWord, Verse } from '../types/bible';
import { DEFAULT_BOOKS } from '../data/defaultBooks';

type RawWordTuple = [string, string, string, string, string];
type RawVerseTuple = [number, string, RawWordTuple[]];
interface RawChapter {
  c: number;
  v: RawVerseTuple[];
}
interface RawBookFile {
  id: string;
  name: string;
  originalName: string;
  testament: 'AT' | 'NT';
  language: 'hebraico' | 'aramaico' | 'grego';
  direction: 'rtl' | 'ltr';
  chapters: RawChapter[];
}

const fullBookCache = new Map<string, Book>();
const inflightLoads = new Map<string, Promise<Book | null>>();

const HANDCRAFTED_CHAPTERS_BY_BOOK = new Map<string, Map<number, Chapter>>();
// Preserve our 12 complete handcrafted Portuguese chapters verbatim (Génesis 1, Êxodo 20, Salmos 1/23/91/121, Isaías 53, João 1, 1 Cor 13, Efésios 2, 1 João 1, Judas 1)
const FULL_HANDCRAFTED_KEYS = new Set([
  'genesis:1',
  'exodo:20',
  'salmos:1',
  'salmos:23',
  'salmos:91',
  'salmos:121',
  'isaias:53',
  'joao:1',
  '1corintios:13',
  'efesios:2',
  '1joao:1',
  'judas:1',
]);

for (const book of DEFAULT_BOOKS) {
  for (const ch of book.chapters) {
    if (FULL_HANDCRAFTED_KEYS.has(`${book.id}:${ch.chapter}`)) {
      let chMap = HANDCRAFTED_CHAPTERS_BY_BOOK.get(book.id);
      if (!chMap) {
        chMap = new Map<number, Chapter>();
        HANDCRAFTED_CHAPTERS_BY_BOOK.set(book.id, chMap);
      }
      chMap.set(ch.chapter, ch);
    }
  }
}

function unpackBook(raw: RawBookFile): Book {
  const handcraftedMap = HANDCRAFTED_CHAPTERS_BY_BOOK.get(raw.id);
  const chapters: Chapter[] = raw.chapters.map((rc) => {
    const handcrafted = handcraftedMap?.get(rc.c);
    if (handcrafted) {
      return handcrafted;
    }
    const verses: Verse[] = rc.v.map(([num, almeida, rawWords]) => {
      const words: InterlinearWord[] = rawWords.map(([orig, translit, lit, strong, morph]) => ({
        orig,
        translit,
        lit,
        strong,
        morph,
      }));
      return { num, almeida, words };
    });
    return { chapter: rc.c, verses };
  });

  return {
    id: raw.id,
    name: raw.name,
    originalName: raw.originalName,
    testament: raw.testament,
    language: raw.language,
    direction: raw.direction,
    chapters,
  };
}

/**
 * Loads the complete local offline JSON file for a Bible book from /bible/{bookId}.json
 * (packaged locally inside dist/ and Android Capacitor APK assets — zero internet needed).
 */
export async function loadFullOfflineBook(bookId: string): Promise<Book | null> {
  const cached = fullBookCache.get(bookId);
  if (cached) return cached;

  const existing = inflightLoads.get(bookId);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const base = import.meta.env.BASE_URL || '/';
      const url = `${base.endsWith('/') ? base : `${base}/`}bible/${encodeURIComponent(bookId)}.json`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const raw = (await res.json()) as RawBookFile;
      const unpacked = unpackBook(raw);
      fullBookCache.set(bookId, unpacked);
      return unpacked;
    } catch {
      return null;
    } finally {
      inflightLoads.delete(bookId);
    }
  })();

  inflightLoads.set(bookId, promise);
  return promise;
}

export function getCachedFullBook(bookId: string): Book | undefined {
  return fullBookCache.get(bookId);
}
