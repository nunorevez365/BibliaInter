import type { Book } from '../types/bible';
import { BIBLE_CANON } from './bibleCanon';
import { GENESIS_BOOK } from './genesis1';
import { EXODUS_BOOK, ISAIAH_BOOK, PSALMS_BOOK } from './otChapters';
import { OT_BOOKS_PART_1 } from './otBooksPart1';
import { OT_BOOKS_PART_2 } from './otBooksPart2';
import { JOHN_BOOK } from './john1';
import {
  EPHESIANS_BOOK,
  FIRST_CORINTHIANS_BOOK,
  FIRST_JOHN_BOOK,
  JUDE_BOOK,
} from './ntChapters';
import { NT_ALL_OTHER_BOOKS } from './ntAllBooks';

const ALL_EMBEDDED_BY_ID = new Map<string, Book>(
  [
    GENESIS_BOOK,
    EXODUS_BOOK,
    PSALMS_BOOK,
    ISAIAH_BOOK,
    ...OT_BOOKS_PART_1,
    ...OT_BOOKS_PART_2,
    JOHN_BOOK,
    FIRST_CORINTHIANS_BOOK,
    EPHESIANS_BOOK,
    FIRST_JOHN_BOOK,
    JUDE_BOOK,
    ...NT_ALL_OTHER_BOOKS,
  ].map((book) => [book.id, book])
);

/**
 * Biblioteca completa embutida 100% offline:
 * Todos os 66 livros da Bíblia (39 Antigo Testamento + 27 Novo Testamento)
 * ordenados canonicamente em Hebraico Massorético, Aramaico Bíblico (RTL) e Grego Koiné (LTR).
 */
export const DEFAULT_BOOKS: Book[] = BIBLE_CANON.map((meta) =>
  ALL_EMBEDDED_BY_ID.get(meta.id)
).filter((book): book is Book => Boolean(book));

export const SAMPLE_CHAPTER_TEMPLATE = {
  book: {
    id: 'salmos',
    name: 'Salmos',
    originalName: 'תְּהִלִּים',
    testament: 'AT' as const,
    language: 'hebraico' as const,
    direction: 'rtl' as const,
  },
  chapter: {
    chapter: 100,
    title: 'Exortação ao Louvor',
    verses: [
      {
        num: 1,
        almeida: 'Celebrai com júbilo ao Senhor, todas as terras.',
        words: [
          { orig: 'מִזְמוֹר', translit: 'mizmôr', lit: 'Salmo', strong: 'H4210', morph: 'N-ms' },
          { orig: 'לְתוֹדָה', translit: 'letodá', lit: 'de-ação-de-graças', strong: 'H8426', morph: 'Prep-l | N-fs' },
          { orig: 'הָרִיעוּ', translit: 'haríu', lit: 'aclamai', strong: 'H7321', morph: 'V-Hifil-Imp-mp' },
          { orig: 'לַיהוָה', translit: 'la-Adonái', lit: 'ao-SENHOR', strong: 'H3068', morph: 'Prep-l | N-ms' },
          { orig: 'כָּל־הָאָרֶץ', translit: 'kol-ha-árets', lit: 'toda-a-terra', strong: 'H776', morph: 'N-msc | Art | N-fs' },
        ],
      },
    ],
  },
};
