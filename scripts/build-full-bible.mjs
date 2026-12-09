#!/usr/bin/env node
/**
 * Compila a Bíblia Interlinear Completa 100% Offline:
 * 66 livros · 1.189 capítulos · 31.102 versículos
 *
 * Fontes abertas e académicas:
 * - Antigo Testamento (Hebraico Massorético / Aramaico Bíblico): STEPBible TAHOT (CC BY 4.0)
 * - Novo Testamento (Grego Koiné): STEPBible TAGNT (CC BY 4.0)
 * - Referência em Português: Almeida Corrigida Fiel (pt_acf.json)
 * - Glossário Literal em Português: OtimizaPro/glossary-belem + léxico bíblico embutido
 *
 * Saída compacta por livro em public/bible/{bookId}.json para carregamento
 * instantâneo 100% offline na Web e no APK Android (Capacitor).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'bible');
const CACHE_DIR = path.join(ROOT, '.bible-cache');

const CANON = [
  // Antigo Testamento (39)
  { id: 'genesis', step: 'Gen', name: 'Génesis', originalName: 'בְּרֵאשִׁית', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'exodo', step: 'Exo', name: 'Êxodo', originalName: 'שְׁמוֹת', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'levitico', step: 'Lev', name: 'Levítico', originalName: 'וַיִּקְרָא', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'numeros', step: 'Num', name: 'Números', originalName: 'בְּמִדְבַּר', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'deuteronomio', step: 'Deu', name: 'Deuteronómio', originalName: 'דְּבָרִים', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'josue', step: 'Jos', name: 'Josué', originalName: 'יְהוֹשֻׁעַ', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'juizes', step: 'Jdg', name: 'Juízes', originalName: 'שׁוֹפְטִים', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'rute', step: 'Rut', name: 'Rute', originalName: 'רוּת', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: '1samuel', step: '1Sa', name: '1 Samuel', originalName: 'שְׁמוּאֵל א', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: '2samuel', step: '2Sa', name: '2 Samuel', originalName: 'שְׁמוּאֵל ב', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: '1reis', step: '1Ki', name: '1 Reis', originalName: 'מְלָכִים א', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: '2reis', step: '2Ki', name: '2 Reis', originalName: 'מְלָכִים ב', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: '1cronicas', step: '1Ch', name: '1 Crónicas', originalName: 'דִּבְרֵי הַיָּמִים א', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: '2cronicas', step: '2Ch', name: '2 Crónicas', originalName: 'דִּבְרֵי הַיָּמִים ב', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'esdras', step: 'Ezr', name: 'Esdras', originalName: 'עֶזְרָא', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'neemias', step: 'Neh', name: 'Neemias', originalName: 'נְחֶמְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'ester', step: 'Est', name: 'Ester', originalName: 'אֶסְתֵּר', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'job', step: 'Job', name: 'Jó', originalName: 'אִיּוֹב', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'salmos', step: 'Psa', name: 'Salmos', originalName: 'תְּהִלִּים', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'proverbios', step: 'Pro', name: 'Provérbios', originalName: 'מִשְׁלֵי', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'eclesiastes', step: 'Ecc', name: 'Eclesiastes', originalName: 'קֹהֶלֶת', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'canticos', step: 'Sng', name: 'Cânticos', originalName: 'שִׁיר הַשִּׁירִים', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'isaias', step: 'Isa', name: 'Isaías', originalName: 'יְשַׁעְיָהוּ', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'jeremias', step: 'Jer', name: 'Jeremias', originalName: 'יִרְמְיָהוּ', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'lamentacoes', step: 'Lam', name: 'Lamentações', originalName: 'אֵיכָה', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'ezequiel', step: 'Ezk', name: 'Ezequiel', originalName: 'יְחֶזְקֵאל', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'daniel', step: 'Dan', name: 'Daniel', originalName: 'דָּנִיֵּאל', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'oseias', step: 'Hos', name: 'Oseias', originalName: 'הוֹשֵׁעַ', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'joel', step: 'Jol', name: 'Joel', originalName: 'יוֹאֵל', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'amos', step: 'Amo', name: 'Amós', originalName: 'עָמוֹס', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'obadias', step: 'Oba', name: 'Obadias', originalName: 'עֹבַדְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'jonas', step: 'Jon', name: 'Jonas', originalName: 'יוֹנָה', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'miqueias', step: 'Mic', name: 'Miqueias', originalName: 'מִיכָה', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'naum', step: 'Nam', name: 'Naum', originalName: 'נַחוּם', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'habacuque', step: 'Hab', name: 'Habacuque', originalName: 'חֲבַקּוּק', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'sofonias', step: 'Zep', name: 'Sofonias', originalName: 'צְפַנְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'ageu', step: 'Hag', name: 'Ageu', originalName: 'חַגַּי', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'zacarias', step: 'Zec', name: 'Zacarias', originalName: 'זְכַרְיָה', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  { id: 'malaquias', step: 'Mal', name: 'Malaquias', originalName: 'מַלְאָכִי', testament: 'AT', language: 'hebraico', direction: 'rtl' },
  // Novo Testamento (27)
  { id: 'mateus', step: 'Mat', name: 'Mateus', originalName: 'ΚΑΤΑ ΜΑΤΘΑΙΟΝ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'marcos', step: 'Mrk', name: 'Marcos', originalName: 'ΚΑΤΑ ΜΑΡΚΟΝ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'lucas', step: 'Luk', name: 'Lucas', originalName: 'ΚΑΤΑ ΛΟΥΚΑΝ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'joao', step: 'Jhn', name: 'João', originalName: 'ΚΑΤΑ ΙΩΑΝΝΗΝ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'atos', step: 'Act', name: 'Atos', originalName: 'ΠΡΑΞΕΙΣ ΑΠΟΣΤΟΛΩΝ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'romanos', step: 'Rom', name: 'Romanos', originalName: 'ΠΡΟΣ ΡΩΜΑΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '1corintios', step: '1Co', name: '1 Coríntios', originalName: 'ΠΡΟΣ ΚΟΡΙΝΘΙΟΥΣ Α', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '2corintios', step: '2Co', name: '2 Coríntios', originalName: 'ΠΡΟΣ ΚΟΡΙΝΘΙΟΥΣ Β', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'galatas', step: 'Gal', name: 'Gálatas', originalName: 'ΠΡΟΣ ΓΑΛΑΤΑΣ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'efesios', step: 'Eph', name: 'Efésios', originalName: 'ΠΡΟΣ ΕΦΕΣΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'filipenses', step: 'Php', name: 'Filipenses', originalName: 'ΠΡΟΣ ΦΙΛΙΠΠΗΣΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'colossenses', step: 'Col', name: 'Colossenses', originalName: 'ΠΡΟΣ ΚΟΛΟΣΣΑΕΙΣ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '1tessalonicenses', step: '1Th', name: '1 Tessalonicenses', originalName: 'ΠΡΟΣ ΘΕΣΣΑΛΟΝΙΚΕΙΣ Α', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '2tessalonicenses', step: '2Th', name: '2 Tessalonicenses', originalName: 'ΠΡΟΣ ΘΕΣΣΑΛΟΝΙΚΕΙΣ Β', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '1timoteo', step: '1Ti', name: '1 Timóteo', originalName: 'ΠΡΟΣ ΤΙΜΟΘΕΟΝ Α', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '2timoteo', step: '2Ti', name: '2 Timóteo', originalName: 'ΠΡΟΣ ΤΙΜΟΘΕΟΝ Β', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'tito', step: 'Tit', name: 'Tito', originalName: 'ΠΡΟΣ ΤΙΤΟΝ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'filemon', step: 'Phm', name: 'Filemon', originalName: 'ΠΡΟΣ ΦΙΛΗΜΟΝΑ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'hebreus', step: 'Heb', name: 'Hebreus', originalName: 'ΠΡΟΣ ΕΒΡΑΙΟΥΣ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'tiago', step: 'Jas', name: 'Tiago', originalName: 'ΙΑΚΩΒΟΥ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '1pedro', step: '1Pe', name: '1 Pedro', originalName: 'ΠΕΤΡΟΥ Α', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '2pedro', step: '2Pe', name: '2 Pedro', originalName: 'ΠΡΟΣ ΠΕΤΡΟΥ Β', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '1joao', step: '1Jn', name: '1 João', originalName: 'ΙΩΑΝΝΟΥ Α', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '2joao', step: '2Jn', name: '2 João', originalName: 'ΙΩΑΝΝΟΥ Β', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: '3joao', step: '3Jn', name: '3 João', originalName: 'ΙΩΑΝΝΟΥ Γ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'judas', step: 'Jud', name: 'Judas', originalName: 'ΙΟΥΔΑ', testament: 'NT', language: 'grego', direction: 'ltr' },
  { id: 'apocalipse', step: 'Rev', name: 'Apocalipse', originalName: 'ΑΠΟΚΑΛΥΨΙΣ ΙΩΑΝΝΟΥ', testament: 'NT', language: 'grego', direction: 'ltr' },
];

const SOURCES = {
  ptAcf: {
    file: 'pt_acf.json',
    url: 'https://raw.githubusercontent.com/thiagobodruk/bible/master/json/pt_acf.json',
  },
  hebGlossary: {
    file: 'glossary_hebrew.json',
    url: 'https://raw.githubusercontent.com/OtimizaPro/glossary-belem/main/hebrew.json',
  },
  grkGlossary: {
    file: 'glossary_greek.json',
    url: 'https://raw.githubusercontent.com/OtimizaPro/glossary-belem/main/greek.json',
  },
  tahot1: {
    file: 'TAHOT_Gen-Deu.txt',
    url: 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Translators%20Amalgamated%20OT%2BNT/TAHOT%20Gen-Deu%20-%20Translators%20Amalgamated%20Hebrew%20OT%20-%20STEPBible.org%20CC%20BY.txt',
  },
  tahot2: {
    file: 'TAHOT_Jos-Est.txt',
    url: 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Translators%20Amalgamated%20OT%2BNT/TAHOT%20Jos-Est%20-%20Translators%20Amalgamated%20Hebrew%20OT%20-%20STEPBible.org%20CC%20BY.txt',
  },
  tahot3: {
    file: 'TAHOT_Job-Sng.txt',
    url: 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Translators%20Amalgamated%20OT%2BNT/TAHOT%20Job-Sng%20-%20Translators%20Amalgamated%20Hebrew%20OT%20-%20STEPBible.org%20CC%20BY.txt',
  },
  tahot4: {
    file: 'TAHOT_Isa-Mal.txt',
    url: 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Translators%20Amalgamated%20OT%2BNT/TAHOT%20Isa-Mal%20-%20Translators%20Amalgamated%20Hebrew%20OT%20-%20STEPBible.org%20CC%20BY.txt',
  },
  tagnt1: {
    file: 'TAGNT_Mat-Jhn.txt',
    url: 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Translators%20Amalgamated%20OT%2BNT/TAGNT%20Mat-Jhn%20-%20Translators%20Amalgamated%20Greek%20NT%20-%20STEPBible.org%20CC-BY.txt',
  },
  tagnt2: {
    file: 'TAGNT_Act-Rev.txt',
    url: 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Translators%20Amalgamated%20OT%2BNT/TAGNT%20Act-Rev%20-%20Translators%20Amalgamated%20Greek%20NT%20-%20STEPBible.org%20CC-BY.txt',
  },
};

/** Dicionário lexical rápido para termos bíblicos ingleses/espanhóis de alta frequência -> português */
const EN_TO_PT = {
  'the': 'o/a',
  'and': 'e',
  'of': 'de',
  'to': 'para',
  'in': 'em',
  'into': 'para-dentro',
  'from': 'de',
  'for': 'porque',
  'with': 'com',
  'on': 'sobre',
  'upon': 'sobre',
  'by': 'por',
  'at': 'em',
  'as': 'como',
  'not': 'não',
  'no': 'não',
  'but': 'mas',
  'or': 'ou',
  'if': 'se',
  'that': 'que',
  'which': 'que',
  'who': 'quem',
  'whom': 'a-quem',
  'this': 'este',
  'these': 'estes',
  'those': 'aqueles',
  'all': 'todo',
  'every': 'cada',
  'behold': 'eis',
  'now': 'agora',
  'then': 'então',
  'also': 'também',
  'even': 'até',
  'only': 'somente',
  'out': 'fora',
  'up': 'acima',
  'down': 'abaixo',
  'before': 'diante-de',
  'after': 'depois-de',
  'between': 'entre',
  'against': 'contra',
  'under': 'debaixo-de',
  'until': 'até',
  'because': 'porque',
  'therefore': 'portanto',
  'so': 'assim',
  'thus': 'assim',
  'there': 'ali',
  'here': 'aqui',
  'where': 'onde',
  'when': 'quando',
  'how': 'como',
  'why': 'por-que',
  'what': 'o-que',
  'i': 'eu',
  'me': 'me',
  'my': 'meu',
  'we': 'nós',
  'us': 'nos',
  'our': 'nosso',
  'you': 'tu/vós',
  'your': 'teu/vosso',
  'he': 'ele',
  'him': 'ele',
  'his': 'seu',
  'she': 'ela',
  'her': 'sua',
  'it': 'isto',
  'they': 'eles',
  'them': 'eles',
  'their': 'seus',
  'god': 'Deus',
  'lord': 'SENHOR',
  'jesus': 'Jesus',
  'christ': 'Cristo',
  'spirit': 'Espírito',
  'holy': 'santo',
  'heaven': 'céu',
  'heavens': 'céus',
  'earth': 'terra',
  'land': 'terra',
  'world': 'mundo',
  'man': 'homem',
  'men': 'homens',
  'woman': 'mulher',
  'wife': 'esposa',
  'son': 'filho',
  'sons': 'filhos',
  'daughter': 'filha',
  'father': 'pai',
  'mother': 'mãe',
  'brother': 'irmão',
  'brothers': 'irmãos',
  'people': 'povo',
  'nation': 'nação',
  'nations': 'nações',
  'israel': 'Israel',
  'judah': 'Judá',
  'jerusalem': 'Jerusalém',
  'egypt': 'Egito',
  'david': 'David',
  'moses': 'Moisés',
  'abraham': 'Abraão',
  'king': 'rei',
  'kingdom': 'reino',
  'priest': 'sacerdote',
  'prophet': 'profeta',
  'servant': 'servo',
  'angel': 'anjo',
  'day': 'dia',
  'days': 'dias',
  'night': 'noite',
  'year': 'ano',
  'years': 'anos',
  'time': 'tempo',
  'word': 'palavra',
  'words': 'palavras',
  'name': 'nome',
  'law': 'lei',
  'house': 'casa',
  'city': 'cidade',
  'hand': 'mão',
  'hands': 'mãos',
  'heart': 'coração',
  'soul': 'alma',
  'eye': 'olho',
  'eyes': 'olhos',
  'face': 'face',
  'mouth': 'boca',
  'voice': 'voz',
  'blood': 'sangue',
  'flesh': 'carne',
  'body': 'corpo',
  'water': 'água',
  'waters': 'águas',
  'fire': 'fogo',
  'light': 'luz',
  'darkness': 'trevas',
  'life': 'vida',
  'death': 'morte',
  'sin': 'pecado',
  'sins': 'pecados',
  'truth': 'verdade',
  'love': 'amor',
  'faith': 'fé',
  'grace': 'graça',
  'peace': 'paz',
  'glory': 'glória',
  'power': 'poder',
  'righteousness': 'justiça',
  'mercy': 'misericórdia',
  'salvation': 'salvação',
  'covenant': 'aliança',
  'way': 'caminho',
  'good': 'bom',
  'evil': 'mal',
  'great': 'grande',
  'one': 'um',
  'two': 'dois',
  'three': 'três',
  'seven': 'sete',
  'said': 'disse',
  'saying': 'dizendo',
  'say': 'dizer',
  'spoke': 'falou',
  'came': 'veio',
  'come': 'vir',
  'went': 'foi',
  'go': 'ir',
  'saw': 'viu',
  'see': 'ver',
  'heard': 'ouviu',
  'hear': 'ouvir',
  'knew': 'conheceu',
  'know': 'saber',
  'gave': 'deu',
  'give': 'dar',
  'made': 'fez',
  'make': 'fazer',
  'did': 'fez',
  'do': 'fazer',
  'was': 'era/foi',
  'were': 'eram',
  'is': 'é',
  'are': 'são',
  'be': 'ser',
  'will be': 'será',
  'shall be': 'será',
  'have': 'ter',
  'had': 'tinha',
  'took': 'tomou',
  'sent': 'enviou',
  'called': 'chamou',
  'brought': 'trouxe',
  'put': 'pôs',
  'set': 'pôs',
  'created': 'criou',
  'he created': 'criou',
  'he said': 'disse',
  'he saw': 'viu',
  'he made': 'fez',
  'he called': 'chamou',
  'he gave': 'deu',
  'he came': 'veio',
  'he went': 'foi',
  'he spoke': 'falou',
  'he was': 'foi/era',
  '<obj.>': '[obj.]',
};

