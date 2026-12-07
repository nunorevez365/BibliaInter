import type { Book } from '../types/bible';
import { GENESIS_BOOK } from './genesis1';
import { JOHN_BOOK } from './john1';

export const DEFAULT_BOOKS: Book[] = [GENESIS_BOOK, JOHN_BOOK];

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
    chapter: 23,
    title: 'O Senhor é o meu Pastor',
    verses: [
      {
        num: 1,
        almeida: 'O Senhor é o meu pastor, nada me faltará.',
        words: [
          { orig: 'מִזְמוֹר', translit: 'mizmôr', lit: 'salmo', strong: 'H4210', morph: 'N-ms' },
          { orig: 'לְדָוִד', translit: 'ledavíd', lit: 'de-David', strong: 'H1732', morph: 'Prep-l | N-ms' },
          { orig: 'יְהוָה', translit: 'Adonái', lit: 'SENHOR', strong: 'H3068', morph: 'N-ms' },
          { orig: 'רֹעִי', translit: 'roí', lit: 'meu-pastor', strong: 'H7462', morph: 'V-Qal-Prtcpl-msc | 1cs' },
          { orig: 'לֹא', translit: 'lô', lit: 'não', strong: 'H3808', morph: 'Adv' },
          { orig: 'אֶחְסָר', translit: 'ekhsár', lit: 'terei-falta', strong: 'H2637', morph: 'V-Qal-Impf-1cs' },
        ],
      },
    ],
  },
};
