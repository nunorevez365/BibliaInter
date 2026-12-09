import type { Book, InterlinearWord, Verse } from '../types/bible';

const w = (
  orig: string,
  translit: string,
  lit: string,
  strong: string,
  morph: string
): InterlinearWord => ({ orig, translit, lit, strong, morph });

const v = (num: number, almeida: string, words: InterlinearWord[]): Verse => ({
  num,
  almeida,
  words,
});

/**
 * Antigo Testamento (Parte 2) — 20 livros em Hebraico Massorético e Aramaico Bíblico (RTL):
 * Jó, Provérbios, Eclesiastes, Cânticos, Jeremias, Lamentações, Ezequiel, Daniel (Aramaico),
 * Oseias, Joel, Amós, Obadias, Jonas, Miqueias, Naum, Habacuque, Sofonias, Ageu, Zacarias e Malaquias.
 */
export const OT_BOOKS_PART_2: Book[] = [
  {
    id: 'job',
    name: 'Jó',
    originalName: 'אִיּוֹב',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 19,
        title: 'Eu Sei que o Meu Redentor Vive',
        verses: [
          v(25, 'Porque eu sei que o meu Redentor vive, e que por fim se levantará sobre a terra.', [
            w('וַאֲנִי', 'va-aní', 'E-eu', 'H589', 'Conj-w | Pro-1cs'),
            w('יָדַעְתִּי', 'yadáti', 'sei', 'H3045', 'V-Qal-Perf-1cs'),
            w('גֹּאֲלִי', 'go-alí', 'o-meu-Redentor', 'H1350', 'V-Qal-Prtcpl-msc | 1cs'),
            w('חָי', 'khái', 'vive', 'H2416', 'Adj-ms'),
            w('וְאַחֲרוֹן', 've-akharôn', 'e-por-fim', 'H314', 'Conj-w | Adj-ms'),
            w('עַל־עָפָר', 'al-afár', 'sobre-o-pó', 'H6083', 'Prep | N-ms'),
            w('יָקוּם', 'yakúm', 'se-levantará', 'H6965', 'V-Qal-Impf-3ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'proverbios',
    name: 'Provérbios',
    originalName: 'מִשְׁלֵי',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 1,
        title: 'O Temor do Senhor é o Princípio da Sabedoria',
        verses: [
          v(7, 'O temor do Senhor é o princípio do conhecimento; os loucos desprezam a sabedoria e a instrução.', [
            w('יִרְאַת', 'yir-át', 'O-temor-de', 'H3374', 'N-fsc'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('רֵאשִׁית', 'reshít', '[é]-o-princípio-de', 'H7225', 'N-fsc'),
            w('דָּעַת', 'dáat', 'conhecimento', 'H1847', 'N-fs'),
            w('חָכְמָה', 'khokhmá', 'sabedoria', 'H2451', 'N-fs'),
            w('וּמוּסָר', 'umusár', 'e-disciplina', 'H4148', 'Conj-w | N-ms'),
            w('אֱוִילִים', 'evilím', 'os-insensatos', 'H191', 'Adj-mp'),
            w('בָּזוּ', 'bázu', 'desprezam', 'H936', 'V-Qal-Perf-3cp'),
          ]),
        ],
      },
      {
        chapter: 3,
        title: 'Confia no Senhor de Todo o Teu Coração',
        verses: [
          v(5, 'Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento.', [
            w('בְּטַח', 'betákh', 'Confia', 'H982', 'V-Qal-Imp-ms'),
            w('אֶל־יְהוָה', 'el-Adonái', 'no-SENHOR', 'H3068', 'Prep | N-ms'),
            w('בְּכָל־לִבֶּךָ', 'bekhol-libêkha', 'de-todo-o-teu-coração', 'H3820', 'Prep-b | N-msc | 2ms'),
            w('וְאֶל־בִּינָתְךָ', 've-el-binatekhá', 'e-no-teu-entendimento', 'H998', 'Conj-w | Prep | N-fsc | 2ms'),
            w('אַל־תִּשָּׁעֵן', 'al-tishaén', 'não-te-apoies', 'H8172', 'Adv | V-Nifal-Impf-2ms'),
          ]),
          v(6, 'Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.', [
            w('בְּכָל־דְּרָכֶיךָ', 'bekhol-derakhêkha', 'Em-todos-os-teus-caminhos', 'H1870', 'Prep-b | N-cpc | 2ms'),
            w('דָעֵהוּ', 'da-êhu', 'reconhece-o', 'H3045', 'V-Qal-Imp-ms | 3ms'),
            w('וְהוּא', 'vehú', 'e-ele', 'H1931', 'Conj-w | Pro-3ms'),
            w('יְיַשֵּׁר', 'yeyashér', 'endireitará', 'H3474', 'V-Piel-Impf-3ms'),
            w('אֹרְחֹתֶיךָ', 'orkhotêkha', 'as-tuas-veredas', 'H734', 'N-cpc | 2ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'eclesiastes',
    name: 'Eclesiastes',
    originalName: 'קֹהֶלֶת',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 3,
        title: 'Tudo Tem o Seu Tempo Determinado',
        verses: [
          v(1, 'Tudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu.', [
            w('לַכֹּל', 'lakól', 'Para-tudo', 'H3605', 'Prep-l | Art | N-ms'),
            w('זְמָן', 'zemán', '[há]-tempo-determinado', 'H2165', 'N-ms'),
            w('וְעֵת', 've-ét', 'e-tempo', 'H6256', 'Conj-w | N-cs'),
            w('לְכָל־חֵפֶץ', 'lekhol-khêfets', 'para-todo-propósito', 'H2656', 'Prep-l | N-msc | N-ms'),
            w('תַּחַת', 'tákhat', 'debaixo-de', 'H8478', 'Prep'),
            w('הַשָּׁמָיִם', 'hashamáyim', 'os-céus', 'H8064', 'Art | N-mp'),
          ]),
          v(11, 'Tudo fez formoso em seu tempo; também pôs o mundo no coração do homem.', [
            w('אֶת־הַכֹּל', 'et-hakól', 'Tudo', 'H3605', 'DirObjM | Art | N-ms'),
            w('עָשָׂה', 'asá', 'fez', 'H6213', 'V-Qal-Perf-3ms'),
            w('יָפֶה', 'yafê', 'formoso', 'H3303', 'Adj-ms'),
            w('בְעִתּוֹ', 've-itô', 'no-seu-tempo', 'H6256', 'Prep-b | N-csc | 3ms'),
            w('גַּם', 'gam', 'também', 'H1571', 'Adv'),
            w('אֶת־הָעֹלָם', 'et-ha-olám', 'a-eternidade', 'H5769', 'DirObjM | Art | N-ms'),
            w('נָתַן', 'natán', 'pôs', 'H5414', 'V-Qal-Perf-3ms'),
            w('בְּלִבָּם', 'belibám', 'no-seu-coração', 'H3820', 'Prep-b | N-msc | 3mp'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'canticos',
    name: 'Cânticos',
    originalName: 'שִׁיר הַשִּׁירִים',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 8,
        title: 'O Amor é Forte Como a Morte',
        verses: [
          v(6, 'Põe-me como selo sobre o teu coração, como selo sobre o teu braço, porque o amor é forte como a morte.', [
            w('שִׂימֵנִי', 'simêni', 'Põe-me', 'H7760', 'V-Qal-Imp-ms | 1cs'),
            w('כַחוֹתָם', 'khakhotám', 'como-selo', 'H2368', 'Prep-k | Art | N-ms'),
            w('עַל־לִבֶּךָ', 'al-libêkha', 'sobre-o-teu-coração', 'H3820', 'Prep | N-msc | 2ms'),
            w('כִּי־עַזָּה', 'ki-azá', 'porque-forte', 'H5794', 'Conj | Adj-fs'),
            w('כַמָּוֶת', 'khamávet', 'como-a-morte', 'H4194', 'Prep-k | Art | N-ms'),
            w('אַהֲבָה', 'ahavá', '[é]-o-amor', 'H160', 'N-fs'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'jeremias',
    name: 'Jeremias',
    originalName: 'יִרְמְיָהוּ',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 29,
        title: 'Pensamentos de Paz e Futuro de Esperança',
        verses: [
          v(11, 'Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais.', [
            w('כִּי', 'ki', 'Porque', 'H3588', 'Conj'),
            w('אָנֹכִי', 'anokhí', 'eu', 'H595', 'Pro-1cs'),
            w('יָדַעְתִּי', 'yadáti', 'sei', 'H3045', 'V-Qal-Perf-1cs'),
            w('אֶת־הַמַּחֲשָׁבֹת', 'et-hamakhashavót', 'os-pensamentos', 'H4284', 'DirObjM | Art | N-fp'),
            w('מַחְשְׁבוֹת', 'makhshevót', 'pensamentos-de', 'H4284', 'N-fpc'),
            w('שָׁלוֹם', 'shalôm', 'paz', 'H7965', 'N-ms'),
            w('וְלֹא', 'veló', 'e-não', 'H3808', 'Conj-w | Adv'),
            w('לְרָעָה', 'leraá', 'de-mal', 'H7451', 'Prep-l | N-fs'),
            w('לָתֵת', 'latét', 'para-dar', 'H5414', 'Prep-l | V-Qal-Inf'),
            w('לָכֶם', 'lakhém', 'a-vós', 'H3807', 'Prep-l | 2mp'),
            w('אַחֲרִית', 'akharít', 'futuro', 'H319', 'N-fs'),
            w('וְתִקְוָה', 'vetikvá', 'e-esperança', 'H8615', 'Conj-w | N-fs'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'lamentacoes',
    name: 'Lamentações',
    originalName: 'אֵיכָה',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 3,
        title: 'As Misericórdias do Senhor se Renovam Cada Manhã',
        verses: [
          v(22, 'As misericórdias do Senhor são a causa de não sermos consumidos, porque as suas misericórdias não têm fim;', [
            w('חַסְדֵי', 'khasdê', 'As-misericórdias-de', 'H2617', 'N-mpc'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('כִּי', 'ki', 'que', 'H3588', 'Conj'),
            w('לֹא־תָמְנוּ', 'lo-támnu', 'não-fomos-consumidos', 'H8552', 'Adv | V-Qal-Perf-1cp'),
            w('כִּי', 'ki', 'porque', 'H3588', 'Conj'),
            w('לֹא־כָלוּ', 'lo-khálu', 'não-se-esgotaram', 'H3615', 'Adv | V-Qal-Perf-3cp'),
            w('רַחֲמָיו', 'rakhamáv', 'as-suas-compaixões', 'H7356', 'N-mpc | 3ms'),
          ]),
          v(23, 'Novas são cada manhã; grande é a tua fidelidade.', [
            w('חֲדָשִׁים', 'khadashím', 'Novas-[são]', 'H2319', 'Adj-mp'),
            w('לַבְּקָרִים', 'labekarím', 'pelas-manhãs', 'H1242', 'Prep-l | Art | N-mp'),
            w('רַבָּה', 'rabá', 'grande-[é]', 'H7227', 'Adj-fs'),
            w('אֱמוּנָתֶךָ', 'emunatêkha', 'a-tua-fidelidade', 'H530', 'N-fsc | 2ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'ezequiel',
    name: 'Ezequiel',
    originalName: 'יְחֶזְקֵאל',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 36,
        title: 'Um Coração Novo e um Espírito Novo',
        verses: [
          v(26, 'E dar-vos-ei um coração novo, e porei dentro de vós um espírito novo; e tirarei da vossa carne o coração de pedra, e vos darei um coração de carne.', [
            w('וְנָתַתִּי', 'venatati', 'E-darei', 'H5414', 'Conj-w | V-Qal-ConjPerf-1cs'),
            w('לָכֶם', 'lakhém', 'a-vós', 'H3807', 'Prep-l | 2mp'),
            w('לֵב', 'lev', 'coração', 'H3820', 'N-ms'),
            w('חָדָשׁ', 'khadásh', 'novo', 'H2319', 'Adj-ms'),
            w('וְרוּחַ', 'verúakh', 'e-espírito', 'H7307', 'Conj-w | N-cs'),
            w('חֲדָשָׁה', 'khadashá', 'novo', 'H2319', 'Adj-fs'),
            w('אֶתֵּן', 'etén', 'porei', 'H5414', 'V-Qal-Impf-1cs'),
            w('בְּקִרְבְּכֶם', 'bekirbekhém', 'dentro-de-vós', 'H7130', 'Prep-b | N-msc | 2mp'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'daniel',
    name: 'Daniel',
    originalName: 'דָּנִיֵּאל',
    testament: 'AT',
    language: 'aramaico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 7,
        title: 'A Visão do Filho do Homem (Aramaico Bíblico)',
        verses: [
          v(13, 'Eu estava olhando nas minhas visões da noite, e eis que vinha nas nuvens do céu um como o filho do homem.', [
            w('חָזֵה', 'khazê', 'Contemplando', 'H2370', 'V-Qal-Prtcpl-ms'),
            w('הֲוֵית', 'havêt', 'estava-eu', 'H1934', 'V-Qal-Perf-1cs'),
            w('בְּחֶזְוֵי', 'bekhezvê', 'nas-visões-de', 'H2376', 'Prep-b | N-mpc'),
            w('לֵילְיָא', 'leilyá', 'a-noite', 'H3916', 'N-ms'),
            w('וַאֲרוּ', 'va-arú', 'e-eis', 'H718', 'Conj-w | Interj'),
            w('עִם־עֲנָנֵי', 'im-ananê', 'com-as-nuvens-de', 'H6050', 'Prep | N-mpc'),
            w('שְׁמַיָּא', 'shemayá', 'os-céus', 'H8065', 'N-mp'),
            w('כְּבַר', 'kevar', 'como-filho-de', 'H1247', 'Prep-k | N-msc'),
            w('אֱנָשׁ', 'enásh', 'homem', 'H606', 'N-ms'),
            w('אָתֵה', 'atê', 'vinha', 'H858', 'V-Qal-Prtcpl-ms'),
          ]),
          v(14, 'E foi-lhe dado o domínio, e a honra, e o reino, para que todos os povos, nações e línguas o servissem; o seu domínio é um domínio eterno.', [
            w('וְלֵהּ', 'veléh', 'E-a-ele', 'H3807', 'Conj-w | Prep-l | 3ms'),
            w('יְהִיב', 'yehív', 'foi-dado', 'H3052', 'V-Qal-Perf-3ms'),
            w('שָׁלְטָן', 'sholtán', 'domínio', 'H7985', 'N-ms'),
            w('וִיקָר', 'vikár', 'e-glória', 'H3367', 'Conj-w | N-ms'),
            w('וּמַלְכוּ', 'umalkhú', 'e-reino', 'H4437', 'Conj-w | N-fs'),
            w('שָׁלְטָנֵהּ', 'sholtanéh', 'o-seu-domínio', 'H7985', 'N-msc | 3ms'),
            w('שָׁלְטָן', 'sholtán', '[é]-domínio', 'H7985', 'N-ms'),
            w('עָלַם', 'alám', 'eterno', 'H5957', 'N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'oseias',
    name: 'Oseias',
    originalName: 'הוֹשֵׁעַ',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 6,
        title: 'Misericórdia Quero e Não Sacrifício',
        verses: [
          v(6, 'Porque eu quero a misericórdia, e não o sacrifício; e o conhecimento de Deus, mais do que os holocaustos.', [
            w('כִּי', 'ki', 'Porque', 'H3588', 'Conj'),
            w('חֶסֶד', 'khêsed', 'misericórdia', 'H2617', 'N-ms'),
            w('חָפַצְתִּי', 'khafátsti', 'desejo', 'H2654', 'V-Qal-Perf-1cs'),
            w('וְלֹא־זָבַח', 'velo-závakh', 'e-não-sacrifício', 'H2077', 'Conj-w | Adv | N-ms'),
            w('וְדַעַת', 'vedáat', 'e-conhecimento-de', 'H1847', 'Conj-w | N-fsc'),
            w('אֱלֹהִים', 'Elohím', 'Deus', 'H430', 'N-mp'),
            w('מֵעֹלוֹת', 'me-olót', 'mais-que-holocaustos', 'H5930', 'Prep-m | N-fp'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'joel',
    name: 'Joel',
    originalName: 'יוֹאֵל',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 2,
        title: 'Derramamento do Espírito sobre Toda a Carne',
        verses: [
          v(28, 'E há de ser que, depois, derramarei o meu Espírito sobre toda a carne, e vossos filhos e vossas filhas profetizarão.', [
            w('אֶשְׁפּוֹךְ', 'eshpôkh', 'Derramarei', 'H8210', 'V-Qal-Impf-1cs'),
            w('אֶת־רוּחִי', 'et-rukhí', 'o-meu-Espírito', 'H7307', 'DirObjM | N-csc | 1cs'),
            w('עַל־כָּל־בָּשָׂר', 'al-kol-basár', 'sobre-toda-carne', 'H1320', 'Prep | N-msc | N-ms'),
            w('וְנִבְּאוּ', 'venibeú', 'e-profetizarão', 'H5012', 'Conj-w | V-Nifal-ConjPerf-3cp'),
            w('בְּנֵיכֶם', 'beneikhém', 'os-vossos-filhos', 'H1121', 'N-mpc | 2mp'),
            w('וּבְנוֹתֵיכֶם', 'uvenoteikhém', 'e-as-vossas-filhas', 'H1323', 'Conj-w | N-fpc | 2mp'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'amos',
    name: 'Amós',
    originalName: 'עָמוֹס',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 5,
        title: 'Corra o Juízo Como as Águas',
        verses: [
          v(24, 'Corra, porém, o juízo como as águas, e a justiça como o ribeiro impetuoso.', [
            w('וְיִגַּל', 'veyigál', 'E-corra', 'H1556', 'Conj-w | V-Nifal-Impf-3ms'),
            w('כַּמַּיִם', 'kamáyim', 'como-as-águas', 'H4325', 'Prep-k | Art | N-mp'),
            w('מִשְׁפָּט', 'mishpát', 'o-juízo', 'H4941', 'N-ms'),
            w('וּצְדָקָה', 'utsedaká', 'e-a-justiça', 'H6666', 'Conj-w | N-fs'),
            w('כְּנַחַל', 'kenákhal', 'como-ribeiro', 'H5158', 'Prep-k | N-ms'),
            w('אֵיתָן', 'eitán', 'perene', 'H386', 'Adj-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'obadias',
    name: 'Obadias',
    originalName: 'עֹבַדְיָה',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 1,
        title: 'O Reino Será do Senhor',
        verses: [
          v(1, 'Visão de Obadias: Assim diz o Senhor Deus a respeito de Edom.', [
            w('חֲזוֹן', 'khazôn', 'Visão-de', 'H2377', 'N-msc'),
            w('עֹבַדְיָה', 'Ovadyá', 'Obadias', 'H5662', 'N-ms'),
            w('כֹּה־אָמַר', 'ko-amár', 'Assim-disse', 'H559', 'Adv | V-Qal-Perf-3ms'),
            w('אֲדֹנָי', 'Adonái', 'o-Senhor', 'H136', 'N-mp'),
            w('יְהוִה', 'YHVH', 'DEUS', 'H3069', 'N-ms'),
            w('לֶאֱדוֹם', 'le-Edôm', 'acerca-de-Edom', 'H123', 'Prep-l | N-ms'),
          ]),
          v(21, 'E subirão salvadores ao monte Sião, para julgarem o monte de Esaú; e o reino será do Senhor.', [
            w('וְעָלוּ', 've-alú', 'E-subirão', 'H5927', 'Conj-w | V-Qal-ConjPerf-3cp'),
            w('מוֹשִׁעִים', 'moshi-ím', 'salvadores', 'H3467', 'V-Hifil-Prtcpl-mp'),
            w('בְּהַר', 'behár', 'ao-monte', 'H2022', 'Prep-b | N-msc'),
            w('צִיּוֹן', 'Tsiyôn', 'Sião', 'H6726', 'N-fs'),
            w('וְהָיְתָה', 'vehayetá', 'e-será', 'H1961', 'Conj-w | V-Qal-ConjPerf-3fs'),
            w('לַיהוָה', 'la-Adonái', 'do-SENHOR', 'H3068', 'Prep-l | N-ms'),
            w('הַמְּלוּכָה', 'hamelukhá', 'o-reino', 'H4410', 'Art | N-fs'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'jonas',
    name: 'Jonas',
    originalName: 'יוֹנָה',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 2,
        title: 'A Salvação Vem do Senhor',
        verses: [
          v(9, 'Mas eu te oferecerei sacrifício com a voz do agradecimento; o que votei pagarei. Do Senhor vem a salvação.', [
            w('וַאֲנִי', 'va-aní', 'Mas-eu', 'H589', 'Conj-w | Pro-1cs'),
            w('בְּקוֹל', 'bekôl', 'com-voz-de', 'H6963', 'Prep-b | N-msc'),
            w('תּוֹדָה', 'todá', 'ação-de-graças', 'H8426', 'N-fs'),
            w('אֶזְבְּחָה־לָּךְ', 'ezbekhá-lakh', 'sacrificarei-a-ti', 'H2076', 'V-Qal-Impf-1cs | Prep-l | 2ms'),
            w('יְשׁוּעָתָה', 'yeshuáta', 'A-salvação', 'H3444', 'N-fs'),
            w('לַיהוָה', 'la-Adonái', '[pertence]-ao-SENHOR', 'H3068', 'Prep-l | N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'miqueias',
    name: 'Miqueias',
    originalName: 'מִיכָה',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 6,
        title: 'O que o Senhor Pede de Ti',
        verses: [
          v(8, 'Ele te declarou, ó homem, o que é bom; e que é o que o Senhor pede de ti, senão que pratiques a justiça, e ames a benignidade, e andes humildemente com o teu Deus?', [
            w('הִגִּיד', 'higíd', 'Declarou', 'H5046', 'V-Hifil-Perf-3ms'),
            w('לְךָ', 'lekhá', 'a-ti', 'H3807', 'Prep-l | 2ms'),
            w('אָדָם', 'adám', 'ó-homem', 'H120', 'N-ms'),
            w('מַה־טּוֹב', 'ma-tov', 'o-que-[é]-bom', 'H2896', 'Pro-i | Adj-ms'),
            w('עֲשׂוֹת', 'asót', 'praticar', 'H6213', 'V-Qal-Inf'),
            w('מִשְׁפָּט', 'mishpát', 'justiça', 'H4941', 'N-ms'),
            w('וְאַהֲבַת', 've-ahavát', 'e-amar', 'H160', 'Conj-w | N-fsc'),
            w('חֶסֶד', 'khêsed', 'misericórdia', 'H2617', 'N-ms'),
            w('וְהַצְנֵעַ', 'vehatsnêa', 'e-andar-humildemente', 'H6800', 'Conj-w | V-Hifil-Inf'),
            w('לֶכֶת', 'lékhet', 'caminhando', 'H1980', 'V-Qal-Inf'),
            w('עִם־אֱלֹהֶיךָ', 'im-Elohêkha', 'com-o-teu-Deus', 'H430', 'Prep | N-mpc | 2ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'naum',
    name: 'Naum',
    originalName: 'נַחוּם',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 1,
        title: 'O Senhor é Bom e Fortaleza no Dia da Angústia',
        verses: [
          v(7, 'O Senhor é bom, ele serve de fortaleza no dia da angústia, e conhece os que confiam nele.', [
            w('טוֹב', 'tov', 'Bom-[é]', 'H2896', 'Adj-ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('לְמָעוֹז', 'lemaôz', 'por-fortaleza', 'H4581', 'Prep-l | N-ms'),
            w('בְּיוֹם', 'beyôm', 'no-dia-de', 'H3117', 'Prep-b | N-msc'),
            w('צָרָה', 'tsará', 'angústia', 'H6869', 'N-fs'),
            w('וְיֹדֵעַ', 'veyodêa', 'e-conhece', 'H3045', 'Conj-w | V-Qal-Prtcpl-ms'),
            w('חֹסֵי', 'khosê', 'os-que-se-refugiam', 'H2620', 'V-Qal-Prtcpl-mpc'),
            w('בוֹ', 'vo', 'nele', 'H0', 'Prep-b | 3ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'habacuque',
    name: 'Habacuque',
    originalName: 'חֲבַקּוּק',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 2,
        title: 'O Justo Viverá pela Sua Fé',
        verses: [
          v(4, 'Eis que a sua alma está orgulhosa, não é reta nele; mas o justo pela sua fé viverá.', [
            w('וְצַדִּיק', 'vetsadík', 'Mas-o-justo', 'H6662', 'Conj-w | Adj-ms'),
            w('בֶּאֱמוּנָתוֹ', 'be-emunatô', 'pela-sua-fé', 'H530', 'Prep-b | N-fsc | 3ms'),
            w('יִחְיֶה', 'yikhyê', 'viverá', 'H2421', 'V-Qal-Impf-3ms'),
          ]),
          v(14, 'Porque a terra se encherá do conhecimento da glória do Senhor, como as águas cobrem o mar.', [
            w('כִּי', 'ki', 'Porque', 'H3588', 'Conj'),
            w('תִּמָּלֵא', 'timalé', 'se-encherá', 'H4390', 'V-Nifal-Impf-3fs'),
            w('הָאָרֶץ', 'ha-árets', 'a-terra', 'H776', 'Art | N-fs'),
            w('לָדַעַת', 'ladáat', 'do-conhecimento-de', 'H3045', 'Prep-l | V-Qal-Inf'),
            w('אֶת־כְּבוֹד', 'et-kevôd', 'a-glória-de', 'H3519', 'DirObjM | N-msc'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('כַּמַּיִם', 'kamáyim', 'como-as-águas', 'H4325', 'Prep-k | Art | N-mp'),
            w('יְכַסּוּ', 'yekhasú', 'cobrem', 'H3680', 'V-Piel-Impf-3mp'),
            w('עַל־יָם', 'al-yam', 'o-mar', 'H3220', 'Prep | N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'sofonias',
    name: 'Sofonias',
    originalName: 'צְפַנְיָה',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 3,
        title: 'O Senhor Está no Meio de Ti, Poderoso para Salvar',
        verses: [
          v(17, 'O Senhor teu Deus, o poderoso, está no meio de ti, ele salvará; ele se deleitará em ti com alegria.', [
            w('יְהוָה', 'Adonái', 'O-SENHOR', 'H3068', 'N-ms'),
            w('אֱלֹהַיִךְ', 'Eloháyikh', 'teu-Deus', 'H430', 'N-mpc | 2fs'),
            w('בְּקִרְבֵּךְ', 'bekirbékh', 'no-meio-de-ti', 'H7130', 'Prep-b | N-msc | 2fs'),
            w('גִּבּוֹר', 'gibôr', 'poderoso', 'H1368', 'Adj-ms'),
            w('יוֹשִׁיעַ', 'yoshía', 'salvará', 'H3467', 'V-Hifil-Impf-3ms'),
            w('יָשִׂישׂ', 'yasís', 'alegrar-se-á', 'H7797', 'V-Qal-Impf-3ms'),
            w('עָלַיִךְ', 'aláyikh', 'sobre-ti', 'H5921', 'Prep | 2fs'),
            w('בְּשִׂמְחָה', 'besimkhá', 'com-alegria', 'H8057', 'Prep-b | N-fs'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'ageu',
    name: 'Ageu',
    originalName: 'חַגַּי',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 2,
        title: 'A Glória desta Última Casa',
        verses: [
          v(9, 'A glória desta última casa será maior do que a da primeira, diz o Senhor dos Exércitos; e neste lugar darei a paz.', [
            w('גָּדוֹל', 'gadôl', 'Maior', 'H1419', 'Adj-ms'),
            w('יִהְיֶה', 'yihyê', 'será', 'H1961', 'V-Qal-Impf-3ms'),
            w('כְּבוֹד', 'kevôd', 'a-glória-de', 'H3519', 'N-msc'),
            w('הַבַּיִת', 'habáyit', 'a-casa', 'H1004', 'Art | N-ms'),
            w('הַזֶּה', 'hazê', 'esta', 'H2088', 'Art | Pro-ms'),
            w('הָאַחֲרוֹן', 'ha-akharôn', 'última', 'H314', 'Art | Adj-ms'),
            w('וּבַמָּקוֹם', 'uvamakôm', 'e-no-lugar', 'H4725', 'Conj-w | Prep-b | Art | N-ms'),
            w('אֶתֵּן', 'etén', 'darei', 'H5414', 'V-Qal-Impf-1cs'),
            w('שָׁלוֹם', 'shalôm', 'paz', 'H7965', 'N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'zacarias',
    name: 'Zacarias',
    originalName: 'זְכַרְיָה',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 4,
        title: 'Não por Força, Mas pelo Meu Espírito',
        verses: [
          v(6, 'Não por força nem por violência, mas sim pelo meu Espírito, diz o Senhor dos Exércitos.', [
            w('לֹא', 'lo', 'Não', 'H3808', 'Adv'),
            w('בְחַיִל', 'vekháyil', 'por-força', 'H2428', 'Prep-b | N-ms'),
            w('וְלֹא', 'veló', 'e-não', 'H3808', 'Conj-w | Adv'),
            w('בְכֹחַ', 'vekhôakh', 'por-poder', 'H3581', 'Prep-b | N-ms'),
            w('כִּי', 'ki', 'senão', 'H3588', 'Conj'),
            w('אִם־בְּרוּחִי', 'im-berukhí', 'pelo-meu-Espírito', 'H7307', 'Conj | Prep-b | N-csc | 1cs'),
            w('אָמַר', 'amár', 'diz', 'H559', 'V-Qal-Perf-3ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('צְבָאוֹת', 'tsevaôt', 'dos-Exércitos', 'H6635', 'N-cp'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'malaquias',
    name: 'Malaquias',
    originalName: 'מַלְאָכִי',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 3,
        title: 'O Senhor Não Muda',
        verses: [
          v(6, 'Porque eu, o Senhor, não mudo; por isso vós, ó filhos de Jacob, não sois consumidos.', [
            w('כִּי', 'ki', 'Porque', 'H3588', 'Conj'),
            w('אֲנִי', 'aní', 'eu', 'H589', 'Pro-1cs'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('לֹא', 'lo', 'não', 'H3808', 'Adv'),
            w('שָׁנִיתִי', 'shaníti', 'mudo', 'H8138', 'V-Qal-Perf-1cs'),
            w('וְאַתֶּם', 've-atém', 'e-vós', 'H859', 'Conj-w | Pro-2mp'),
            w('בְּנֵי־יַעֲקֹב', 'benê-Yaakóv', 'filhos-de-Jacob', 'H3290', 'N-mpc | N-ms'),
            w('לֹא', 'lo', 'não', 'H3808', 'Adv'),
            w('כְלִיתֶם', 'khelitém', 'fostes-consumidos', 'H3615', 'V-Qal-Perf-2mp'),
          ]),
        ],
      },
    ],
  },
];