const ES_TO_PT_FIX = [
  [/\bel\b/gi, 'o'],
  [/\blos\b/gi, 'os'],
  [/\blas\b/gi, 'as'],
  [/\bla\b/gi, 'a'],
  [/\by\b/gi, 'e'],
  [/\bdel\b/gi, 'do'],
  [/\bal\b/gi, 'ao'],
  [/\bcon\b/gi, 'com'],
  [/\bsin\b/gi, 'sem'],
  [/\ben\b/gi, 'em'],
  [/\bno\b/gi, 'não'],
  [/\bpero\b/gi, 'mas'],
  [/\bsino\b/gi, 'senão'],
  [/\bhacia\b/gi, 'para'],
  [/\bDios\b/g, 'Deus'],
  [/\bSeñor\b/g, 'Senhor'],
  [/\bJesús\b/g, 'Jesus'],
  [/\bEspíritu\b/g, 'Espírito'],
  [/\bPalabra\b/g, 'Palavra'],
  [/\bpalabra\b/g, 'palavra'],
  [/\bhombre\b/g, 'homem'],
  [/\bhombres\b/g, 'homens'],
  [/\bhijo\b/g, 'filho'],
  [/\bhijos\b/g, 'filhos'],
  [/\bpadre\b/g, 'pai'],
  [/\bPadre\b/g, 'Pai'],
  [/\bmadre\b/g, 'mãe'],
  [/\bhermano\b/g, 'irmão'],
  [/\bhermanos\b/g, 'irmãos'],
  [/\bcielo\b/g, 'céu'],
  [/\bcielos\b/g, 'céus'],
  [/\btierra\b/g, 'terra'],
  [/\bluz\b/g, 'luz'],
  [/\bverdad\b/g, 'verdade'],
  [/\bmuerte\b/g, 'morte'],
  [/\bcorazón\b/g, 'coração'],
  [/\bnombre\b/g, 'nome'],
  [/\btodo\b/g, 'todo'],
  [/\btodos\b/g, 'todos'],
  [/\bestaba siendo\b/gi, 'era'],
  [/\byo\b/gi, 'eu'],
  [/\btú\b/gi, 'tu'],
  [/\bél\b/gi, 'ele'],
  [/\bnosotros\b/gi, 'nós'],
  [/\bvosotros\b/gi, 'vós'],
  [/\bellos\b/gi, 'eles'],
  [/\bsu\b/gi, 'seu'],
  [/\bsus\b/gi, 'seus'],
  [/\bmi\b/gi, 'meu'],
  [/\bmis\b/gi, 'meus'],
  [/\bporque\b/gi, 'porque'],
  [/\bpara que\b/gi, 'para-que'],
  [/\bquien\b/gi, 'quem'],
  [/\bque\b/gi, 'que'],
  [/\bLibro\b/g, 'Livro'],
  [/\blibro\b/g, 'livro'],
  [/\bPablo\b/g, 'Paulo'],
  [/\bPedro\b/g, 'Pedro'],
  [/\bJuan\b/g, 'João'],
  [/\borigen\b/gi, 'origem'],
  [/\bdespués\b/gi, 'depois'],
  [/\btambién\b/gi, 'também'],
  [/\bentonces\b/gi, 'então'],
  [/\bsobre\b/gi, 'sobre'],
  [/\bhasta\b/gi, 'até'],
  [/\bentre\b/gi, 'entre'],
  [/\bcontra\b/gi, 'contra'],
  [/\bpueblo\b/gi, 'povo'],
  [/\breino\b/gi, 'reino'],
  [/\btiempo\b/gi, 'tempo'],
  [/\bcamino\b/gi, 'caminho'],
  [/\bsangre\b/gi, 'sangue'],
  [/\bagua\b/gi, 'água'],
  [/\bfuego\b/gi, 'fogo'],
  [/\bmano\b/gi, 'mão'],
  [/\bmanos\b/gi, 'mãos'],
  [/\bojo\b/gi, 'olho'],
  [/\bojos\b/gi, 'olhos'],
  [/\bdía\b/gi, 'dia'],
  [/\bdías\b/gi, 'dias'],
  [/\bnoche\b/gi, 'noite'],
  [/\baño\b/gi, 'ano'],
  [/\baños\b/gi, 'anos'],
  [/\bciudad\b/gi, 'cidade'],
  [/\biglesia\b/gi, 'igreja'],
  [/\bángel\b/gi, 'anjo'],
  [/\bángeles\b/gi, 'anjos'],
  [/\bley\b/gi, 'lei'],
  [/\bgracia\b/gi, 'graça'],
  [/\bjusticia\b/gi, 'justiça'],
  [/\bgloria\b/gi, 'glória'],
  [/\bmalo\b/gi, 'mau'],
  [/\bbueno\b/gi, 'bom'],
  [/\bgrande\b/gi, 'grande'],
  [/\buno\b/gi, 'um'],
  [/\bdos\b/gi, 'dois'],
  [/\btres\b/gi, 'três'],
  [/\bsiete\b/gi, 'sete'],
  [/\bdijo\b/gi, 'disse'],
  [/\bdiciendo\b/gi, 'dizendo'],
  [/\bhabló\b/gi, 'falou'],
  [/\bvino\b/gi, 'veio'],
  [/\bvio\b/gi, 'viu'],
  [/\boyó\b/gi, 'ouviu'],
  [/\bdio\b/gi, 'deu'],
  [/\bhizo\b/gi, 'fez'],
  [/\bfue\b/gi, 'foi'],
  [/\bes\b/gi, 'é'],
  [/\bson\b/gi, 'são'],
  [/ción\b/g, 'ção'],
  [/sión\b/g, 'são'],
  [/dad\b/g, 'dade'],
];

