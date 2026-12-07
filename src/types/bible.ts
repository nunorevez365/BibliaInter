export type Testament = 'AT' | 'NT';
export type BiblicalLanguage = 'hebraico' | 'aramaico' | 'grego';
export type TextDirection = 'rtl' | 'ltr';

export interface InterlinearWord {
  /** Original Hebrew/Aramaic (with niqqud) or Koine Greek (with accents) */
  orig: string;
  /** Portuguese phonetic transliteration */
  translit: string;
  /** Literal word-for-word translation in Portuguese */
  lit: string;
  /** Strong's concordance number (e.g. H430, G3056) */
  strong: string;
  /** Morphological parsing code (e.g. N-mp, V-Qal-Perf-3ms, N-NSM) */
  morph: string;
}

export interface Verse {
  num: number;
  /** Fluid reference translation (Almeida classical style) */
  almeida: string;
  /** Word-by-word interlinear breakdown */
  words: InterlinearWord[];
}

export interface Chapter {
  chapter: number;
  title?: string;
  verses: Verse[];
}

export interface Book {
  id: string;
  name: string;
  originalName: string;
  testament: Testament;
  language: BiblicalLanguage;
  direction: TextDirection;
  chapters: Chapter[];
  isCustom?: boolean;
}

/** Key format: `${bookId}:${chapter}:${verseNum}` or `${bookId}:${chapter}:chapter` */
export type StudyNotesMap = Record<string, string>;

export interface AppPreferences {
  theme: 'light' | 'dark';
  fontScale: number; // 0.85 to 1.4
  showTranslit: boolean;
  showMorph: boolean;
  showStrong: boolean;
  showAlmeida: boolean;
}

export interface BackupPayload {
  version: string;
  exportedAt: string;
  customBooks: Book[];
  notes: StudyNotesMap;
  preferences?: AppPreferences;
}

export interface StrongOccurrence {
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  direction: TextDirection;
  language: BiblicalLanguage;
  word: InterlinearWord;
  almeida: string;
}
