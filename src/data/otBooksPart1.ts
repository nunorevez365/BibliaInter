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
 * Antigo Testamento (Parte 1) — 15 livros em Hebraico Massorético (RTL):
 * Levítico, Números, Deuteronómio, Josué, Juízes, Rute, 1–2 Samuel,
 * 1–2 Reis, 1–2 Crónicas, Esdras, Neemias e Ester.
 */
export const OT_BOOKS_PART_1: Book[] = [
  {
    id: 'levitico',
    name: 'Levítico',
    originalName: 'וַיִּקְרָא',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 19,
        title: 'Chamado à Santidade e Amor ao Próximo',
        verses: [
          v(1, 'Falou mais o Senhor a Moisés, dizendo:', [
            w('וַיְדַבֵּר', 'vayedabér', 'E-falou', 'H1696', 'Conj-w | V-Piel-ConsecImpf-3ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('אֶל־מֹשֶׁה', 'el-Moshê', 'a-Moisés', 'H4872', 'Prep | N-ms'),
            w('לֵּאמֹר', 'lemôr', 'dizendo', 'H559', 'Prep-l | V-Qal-Inf'),
          ]),
          v(2, 'Fala a toda a congregação dos filhos de Israel, e dize-lhes: Santos sereis, porque eu, o Senhor vosso Deus, sou santo.', [
            w('דַּבֵּר', 'dabér', 'Fala', 'H1696', 'V-Piel-Imp-ms'),
            w('אֶל־כָּל־עֲדַת', 'el-kol-adát', 'a-toda-a-congregação-de', 'H5712', 'Prep | N-msc | N-fsc'),
            w('בְּנֵי־יִשְׂרָאֵל', 'benê-Yisraél', 'filhos-de-Israel', 'H3478', 'N-mpc | N-ms'),
            w('קְדֹשִׁים', 'kedoshím', 'Santos', 'H6918', 'Adj-mp'),
            w('תִּהְיוּ', 'tihyú', 'sereis', 'H1961', 'V-Qal-Impf-2mp'),
            w('כִּי', 'ki', 'porque', 'H3588', 'Conj'),
            w('קָדוֹשׁ', 'kadôsh', 'santo', 'H6918', 'Adj-ms'),
            w('אֲנִי', 'aní', 'eu', 'H589', 'Pro-1cs'),
            w('יְהוָה', 'Adonái', 'SENHOR', 'H3068', 'N-ms'),
            w('אֱלֹהֵיכֶם', 'Eloheikhém', 'vosso-Deus', 'H430', 'N-mpc | 2mp'),
          ]),
          v(18, 'Não te vingarás nem guardarás ira contra os filhos do teu povo; mas amarás o teu próximo como a ti mesmo. Eu sou o Senhor.', [
            w('לֹא־תִקֹּם', 'lo-tikóm', 'Não-te-vingarás', 'H5358', 'Adv | V-Qal-Impf-2ms'),
            w('וְלֹא־תִטֹּר', 'velo-titôr', 'e-não-guardarás-rancor', 'H5201', 'Conj-w | Adv | V-Qal-Impf-2ms'),
            w('וְאָהַבְתָּ', 've-ahávta', 'e-amarás', 'H157', 'Conj-w | V-Qal-ConjPerf-2ms'),
            w('לְרֵעֲךָ', 'lereakhá', 'ao-teu-próximo', 'H7453', 'Prep-l | N-msc | 2ms'),
            w('כָּמוֹךָ', 'kamôkha', 'como-a-ti-mesmo', 'H3644', 'Prep-k | 2ms'),
            w('אֲנִי', 'aní', 'Eu-[sou]', 'H589', 'Pro-1cs'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'numeros',
    name: 'Números',
    originalName: 'בְּמִדְבַּר',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 6,
        title: 'A Bênção Sacerdotal de Arão',
        verses: [
          v(24, 'O Senhor te abençoe e te guarde;', [
            w('יְבָרֶכְךָ', 'yevarekhêkha', 'Abençoe-te', 'H1288', 'V-Piel-Impf-3ms | 2ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('וְיִשְׁמְרֶךָ', 'veyishmerêkha', 'e-te-guarde', 'H8104', 'Conj-w | V-Qal-Impf-3ms | 2ms'),
          ]),
          v(25, 'O Senhor faça resplandecer o seu rosto sobre ti, e tenha misericórdia de ti;', [
            w('יָאֵר', 'yaér', 'Faça-resplandecer', 'H215', 'V-Hifil-Juss-3ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('פָּנָיו', 'panáv', 'o-seu-rosto', 'H6440', 'N-cpc | 3ms'),
            w('אֵלֶיךָ', 'elêkha', 'sobre-ti', 'H413', 'Prep | 2ms'),
            w('וִיחֻנֶּךָּ', 'viychunêka', 'e-tenha-graça-de-ti', 'H2603', 'Conj-w | V-Qal-Impf-3ms | 2ms'),
          ]),
          v(26, 'O Senhor sobre ti levante o seu rosto e te dê a paz.', [
            w('יִשָּׂא', 'yisá', 'Levante', 'H5375', 'V-Qal-Impf-3ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('פָּנָיו', 'panáv', 'o-seu-rosto', 'H6440', 'N-cpc | 3ms'),
            w('אֵלֶיךָ', 'elêkha', 'sobre-ti', 'H413', 'Prep | 2ms'),
            w('וְיָשֵׂם', 'veyasém', 'e-ponha', 'H7760', 'Conj-w | V-Qal-Impf-3ms'),
            w('לְךָ', 'lekhá', 'para-ti', 'H3807', 'Prep-l | 2ms'),
            w('שָׁלוֹם', 'shalôm', 'paz', 'H7965', 'N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'deuteronomio',
    name: 'Deuteronómio',
    originalName: 'דְּבָרִים',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 6,
        title: 'O Shemá — O Grande Mandamento',
        verses: [
          v(4, 'Ouve, Israel, o Senhor nosso Deus é o único Senhor.', [
            w('שְׁמַע', 'Shemá', 'Ouve', 'H8085', 'V-Qal-Imp-ms'),
            w('יִשְׂרָאֵל', 'Yisraél', 'ó-Israel', 'H3478', 'N-ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('אֱלֹהֵינוּ', 'Elohênu', 'nosso-Deus', 'H430', 'N-mpc | 1cp'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('אֶחָד', 'ekhád', '[é]-um', 'H259', 'Num-ms'),
          ]),
          v(5, 'Amarás, pois, o Senhor teu Deus de todo o teu coração, e de toda a tua alma, e de todas as tuas forças.', [
            w('וְאָהַבְתָּ', 've-ahávta', 'E-amarás', 'H157', 'Conj-w | V-Qal-ConjPerf-2ms'),
            w('אֵת', 'et', '[obj.]', 'H853', 'DirObjM'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('אֱלֹהֶיךָ', 'Elohêkha', 'teu-Deus', 'H430', 'N-mpc | 2ms'),
            w('בְּכָל־לְבָבְךָ', 'bekhol-levavekhá', 'com-todo-o-teu-coração', 'H3824', 'Prep-b | N-msc | N-msc | 2ms'),
            w('וּבְכָל־נַפְשְׁךָ', 'uvekhol-nafshekhá', 'e-com-toda-a-tua-alma', 'H5315', 'Conj-w | Prep-b | N-fsc | 2ms'),
            w('וּבְכָל־מְאֹדֶךָ', 'uvekhol-meodêkha', 'e-com-toda-a-tua-força', 'H3966', 'Conj-w | Prep-b | N-msc | 2ms'),
          ]),
          v(6, 'E estas palavras, que hoje te ordeno, estarão no teu coração;', [
            w('וְהָיוּ', 'vehayú', 'E-estarão', 'H1961', 'Conj-w | V-Qal-ConjPerf-3cp'),
            w('הַדְּבָרִים', 'hadevarím', 'as-palavras', 'H1697', 'Art | N-mp'),
            w('הָאֵלֶּה', 'ha-éle', 'estas', 'H428', 'Art | Pro-cp'),
            w('אֲשֶׁר', 'ashér', 'que', 'H834', 'Pro-r'),
            w('אָנֹכִי', 'anokhí', 'eu', 'H595', 'Pro-1cs'),
            w('מְצַוְּךָ', 'metsavekhá', 'te-ordeno', 'H6680', 'V-Piel-Prtcpl-ms | 2ms'),
            w('הַיּוֹם', 'hayôm', 'hoje', 'H3117', 'Art | N-ms'),
            w('עַל־לְבָבֶךָ', 'al-levavêkha', 'sobre-o-teu-coração', 'H3824', 'Prep | N-msc | 2ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'josue',
    name: 'Josué',
    originalName: 'יְהוֹשֻׁעַ',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 1,
        title: 'Esforça-te e Tem Bom Ânimo',
        verses: [
          v(8, 'Não se aparte da tua boca o livro desta lei; antes medita nele dia e noite, para que tenhas cuidado de fazer conforme tudo quanto nele está escrito.', [
            w('לֹא־יָמוּשׁ', 'lo-yamúsh', 'Não-se-apartará', 'H4185', 'Adv | V-Qal-Impf-3ms'),
            w('סֵפֶר', 'sêfer', 'o-livro-de', 'H5612', 'N-msc'),
            w('הַתּוֹרָה', 'hatorá', 'a-lei', 'H8451', 'Art | N-fs'),
            w('הַזֶּה', 'hazê', 'esta', 'H2088', 'Art | Pro-ms'),
            w('מִפִּיךָ', 'mipíkha', 'da-tua-boca', 'H6310', 'Prep-m | N-msc | 2ms'),
            w('וְהָגִיתָ', 'vehagíta', 'mas-meditarás', 'H1897', 'Conj-w | V-Qal-ConjPerf-2ms'),
            w('בּוֹ', 'bo', 'nele', 'H0', 'Prep-b | 3ms'),
            w('יוֹמָם', 'yomám', 'de-dia', 'H3119', 'Adv'),
            w('וָלַיְלָה', 'valáyla', 'e-de-noite', 'H3915', 'Conj-w | N-ms'),
          ]),
          v(9, 'Não to mandei eu? Esforça-te, e tem bom ânimo; não temas, nem te espantes; porque o Senhor teu Deus é contigo, por onde quer que andares.', [
            w('חֲזַק', 'khazák', 'Sê-forte', 'H2388', 'V-Qal-Imp-ms'),
            w('וֶאֱמָץ', 've-emáts', 'e-corajoso', 'H553', 'Conj-w | V-Qal-Imp-ms'),
            w('אַל־תַּעֲרֹץ', 'al-taaróts', 'não-temas', 'H6206', 'Adv | V-Qal-Impf-2ms'),
            w('וְאַל־תֵּחָת', 've-al-tekhát', 'e-não-te-espantes', 'H2865', 'Conj-w | Adv | V-Nifal-Impf-2ms'),
            w('כִּי', 'ki', 'porque', 'H3588', 'Conj'),
            w('עִמְּךָ', 'imekhá', 'contigo-[está]', 'H5973', 'Prep | 2ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('אֱלֹהֶיךָ', 'Elohêkha', 'teu-Deus', 'H430', 'N-mpc | 2ms'),
            w('בְּכֹל', 'bekhól', 'em-tudo', 'H3605', 'Prep-b | N-ms'),
            w('אֲשֶׁר', 'ashér', 'onde', 'H834', 'Pro-r'),
            w('תֵּלֵךְ', 'telékh', 'andares', 'H1980', 'V-Qal-Impf-2ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'juizes',
    name: 'Juízes',
    originalName: 'שׁוֹפְטִים',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 6,
        title: 'O Chamado de Gideão',
        verses: [
          v(12, 'Então o anjo do Senhor lhe apareceu, e lhe disse: O Senhor é contigo, homem valoroso.', [
            w('וַיֵּרָא', 'vayerá', 'E-apareceu', 'H7200', 'Conj-w | V-Nifal-ConsecImpf-3ms'),
            w('אֵלָיו', 'eláv', 'a-ele', 'H413', 'Prep | 3ms'),
            w('מַלְאַךְ', 'malákh', 'o-anjo-de', 'H4397', 'N-msc'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('וַיֹּאמֶר', 'vayômer', 'e-disse', 'H559', 'Conj-w | V-Qal-ConsecImpf-3ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('עִמְּךָ', 'imekhá', '[é]-contigo', 'H5973', 'Prep | 2ms'),
            w('גִּבּוֹר', 'gibôr', 'homem-valente-de', 'H1368', 'Adj-msc'),
            w('הֶחָיִל', 'hekháyil', 'valor', 'H2428', 'Art | N-ms'),
          ]),
          v(14, 'Então o Senhor olhou para ele, e disse: Vai nesta tua força, e livrarás a Israel das mãos dos midianitas; porventura não te enviei eu?', [
            w('לֵךְ', 'lekh', 'Vai', 'H1980', 'V-Qal-Imp-ms'),
            w('בְּכֹחֲךָ', 'bekokhakhá', 'nesta-tua-força', 'H3581', 'Prep-b | N-msc | 2ms'),
            w('זֶה', 'ze', 'esta', 'H2088', 'Pro-ms'),
            w('וְהוֹשַׁעְתָּ', 'vehoshatá', 'e-salvarás', 'H3467', 'Conj-w | V-Hifil-ConjPerf-2ms'),
            w('אֶת־יִשְׂרָאֵל', 'et-Yisraél', 'a-Israel', 'H3478', 'DirObjM | N-ms'),
            w('הֲלֹא', 'haló', 'porventura-não', 'H3808', 'Adv'),
            w('שְׁלַחְתִּיךָ', 'shelakhtíkha', 'te-enviei-eu', 'H7971', 'V-Qal-Perf-1cs | 2ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'rute',
    name: 'Rute',
    originalName: 'רוּת',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 1,
        title: 'A Fidelidade de Rute a Noemi',
        verses: [
          v(16, 'Disse, porém, Rute: Não me instes para que te abandone e deixe de seguir-te; porque aonde quer que tu fores irei eu, e onde quer que pousares, ali pousarei eu; o teu povo é o meu povo, o teu Deus é o meu Deus.', [
            w('וַתֹּאמֶר', 'vatômer', 'E-disse', 'H559', 'Conj-w | V-Qal-ConsecImpf-3fs'),
            w('רוּת', 'Rut', 'Rute', 'H7327', 'N-fs'),
            w('כִּי', 'ki', 'porque', 'H3588', 'Conj'),
            w('אֶל־אֲשֶׁר', 'el-ashér', 'para-onde', 'H834', 'Prep | Pro-r'),
            w('תֵּלְכִי', 'telkhí', 'fores', 'H1980', 'V-Qal-Impf-2fs'),
            w('אֵלֵךְ', 'elékh', 'irei', 'H1980', 'V-Qal-Impf-1cs'),
            w('עַמֵּךְ', 'amêkh', 'teu-povo', 'H5971', 'N-msc | 2fs'),
            w('עַמִּי', 'amí', '[será]-meu-povo', 'H5971', 'N-msc | 1cs'),
            w('וֵאלֹהַיִךְ', 'veloháyikh', 'e-teu-Deus', 'H430', 'Conj-w | N-mpc | 2fs'),
            w('אֱלֹהָי', 'Elohái', '[será]-meu-Deus', 'H430', 'N-mpc | 1cs'),
          ]),
        ],
      },
    ],
  },
  {
    id: '1samuel',
    name: '1 Samuel',
    originalName: 'שְׁמוּאֵל א',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 3,
        title: 'O Chamado de Samuel',
        verses: [
          v(10, 'Então veio o Senhor, e pôs-se ali, e chamou como das outras vezes: Samuel, Samuel. E disse Samuel: Fala, porque o teu servo ouve.', [
            w('וַיָּבֹא', 'vayavó', 'E-veio', 'H935', 'Conj-w | V-Qal-ConsecImpf-3ms'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('וַיִּקְרָא', 'vayikrá', 'e-chamou', 'H7121', 'Conj-w | V-Qal-ConsecImpf-3ms'),
            w('שְׁמוּאֵל', 'Shemuél', 'Samuel', 'H8050', 'N-ms'),
            w('שְׁמוּאֵל', 'Shemuél', 'Samuel', 'H8050', 'N-ms'),
            w('דַּבֵּר', 'dabér', 'Fala', 'H1696', 'V-Piel-Imp-ms'),
            w('כִּי', 'ki', 'porque', 'H3588', 'Conj'),
            w('שֹׁמֵעַ', 'shomêa', 'ouve', 'H8085', 'V-Qal-Prtcpl-ms'),
            w('עַבְדֶּךָ', 'avdêkha', 'o-teu-servo', 'H5650', 'N-msc | 2ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: '2samuel',
    name: '2 Samuel',
    originalName: 'שְׁמוּאֵל ב',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 7,
        title: 'A Aliança do Senhor com David',
        verses: [
          v(16, 'Porém a tua casa e o teu reino serão firmados para sempre diante de ti; teu trono será firme para sempre.', [
            w('וְנֶאְמַן', 'vene-emán', 'E-será-firme', 'H539', 'Conj-w | V-Nifal-ConjPerf-3ms'),
            w('בֵּיתְךָ', 'beitekhá', 'a-tua-casa', 'H1004', 'N-msc | 2ms'),
            w('וּמַמְלַכְתְּךָ', 'umamlakhtekhá', 'e-o-teu-reino', 'H4467', 'Conj-w | N-fsc | 2ms'),
            w('עַד־עוֹלָם', 'ad-olám', 'para-sempre', 'H5769', 'Prep | N-ms'),
            w('כִּסְאֲךָ', 'kis-akhá', 'o-teu-trono', 'H3678', 'N-msc | 2ms'),
            w('יִהְיֶה', 'yihyê', 'será', 'H1961', 'V-Qal-Impf-3ms'),
            w('נָכוֹן', 'nakhôn', 'estabelecido', 'H3559', 'V-Nifal-Prtcpl-ms'),
            w('עַד־עוֹלָם', 'ad-olám', 'para-sempre', 'H5769', 'Prep | N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: '1reis',
    name: '1 Reis',
    originalName: 'מְלָכִים א',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 18,
        title: 'Elias no Monte Carmelo',
        verses: [
          v(39, 'O que vendo todo o povo, caíram sobre os seus rostos, e disseram: Só o Senhor é Deus! Só o Senhor é Deus!', [
            w('וַיַּרְא', 'vayár', 'E-viu', 'H7200', 'Conj-w | V-Qal-ConsecImpf-3ms'),
            w('כָּל־הָעָם', 'kol-ha-ám', 'todo-o-povo', 'H5971', 'N-msc | Art | N-ms'),
            w('וַיִּפְּלוּ', 'vayipelú', 'e-caíram', 'H5307', 'Conj-w | V-Qal-ConsecImpf-3mp'),
            w('עַל־פְּנֵיהֶם', 'al-peneihém', 'sobre-os-seus-rostos', 'H6440', 'Prep | N-cpc | 3mp'),
            w('וַיֹּאמְרוּ', 'vayomerú', 'e-disseram', 'H559', 'Conj-w | V-Qal-ConsecImpf-3mp'),
            w('יְהוָה', 'Adonái', 'O-SENHOR', 'H3068', 'N-ms'),
            w('הוּא', 'hu', 'Ele-[é]', 'H1931', 'Pro-3ms'),
            w('הָאֱלֹהִים', 'ha-Elohím', 'o-Deus', 'H430', 'Art | N-mp'),
          ]),
        ],
      },
    ],
  },
  {
    id: '2reis',
    name: '2 Reis',
    originalName: 'מְלָכִים ב',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 2,
        title: 'A Assunção de Elias e o Manto para Eliseu',
        verses: [
          v(11, 'E sucedeu que, indo eles andando e falando, eis que um carro de fogo, com cavalos de fogo, os separou um do outro; e Elias subiu ao céu num redemoinho.', [
            w('וְהִנֵּה', 'vehinê', 'e-eis', 'H2009', 'Conj-w | Interj'),
            w('רֶכֶב־אֵשׁ', 'rékhev-esh', 'carro-de-fogo', 'H7393', 'N-msc | N-cs'),
            w('וְסוּסֵי', 'vesusê', 'e-cavalos-de', 'H5483', 'Conj-w | N-mpc'),
            w('אֵשׁ', 'esh', 'fogo', 'H784', 'N-cs'),
            w('וַיַּעַל', 'vayáal', 'e-subiu', 'H5927', 'Conj-w | V-Qal-ConsecImpf-3ms'),
            w('אֵלִיָּהוּ', 'Eliyahu', 'Elias', 'H452', 'N-ms'),
            w('בַּסְּעָרָה', 'baseará', 'no-redemoinho', 'H5591', 'Prep-b | Art | N-fs'),
            w('הַשָּׁמָיִם', 'hashamáyim', 'aos-céus', 'H8064', 'Art | N-mp'),
          ]),
        ],
      },
    ],
  },
  {
    id: '1cronicas',
    name: '1 Crónicas',
    originalName: 'דִּבְרֵי הַיָּמִים א',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 16,
        title: 'Salmo de Ação de Graças de David',
        verses: [
          v(34, 'Louvai ao Senhor, porque é bom; pois a sua benignidade dura perpetuamente.', [
            w('הוֹדוּ', 'hodú', 'Dai-graças', 'H3034', 'V-Hifil-Imp-mp'),
            w('לַיהוָה', 'la-Adonái', 'ao-SENHOR', 'H3068', 'Prep-l | N-ms'),
            w('כִּי', 'ki', 'porque', 'H3588', 'Conj'),
            w('טוֹב', 'tov', '[é]-bom', 'H2896', 'Adj-ms'),
            w('כִּי', 'ki', 'porque', 'H3588', 'Conj'),
            w('לְעוֹלָם', 'le-olám', 'para-sempre', 'H5769', 'Prep-l | N-ms'),
            w('חַסְדּוֹ', 'khasdô', 'a-sua-misericórdia', 'H2617', 'N-msc | 3ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: '2cronicas',
    name: '2 Crónicas',
    originalName: 'דִּבְרֵי הַיָּמִים ב',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 7,
        title: 'A Promessa do Senhor a Salomão',
        verses: [
          v(14, 'E se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face e se converter dos seus maus caminhos, então eu ouvirei dos céus, e perdoarei os seus pecados, e sararei a sua terra.', [
            w('וְיִכָּנְעוּ', 'veyikaneú', 'e-se-humilhar', 'H3665', 'Conj-w | V-Nifal-Impf-3mp'),
            w('עַמִּי', 'amí', 'o-meu-povo', 'H5971', 'N-msc | 1cs'),
            w('וְיִתְפַּלְלוּ', 'veyitpalelú', 'e-orar', 'H6419', 'Conj-w | V-Hitpael-Impf-3mp'),
            w('וִיבַקְשׁוּ', 'vivakshú', 'e-buscar', 'H1245', 'Conj-w | V-Piel-Impf-3mp'),
            w('פָנַי', 'fanái', 'a-minha-face', 'H6440', 'N-cpc | 1cs'),
            w('וַאֲנִי', 'va-aní', 'então-eu', 'H589', 'Conj-w | Pro-1cs'),
            w('אֶשְׁמַע', 'eshmá', 'ouvirei', 'H8085', 'V-Qal-Impf-1cs'),
            w('מִן־הַשָּׁמַיִם', 'min-hashamáyim', 'dos-céus', 'H8064', 'Prep-m | Art | N-mp'),
            w('וְאֶרְפָּא', 've-erpá', 'e-sararei', 'H7495', 'Conj-w | V-Qal-Impf-1cs'),
            w('אֶת־אַרְצָם', 'et-artsám', 'a-sua-terra', 'H776', 'DirObjM | N-fsc | 3mp'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'esdras',
    name: 'Esdras',
    originalName: 'עֶזְרָא',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 7,
        title: 'O Coração de Esdras na Lei do Senhor',
        verses: [
          v(10, 'Porque Esdras tinha preparado o seu coração para buscar a lei do Senhor e para cumpri-la e para ensinar em Israel os seus estatutos e os seus juízos.', [
            w('כִּי', 'ki', 'Porque', 'H3588', 'Conj'),
            w('עֶזְרָא', 'Ezrá', 'Esdras', 'H5830', 'N-ms'),
            w('הֵכִין', 'hekhín', 'preparou', 'H3559', 'V-Hifil-Perf-3ms'),
            w('לְבָבוֹ', 'levavô', 'o-seu-coração', 'H3824', 'N-msc | 3ms'),
            w('לִדְרוֹשׁ', 'lidrôsh', 'para-buscar', 'H1875', 'Prep-l | V-Qal-Inf'),
            w('אֶת־תּוֹרַת', 'et-torát', 'a-lei-de', 'H8451', 'DirObjM | N-fsc'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('וְלַעֲשֹׂת', 'velaasót', 'e-para-fazer', 'H6213', 'Conj-w | Prep-l | V-Qal-Inf'),
            w('וּלְלַמֵּד', 'ulelaméd', 'e-para-ensinar', 'H3925', 'Conj-w | Prep-l | V-Piel-Inf'),
            w('בְּיִשְׂרָאֵל', 'be-Yisraél', 'em-Israel', 'H3478', 'Prep-b | N-ms'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'neemias',
    name: 'Neemias',
    originalName: 'נְחֶמְיָה',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 8,
        title: 'A Alegria do Senhor é a Nossa Força',
        verses: [
          v(10, 'Não vos entristeçais; porque a alegria do Senhor é a vossa força.', [
            w('וְאַל־תֵּעָצֵבוּ', 've-al-teatsévu', 'e-não-vos-entristeçais', 'H6087', 'Conj-w | Adv | V-Nifal-Impf-2mp'),
            w('כִּי־חֶדְוַת', 'ki-khedvát', 'porque-a-alegria-de', 'H2304', 'Conj | N-fsc'),
            w('יְהוָה', 'Adonái', 'o-SENHOR', 'H3068', 'N-ms'),
            w('הִיא', 'hi', 'ela-[é]', 'H1931', 'Pro-3fs'),
            w('מָעֻזְּכֶם', 'mauzekhém', 'a-vossa-fortaleza', 'H4581', 'N-msc | 2mp'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'ester',
    name: 'Ester',
    originalName: 'אֶסְתֵּר',
    testament: 'AT',
    language: 'hebraico',
    direction: 'rtl',
    chapters: [
      {
        chapter: 4,
        title: 'Para um Tempo Como Este',
        verses: [
          v(14, 'E quem sabe se para tal tempo como este chegaste a este reino?', [
            w('וּמִי', 'umí', 'E-quem', 'H4310', 'Conj-w | Pro-i'),
            w('יוֹדֵעַ', 'yodêa', 'sabe', 'H3045', 'V-Qal-Prtcpl-ms'),
            w('אִם־לְעֵת', 'im-le-ét', 'se-para-um-tempo', 'H6256', 'Conj | Prep-l | N-cs'),
            w('כָּזֹאת', 'kazót', 'como-este', 'H2063', 'Prep-k | Pro-fs'),
            w('הִגַּעַתְּ', 'higát', 'chegaste', 'H5060', 'V-Hifil-Perf-2fs'),
            w('לַמַּלְכוּת', 'lamalkhút', 'ao-reino', 'H4438', 'Prep-l | Art | N-fs'),
          ]),
        ],
      },
    ],
  },
];