async function downloadFile(url, destPath) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 1000) {
    return fs.readFileSync(destPath, 'utf8');
  }
  console.log(`Downloading ${path.basename(destPath)}...`);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Falha ao transferir ${url}: HTTP ${res.status}`);
  }
  const text = await res.text();
  fs.writeFileSync(destPath, text, 'utf8');
  return text;
}

function stripHebrewCantillation(str) {
  // Remove cantillation marks (U+0591..U+05AF), keep vowel points (niqqud) and letters
  return str.replace(/[\u0591-\u05AF]/g, '').replace(/\u05C3/g, '').trim();
}

function stripHebrewAllMarks(str) {
  return str.replace(/[\u0591-\u05C7]/g, '').trim();
}

function stripGreekPunct(str) {
  return str.replace(/[.,;·!?()[\]«»"']/g, '').trim();
}

function cleanHebrewOrig(raw) {
  // Remove STEPBible slashes '/' and trailing sof pasuq/paseq escapes; keep clean Hebrew maqaf
  return raw
    .replace(/\\׃|\\׀|\\פ|\\ס/g, '')
    .replace(/\\־/g, '־')
    .replace(/\\/g, '')
    .replace(/\//g, '')
    .replace(/\s+/g, '')
    .trim();
}

function cleanHebrewTranslit(raw) {
  return raw
    .replace(/\//g, '-')
    .replace(/\./g, '')
    .replace(/'/g, '')
    .replace(/^-+|-+$/g, '')
    .trim();
}

function extractHebrewStrong(raw) {
  // Prefer the root strong inside braces {H7225G} -> H7225
  const braceMatch = raw.match(/\{([HA]\d+)/);
  const match = braceMatch || raw.match(/([HA]\d+)/);
  if (!match) return 'H0';
  const prefix = match[1][0];
  const digits = String(Number(match[1].slice(1)));
  return `${prefix}${digits}`;
}

function translateEnglishGloss(rawEn) {
  if (!rawEn) return '';
  const cleaned = rawEn
    .replace(/<[^>]+>/g, (m) => (m === '<obj.>' ? '[obj.]' : ''))
    .replace(/\//g, ' ')
    .replace(/\[|\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return '[part.]';

  const low = cleaned.toLowerCase();
  if (EN_TO_PT[low]) return EN_TO_PT[low];

  // Try token-by-token translation for short 2-3 word phrases like "and the heavens"
  const parts = cleaned.split(/\s+/);
  if (parts.length <= 4) {
    let translatedCount = 0;
    const mapped = parts.map((p) => {
      const k = p.toLowerCase().replace(/[.,;:!?]/g, '');
      if (EN_TO_PT[k]) {
        translatedCount++;
        return EN_TO_PT[k];
      }
      return p;
    });
    if (translatedCount > 0 && translatedCount >= Math.ceil(parts.length / 2)) {
      return mapped.join('-');
    }
  }
  return cleaned;
}

function adaptSpanishToPortuguese(rawEs) {
  if (!rawEs) return '';
  let out = rawEs.trim();
  for (const [rx, rep] of ES_TO_PT_FIX) {
    out = out.replace(rx, rep);
  }
  return out;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(CACHE_DIR, { recursive: true });

  // 1. Download all datasets in parallel
  const entries = Object.entries(SOURCES);
  const downloaded = {};
  await Promise.all(
    entries.map(async ([key, info]) => {
      downloaded[key] = await downloadFile(info.url, path.join(CACHE_DIR, info.file));
    })
  );

  // 2. Parse Portuguese Almeida (ACF)
  const ptBooksRaw = JSON.parse(downloaded.ptAcf.replace(/^\uFEFF/, ''));
  if (ptBooksRaw.length !== 66) {
    throw new Error(`Esperados 66 livros em pt_acf.json, recebidos ${ptBooksRaw.length}`);
  }

  // 3. Build Portuguese gloss lookup maps from glossary-belem
  const hebRaw = JSON.parse(downloaded.hebGlossary);
  const hebByExact = new Map();
  const hebByNoCant = new Map();
  const hebByCons = new Map();
  for (const [k, obj] of Object.entries(hebRaw)) {
    const tr = typeof obj === 'string' ? obj : obj?.translation;
    if (!tr) continue;
    const clean = k.trim();
    hebByExact.set(clean, tr);
    const noCant = stripHebrewCantillation(clean);
    if (noCant && !hebByNoCant.has(noCant)) hebByNoCant.set(noCant, tr);
    const cons = stripHebrewAllMarks(clean);
    if (cons && !hebByCons.has(cons)) hebByCons.set(cons, tr);
  }

  const grkRaw = JSON.parse(downloaded.grkGlossary);
  const grkByWord = new Map();
  const grkByStrong = new Map();
  for (const [k, obj] of Object.entries(grkRaw)) {
    const tr = typeof obj === 'string' ? obj : obj?.translation;
    if (!tr) continue;
    grkByWord.set(stripGreekPunct(k).toLowerCase(), tr);
    if (obj?.strongs) {
      const s = String(obj.strongs).toUpperCase().replace(/^G0+/, 'G');
      if (!grkByStrong.has(s)) grkByStrong.set(s, tr);
    }
  }

  console.log(
    `Glossários PT carregados: ${hebByExact.size} formas hebraicas, ${grkByWord.size} formas gregas.`
  );

  // 4. Prepare per-book chapter/verse map
  const stepToCanonIdx = new Map();
  CANON.forEach((c, idx) => stepToCanonIdx.set(c.step, idx));

  // booksData[bookIdx] = Map<chapterNum, Map<verseNum, Array<[orig, translit, lit, strong, morph]>>>
  const booksData = CANON.map(() => new Map());

  // 5. Parse all 4 TAHOT Hebrew/Aramaic OT files
  let hebWordCount = 0;
  let hebPtHits = 0;
  const tahotTexts = [downloaded.tahot1, downloaded.tahot2, downloaded.tahot3, downloaded.tahot4];
  for (const text of tahotTexts) {
    const lines = text.split(/\r?\n/);
    for (const line of lines) {
      if (!line || line[0] === '#' || !line.includes('#')) continue;
      const cols = line.split('\t');
      if (cols.length < 6) continue;
      const refMatch = cols[0].match(/^([1-3]?[A-Za-z]{2,3})\.(\d+)\.(\d+)(?:\([^)]+\))?#/);
      if (!refMatch) continue;
      // Ignore Qere/Ketiv duplicate markers if they repeat (=Q vs =L/=K); keep standard =L and =K
      if (cols[0].includes('=Q') || cols[0].includes('=R')) continue;

      const bookIdx = stepToCanonIdx.get(refMatch[1]);
      if (bookIdx === undefined) continue;
      const chNum = Number(refMatch[2]);
      const rawVNum = Number(refMatch[3]);
      const vNum = rawVNum === 0 ? 1 : rawVNum;

      const orig = cleanHebrewOrig(cols[1]);
      if (!orig) continue;
      const translit = cleanHebrewTranslit(cols[2]);
      const rawEn = cols[3] || '';
      const strong = extractHebrewStrong(cols[4] || '');
      const morph = (cols[5] || '').trim();

      // Lookup Portuguese literal gloss
      let lit =
        hebByExact.get(orig) ||
        hebByNoCant.get(stripHebrewCantillation(orig)) ||
        hebByCons.get(stripHebrewAllMarks(orig));
      if (lit) {
        hebPtHits++;
      } else {
        lit = translateEnglishGloss(rawEn);
      }

      const chMap = booksData[bookIdx];
      let vMap = chMap.get(chNum);
      if (!vMap) {
        vMap = new Map();
        chMap.set(chNum, vMap);
      }
      let words = vMap.get(vNum);
      if (!words) {
        words = [];
        vMap.set(vNum, words);
      }
      words.push([orig, translit, lit, strong, morph]);
      hebWordCount++;
    }
  }

  // 6. Parse both TAGNT Greek NT files
  let grkWordCount = 0;
  let grkPtHits = 0;
  const tagntTexts = [downloaded.tagnt1, downloaded.tagnt2];
  for (const text of tagntTexts) {
    const lines = text.split(/\r?\n/);
    for (const line of lines) {
      if (!line || line[0] === '#' || !line.includes('#')) continue;
      const cols = line.split('\t');
      if (cols.length < 5) continue;
      const refMatch = cols[0].match(/^([1-3]?[A-Za-z]{2,3})\.(\d+)\.(\d+)(?:\([^)]+\))?#/);
      if (!refMatch) continue;
      // Keep canonical Greek text (N=NA28, K=TR, O=Other — keep lines containing N or K)
      const editionTag = cols[0].split('=')[1] || '';
      if (editionTag && !editionTag.includes('N') && !editionTag.includes('K')) continue;

      const bookIdx = stepToCanonIdx.get(refMatch[1]);
      if (bookIdx === undefined) continue;
      const chNum = Number(refMatch[2]);
      const vNum = Number(refMatch[3]);

      // Col 1: "Ἐν (En)"
      const grkCol = (cols[1] || '').trim();
      const parenMatch = grkCol.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
      const orig = parenMatch ? parenMatch[1].trim() : grkCol;
      const translit = parenMatch ? parenMatch[2].trim() : '';
      if (!orig) continue;

      const rawEn = (cols[2] || '').trim();
      // Col 3: "G1722=PREP" or "G3972G=N-NSM-P"
      const smParts = (cols[3] || '').split('=');
      const rawStrong = (smParts[0] || '').trim();
      const strongNumMatch = rawStrong.match(/G0*(\d+)/i);
      const strong = strongNumMatch ? `G${strongNumMatch[1]}` : (rawStrong || 'G0');
      const morph = (smParts[1] || '').trim();
      const rawEs = (cols[8] || '').trim();

      // Lookup Portuguese literal gloss
      const cleanGrkKey = stripGreekPunct(orig).toLowerCase();
      let lit = grkByWord.get(cleanGrkKey) || grkByStrong.get(strong);
      if (lit) {
        grkPtHits++;
      } else if (rawEs) {
        lit = adaptSpanishToPortuguese(rawEs);
        grkPtHits++;
      } else {
        lit = translateEnglishGloss(rawEn);
      }

      const chMap = booksData[bookIdx];
      let vMap = chMap.get(chNum);
      if (!vMap) {
        vMap = new Map();
        chMap.set(chNum, vMap);
      }
      let words = vMap.get(vNum);
      if (!words) {
        words = [];
        vMap.set(vNum, words);
      }
      words.push([orig, translit, lit, strong, morph]);
      grkWordCount++;
    }
  }

  // 7. Write 66 compact per-book JSON files into public/bible/
  let totalChapters = 0;
  let totalVerses = 0;
  let totalBytes = 0;
  const manifest = [];

  for (let i = 0; i < CANON.length; i++) {
    const meta = CANON[i];
    const ptBook = ptBooksRaw[i];
    const chMap = booksData[i];
    const ptChapters = ptBook.chapters || [];

    const chapters = [];
    for (let cIdx = 0; cIdx < ptChapters.length; cIdx++) {
      const chNum = cIdx + 1;
      const ptVerses = ptChapters[cIdx] || [];
      const vMap = chMap.get(chNum) || new Map();

      const verses = [];
      for (let vIdx = 0; vIdx < ptVerses.length; vIdx++) {
        const vNum = vIdx + 1;
        const almeida = ptVerses[vIdx] || '';
        const words = vMap.get(vNum) || [];
        // Compact tuple format: [verseNum, almeidaText, [[orig, translit, lit, strong, morph], ...]]
        verses.push([vNum, almeida, words]);
        totalVerses++;
      }
      chapters.push({ c: chNum, v: verses });
      totalChapters++;
    }

    const payload = {
      id: meta.id,
      name: meta.name,
      originalName: meta.originalName,
      testament: meta.testament,
      language: meta.language,
      direction: meta.direction,
      chapters,
    };

    const jsonStr = JSON.stringify(payload);
    const outFile = path.join(OUT_DIR, `${meta.id}.json`);
    fs.writeFileSync(outFile, jsonStr, 'utf8');
    totalBytes += Buffer.byteLength(jsonStr, 'utf8');

    manifest.push({
      id: meta.id,
      name: meta.name,
      originalName: meta.originalName,
      testament: meta.testament,
      language: meta.language,
      direction: meta.direction,
      totalChapters: chapters.length,
    });
  }

  fs.writeFileSync(
    path.join(OUT_DIR, 'manifest.json'),
    JSON.stringify(manifest),
    'utf8'
  );

  console.log('====================================================');
  console.log(`Bíblia Interlinear Completa gerada em public/bible/`);
  console.log(`Livros: ${manifest.length} | Capítulos: ${totalChapters} | Versículos: ${totalVerses}`);
  console.log(`Palavras Hebraico/Aramaico: ${hebWordCount} (glossário PT: ${hebPtHits})`);
  console.log(`Palavras Grego Koiné: ${grkWordCount} (glossário PT: ${grkPtHits})`);
  console.log(`Tamanho total JSON: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log('====================================================');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
