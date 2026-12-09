import type { BiblicalLanguage, Testament, TextDirection } from '../types/bible';

export interface CanonBookMeta {
  id: string;
  name: string;
  originalName: string;
  testament: Testament;
  language: BiblicalLanguage;
  direction: TextDirection;
  totalChapters: number;
}

/** Catálogo canónico completo dos 66 livros da Bíblia (39 AT + 27 NT). */
export const BIBLE_CANON: CanonBookMeta[] = [
  // Antigo Testamento (39)
  { id: 'genesis', name: 'Génesis', originalName: 'בְּרֵאשִׁית', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 50 },
  { id: 'exodo', name: 'Êxodo', originalName: 'שְׁמוֹת', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 40 },
  { id: 'levitico', name: 'Levítico', originalName: 'וַיִּקְרָא', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 27 },
  { id: 'numeros', name: 'Números', originalName: 'בְּמִדְבַּר', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 36 },
  { id: 'deuteronomio', name: 'Deuteronómio', originalName: 'דְּבָרִים', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 34 },
  { id: 'josue', name: 'Josué', originalName: 'יְהוֹשֻׁעַ', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 24 },
  { id: 'juizes', name: 'Juízes', originalName: 'שׁוֹפְטִים', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 21 },
  { id: 'rute', name: 'Rute', originalName: 'רוּת', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 4 },
  { id: '1samuel', name: '1 Samuel', originalName: 'שְׁמוּאֵל א', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 31 },
  { id: '2samuel', name: '2 Samuel', originalName: 'שְׁמוּאֵל ב', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 24 },
  { id: '1reis', name: '1 Reis', originalName: 'מְלָכִים א', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 22 },
  { id: '2reis', name: '2 Reis', originalName: 'מְלָכִים ב', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 25 },
  { id: '1cronicas', name: '1 Crónicas', originalName: 'דִּבְרֵי הַיָּמִים א', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 29 },
  { id: '2cronicas', name: '2 Crónicas', originalName: 'דִּבְרֵי הַיָּמִים ב', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 36 },
  { id: 'esdras', name: 'Esdras', originalName: 'עֶזְרָא', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 10 },
  { id: 'neemias', name: 'Neemias', originalName: 'נְחֶמְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 13 },
  { id: 'ester', name: 'Ester', originalName: 'אֶסְתֵּר', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 10 },
  { id: 'job', name: 'Jó', originalName: 'אִיּוֹב', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 42 },
  { id: 'salmos', name: 'Salmos', originalName: 'תְּהִלִּים', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 150 },
  { id: 'proverbios', name: 'Provérbios', originalName: 'מִשְׁלֵי', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 31 },
  { id: 'eclesiastes', name: 'Eclesiastes', originalName: 'קֹהֶלֶת', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 12 },
  { id: 'canticos', name: 'Cânticos', originalName: 'שִׁיר הַשִּׁירִים', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 8 },
  { id: 'isaias', name: 'Isaías', originalName: 'יְשַׁעְיָהוּ', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 66 },
  { id: 'jeremias', name: 'Jeremias', originalName: 'יִרְמְיָהוּ', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 52 },
  { id: 'lamentacoes', name: 'Lamentações', originalName: 'אֵיכָה', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 5 },
  { id: 'ezequiel', name: 'Ezequiel', originalName: 'יְחֶזְקֵאל', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 48 },
  { id: 'daniel', name: 'Daniel', originalName: 'דָּנִיֵּאל', testament: 'AT', language: 'aramaico', direction: 'rtl', totalChapters: 12 },
  { id: 'oseias', name: 'Oseias', originalName: 'הוֹשֵׁעַ', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 14 },
  { id: 'joel', name: 'Joel', originalName: 'יוֹאֵל', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 3 },
  { id: 'amos', name: 'Amós', originalName: 'עָמוֹס', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 9 },
  { id: 'obadias', name: 'Obadias', originalName: 'עֹבַדְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 1 },
  { id: 'jonas', name: 'Jonas', originalName: 'יוֹנָה', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 4 },
  { id: 'miqueias', name: 'Miqueias', originalName: 'מִיכָה', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 7 },
  { id: 'naum', name: 'Naum', originalName: 'נַחוּם', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 3 },
  { id: 'habacuque', name: 'Habacuque', originalName: 'חֲבַקּוּק', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 3 },
  { id: 'sofonias', name: 'Sofonias', originalName: 'צְפַנְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 3 },
  { id: 'ageu', name: 'Ageu', originalName: 'חַגַּי', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 2 },
  { id: 'zacarias', name: 'Zacarias', originalName: 'זְכַרְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 14 },
  { id: 'malaquias', name: 'Malaquias', originalName: 'מַלְאָכִי', testament: 'AT', language: 'hebraico', direction: 'rtl', totalChapters: 4 },

  // Novo Testamento (27)
  { id: 'mateus', name: 'Mateus', originalName: 'ΚΑΤΑ ΜΑΤΘΑΙΟΝ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 28 },
  { id: 'marcos', name: 'Marcos', originalName: 'ΚΑΤΑ ΜΑΡΚΟΝ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 16 },
  { id: 'lucas', name: 'Lucas', originalName: 'ΚΑΤΑ ΛΟΥΚΑΝ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 24 },
  { id: 'joao', name: 'João', originalName: 'ΚΑΤΑ ΙΩΑΝΝΗΝ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 21 },
  { id: 'atos', name: 'Atos', originalName: 'ΠΡΑΞΕΙΣ ΑΠΟΣΤΟΛΩΝ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 28 },
  { id: 'romanos', name: 'Romanos', originalName: 'ΠΡΟΣ ΡΩΜΑΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 16 },
  { id: '1corintios', name: '1 Coríntios', originalName: 'ΠΡΟΣ ΚΟΡΙΝΘΙΟΥΣ Α', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 16 },
  { id: '2corintios', name: '2 Coríntios', originalName: 'ΠΡΟΣ ΚΟΡΙΝΘΙΟΥΣ Β', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 13 },
  { id: 'galatas', name: 'Gálatas', originalName: 'ΠΡΟΣ ΓΑΛΑΤΑΣ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 6 },
  { id: 'efesios', name: 'Efésios', originalName: 'ΠΡΟΣ ΕΦΕΣΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 6 },
  { id: 'filipenses', name: 'Filipenses', originalName: 'ΠΡΟΣ ΦΙΛΙΠΠΗΣΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 4 },
  { id: 'colossenses', name: 'Colossenses', originalName: 'ΠΡΟΣ ΚΟΛΟΣΣΑΕΙΣ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 4 },
  { id: '1tessalonicenses', name: '1 Tessalonicenses', originalName: 'ΠΡΟΣ ΘΕΣΣΑΛΟΝΙΚΕΙΣ Α', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 5 },
  { id: '2tessalonicenses', name: '2 Tessalonicenses', originalName: 'ΠΡΟΣ ΘΕΣΣΑΛΟΝΙΚΕΙΣ Β', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 3 },
  { id: '1timoteo', name: '1 Timóteo', originalName: 'ΠΡΟΣ ΤΙΜΟΘΕΟΝ Α', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 6 },
  { id: '2timoteo', name: '2 Timóteo', originalName: 'ΠΡΟΣ ΤΙΜΟΘΕΟΝ Β', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 4 },
  { id: 'tito', name: 'Tito', originalName: 'ΠΡΟΣ ΤΙΤΟΝ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 3 },
  { id: 'filemon', name: 'Filemon', originalName: 'ΠΡΟΣ ΦΙΛΗΜΟΝΑ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 1 },
  { id: 'hebreus', name: 'Hebreus', originalName: 'ΠΡΟΣ ΕΒΡΑΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 13 },
  { id: 'tiago', name: 'Tiago', originalName: 'ΙΑΚΩΒΟΥ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 5 },
  { id: '1pedro', name: '1 Pedro', originalName: 'ΠΕΤΡΟΥ Α', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 5 },
  { id: '2pedro', name: '2 Pedro', originalName: 'ΠΡΟΣ ΠΕΤΡΟΥ Β', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 3 },
  { id: '1joao', name: '1 João', originalName: 'ΙΩΑΝΝΟΥ Α', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 5 },
  { id: '2joao', name: '2 João', originalName: 'ΙΩΑΝΝΟΥ Β', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 1 },
  { id: '3joao', name: '3 João', originalName: 'ΙΩΑΝΝΟΥ Γ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 1 },
  { id: 'judas', name: 'Judas', originalName: 'ΙΟΥΔΑ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 1 },
  { id: 'apocalipse', name: 'Apocalipse', originalName: 'ΑΠΟΚΑΛΥΨΙΣ ΙΩΑΝΝΟΥ', testament: 'NT', language: 'grego', direction: 'ltr', totalChapters: 22 },
];
