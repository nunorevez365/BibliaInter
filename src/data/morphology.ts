import type { BiblicalLanguage } from '../types/bible';

const HEBREW_TOKENS: Record<string, string> = {
  'Prep-b': 'Preposição בְּ (em)',
  'Prep-l': 'Preposição לְ (para/a)',
  'Prep-k': 'Preposição כְּ (conforme)',
  'Prep-m': 'Preposição מִן (de/desde)',
  'Prep': 'Preposição',
  'Conj-w': 'Conjunção וְ (e)',
  'Conj': 'Conjunção',
  'Art': 'Artigo definido (הַ)',
  'DirObjM': 'Marcador de objeto direto (אֵת)',
  'Interj': 'Interjeição',
  'Adv': 'Advérbio',
  'Pro-r': 'Pronome relativo',
  'Pro-i': 'Pronome interrogativo',
  'Pro-ms': 'Pronome demonstrativo masc. sing.',
  'Pro-fs': 'Pronome demonstrativo fem. sing.',
  'Pro-1cs': 'Pronome pessoal 1.ª comum sing.',
  'Pro-2ms': 'Pronome pessoal 2.ª masc. sing.',
  'Pro-2mp': 'Pronome pessoal 2.ª masc. plur.',
  'Pro-3ms': 'Pronome pessoal 3.ª masc. sing.',
  'Pro-3fs': 'Pronome pessoal 3.ª fem. sing.',
  'Pro-3mp': 'Pronome pessoal 3.ª masc. plur.',
  'Pro-1cp': 'Pronome pessoal 1.ª comum plur.',
  'Pro-cp': 'Pronome pessoal comum plur.',
  'N-ms': 'Substantivo masc. sing.',
  'N-fs': 'Substantivo fem. sing.',
  'N-cs': 'Substantivo comum sing.',
  'N-mp': 'Substantivo masc. plur.',
  'N-fp': 'Substantivo fem. plur.',
  'N-cp': 'Substantivo comum plur.',
  'N-md': 'Substantivo masc. dual',
  'N-fd': 'Substantivo fem. dual',
  'N-fdc': 'Substantivo fem. dual construto',
  'N-msc': 'Substantivo masc. sing. construto',
  'N-fsc': 'Substantivo fem. sing. construto',
  'N-csc': 'Substantivo comum sing. construto',
  'N-mpc': 'Substantivo masc. plur. construto',
  'N-fpc': 'Substantivo fem. plur. construto',
  'N-cpc': 'Substantivo comum plur. construto',
  'Adj-ms': 'Adjetivo masc. sing.',
  'Adj-msc': 'Adjetivo masc. sing. construto',
  'Adj-fs': 'Adjetivo fem. sing.',
  'Adj-mp': 'Adjetivo masc. plur.',
  'Num-ms': 'Numeral cardinal masc. sing.',
  'Num-mp': 'Numeral cardinal masc. plur.',
  'Num-fsc': 'Numeral cardinal fem. sing. construto',
  'Num-oms': 'Numeral ordinal masc. sing.',
  'Num-mdc': 'Numeral dual construto',
  'V-Qal-Perf-3ms': 'Verbo Qal Perfeito 3.ª masc. sing.',
  'V-Qal-Perf-3fs': 'Verbo Qal Perfeito 3.ª fem. sing.',
  'V-Qal-Perf-2ms': 'Verbo Qal Perfeito 2.ª masc. sing.',
  'V-Qal-Perf-2mp': 'Verbo Qal Perfeito 2.ª masc. plur.',
  'V-Qal-Perf-1cs': 'Verbo Qal Perfeito 1.ª comum sing.',
  'V-Qal-Perf-1cp': 'Verbo Qal Perfeito 1.ª comum plur.',
  'V-Qal-Perf-3cp': 'Verbo Qal Perfeito 3.ª comum plur.',
  'V-Qal-ConsecImpf-3ms': 'Verbo Qal Imperfeito consecutivo (Wayyiqtol) 3.ª masc. sing.',
  'V-Qal-ConsecImpf-3fs': 'Verbo Qal Imperfeito consecutivo 3.ª fem. sing.',
  'V-Qal-ConsecImpf-3mp': 'Verbo Qal Imperfeito consecutivo 3.ª masc. plur.',
  'V-Qal-Juss-3ms': 'Verbo Qal Jussivo 3.ª masc. sing.',
  'V-Qal-Juss-3mp': 'Verbo Qal Jussivo 3.ª masc. plur.',
  'V-Qal-Impf-3ms': 'Verbo Qal Imperfeito 3.ª masc. sing.',
  'V-Qal-Impf-3fs': 'Verbo Qal Imperfeito 3.ª fem. sing.',
  'V-Qal-Impf-3mp': 'Verbo Qal Imperfeito 3.ª masc. plur.',
  'V-Qal-Impf-2ms': 'Verbo Qal Imperfeito 2.ª masc. sing.',
  'V-Qal-Impf-2fs': 'Verbo Qal Imperfeito 2.ª fem. sing.',
  'V-Qal-Impf-2mp': 'Verbo Qal Imperfeito 2.ª masc. plur.',
  'V-Qal-Impf-1cs': 'Verbo Qal Imperfeito 1.ª comum sing.',
  'V-Qal-Impf-1cp': 'Verbo Qal Imperfeito 1.ª comum plur.',
  'V-Qal-ConjPerf-3ms': 'Verbo Qal Perfeito consecutivo 3.ª masc. sing.',
  'V-Qal-ConjPerf-3fs': 'Verbo Qal Perfeito consecutivo 3.ª fem. sing.',
  'V-Qal-ConjPerf-2ms': 'Verbo Qal Perfeito consecutivo 2.ª masc. sing.',
  'V-Qal-ConjPerf-1cs': 'Verbo Qal Perfeito consecutivo 1.ª comum sing.',
  'V-Qal-ConjPerf-3cp': 'Verbo Qal Perfeito consecutivo (Weqatal) 3.ª comum plur.',
  'V-Qal-Imp-ms': 'Verbo Qal Imperativo masc. sing.',
  'V-Qal-Imp-mp': 'Verbo Qal Imperativo masc. plur.',
  'V-Qal-Inf': 'Verbo Qal Infinitivo construto',
  'V-Qal-Prtcpl-ms': 'Verbo Qal Particípio ativo masc. sing.',
  'V-Qal-Prtcpl-msc': 'Verbo Qal Particípio ativo masc. sing. construto',
  'V-Qal-Prtcpl-fs': 'Verbo Qal Particípio ativo fem. sing.',
  'V-Qal-Prtcpl-mp': 'Verbo Qal Particípio ativo masc. plur.',
  'V-Qal-Prtcpl-mpc': 'Verbo Qal Particípio ativo masc. plur. construto',
  'V-Piel-Perf-3ms': 'Verbo Piel (intensivo) Perfeito 3.ª masc. sing.',
  'V-Piel-Perf-2ms': 'Verbo Piel Perfeito 2.ª masc. sing.',
  'V-Piel-Perf-1cs': 'Verbo Piel Perfeito 1.ª comum sing.',
  'V-Piel-Impf-3ms': 'Verbo Piel Imperfeito 3.ª masc. sing.',
  'V-Piel-Impf-3mp': 'Verbo Piel Imperfeito 3.ª masc. plur.',
  'V-Piel-Impf-1cs': 'Verbo Piel Imperfeito 1.ª comum sing.',
  'V-Piel-Imp-ms': 'Verbo Piel Imperativo masc. sing.',
  'V-Piel-Juss-3ms': 'Verbo Piel Jussivo 3.ª masc. sing.',
  'V-Piel-Inf': 'Verbo Piel Infinitivo',
  'V-Piel-Prtcpl-ms': 'Verbo Piel Particípio masc. sing.',
  'V-Piel-Prtcpl-fs': 'Verbo Piel Particípio fem. sing.',
  'V-Piel-ConjPerf-1cs': 'Verbo Piel Perfeito consecutivo 1.ª comum sing.',
  'V-Piel-ConsecImpf-3ms': 'Verbo Piel Imperfeito consecutivo 3.ª masc. sing.',
  'V-Piel-ConsecImpf-2ms': 'Verbo Piel Imperfeito consecutivo 2.ª masc. sing.',
  'V-Pual-Perf-3ms': 'Verbo Pual (intensivo passivo) Perfeito 3.ª masc. sing.',
  'V-Pual-Impf-3fs': 'Verbo Pual Imperfeito 3.ª fem. sing.',
  'V-Pual-Prtcpl-ms': 'Verbo Pual Particípio masc. sing.',
  'V-Poal-Prtcpl-ms': 'Verbo Poal (passivo intensivo) Particípio masc. sing.',
  'V-Hifil-Perf-3ms': 'Verbo Hifil (causativo) Perfeito 3.ª masc. sing.',
  'V-Hifil-Perf-2ms': 'Verbo Hifil Perfeito 2.ª masc. sing.',
  'V-Hifil-Perf-2fs': 'Verbo Hifil Perfeito 2.ª fem. sing.',
  'V-Hifil-Perf-1cs': 'Verbo Hifil Perfeito 1.ª comum sing.',
  'V-Hifil-Impf-3ms': 'Verbo Hifil Imperfeito 3.ª masc. sing.',
  'V-Hifil-Impf-3mp': 'Verbo Hifil Imperfeito 3.ª masc. plur.',
  'V-Hifil-Impf-2ms': 'Verbo Hifil Imperfeito 2.ª masc. sing.',
  'V-Hifil-Impf-1cs': 'Verbo Hifil Imperfeito 1.ª comum sing.',
  'V-Hifil-Imp-mp': 'Verbo Hifil Imperativo masc. plur.',
  'V-Hifil-ConjPerf-2ms': 'Verbo Hifil Perfeito consecutivo 2.ª masc. sing.',
  'V-Hifil-ConsecImpf-3ms': 'Verbo Hifil (causativo) Imperf. consec. 3.ª masc. sing.',
  'V-Hifil-ConsecImpf-3fs': 'Verbo Hifil (causativo) Imperf. consec. 3.ª fem. sing.',
  'V-Hifil-Juss-3ms': 'Verbo Hifil Jussivo 3.ª masc. sing.',
  'V-Hifil-Juss-3fs': 'Verbo Hifil Jussivo 3.ª fem. sing.',
  'V-Hifil-Prtcpl-ms': 'Verbo Hifil Particípio masc. sing.',
  'V-Hifil-Prtcpl-mp': 'Verbo Hifil Particípio masc. plur.',
  'V-Hifil-Inf': 'Verbo Hifil Infinitivo construto',
  'V-Hofal-Impf-2ms': 'Verbo Hofal (causativo passivo) Imperf. 2.ª masc. sing.',
  'V-Hofal-Impf-3ms': 'Verbo Hofal Imperf. 3.ª masc. sing.',
  'V-Hofal-Prtcpl-msc': 'Verbo Hofal Particípio masc. sing. construto',
  'V-Nifal-Perf-3ms': 'Verbo Nifal (passivo/reflex.) Perfeito 3.ª masc. sing.',
  'V-Nifal-Perf-3fs': 'Verbo Nifal Perfeito 3.ª fem. sing.',
  'V-Nifal-ConsecImpf-3ms': 'Verbo Nifal Imperfeito consecutivo 3.ª masc. sing.',
  'V-Nifal-ConjPerf-3ms': 'Verbo Nifal Perfeito consecutivo 3.ª masc. sing.',
  'V-Nifal-ConjPerf-3cp': 'Verbo Nifal Perfeito consecutivo 3.ª comum plur.',
  'V-Nifal-Impf-3ms': 'Verbo Nifal Imperfeito 3.ª masc. sing.',
  'V-Nifal-Impf-3fs': 'Verbo Nifal Imperfeito 3.ª fem. sing.',
  'V-Nifal-Impf-2ms': 'Verbo Nifal Imperfeito 2.ª masc. sing.',
  'V-Nifal-Impf-2mp': 'Verbo Nifal Imperfeito 2.ª masc. plur.',
  'V-Nifal-Impf-3mp': 'Verbo Nifal (passivo/reflex.) Imperf. 3.ª masc. plur.',
  'V-Nifal-Juss-3fs': 'Verbo Nifal Jussivo 3.ª fem. sing.',
  'V-Nifal-Prtcpl-ms': 'Verbo Nifal Particípio masc. sing.',
  'V-Hitpael-Impf-2ms': 'Verbo Hitpael (reflexivo) Imperfeito 2.ª masc. sing.',
  'V-Hitpael-Impf-3ms': 'Verbo Hitpael Imperfeito 3.ª masc. sing.',
  'V-Hitpael-Impf-3mp': 'Verbo Hitpael Imperfeito 3.ª masc. plur.',
  'V-Polel-Impf-3ms': 'Verbo Polel (intensivo) Imperf. 3.ª masc. sing.',
  '1cs': 'Sufixo pron. 1.ª comum sing.',
  '2ms': 'Sufixo pron. 2.ª masc. sing.',
  '2fs': 'Sufixo pron. 2.ª fem. sing.',
  '3ms': 'Sufixo pron. 3.ª masc. sing.',
  '3fs': 'Sufixo pron. 3.ª fem. sing.',
  '3mp': 'Sufixo pron. 3.ª masc. plur.',
  '3fp': 'Sufixo pron. 3.ª fem. plur.',
  '2mp': 'Sufixo pron. 2.ª masc. plur.',
  '1cp': 'Sufixo pron. 1.ª comum plur.',
};

const GREEK_POS: Record<string, string> = {
  N: 'Substantivo',
  V: 'Verbo',
  A: 'Adjetivo',
  T: 'Artigo definido',
  P: 'Pronome pessoal',
  D: 'Pronome demonstrativo',
  R: 'Pronome relativo',
  I: 'Pronome interrogativo',
  X: 'Pronome indefinido',
  F: 'Pronome reflexivo',
  C: 'Pronome recíproco',
  S: 'Pronome possessivo',
  PREP: 'Preposição',
  CONJ: 'Conjunção',
  ADV: 'Advérbio',
  PRT: 'Partícula',
  INJ: 'Interjeição',
  COND: 'Conjunção condicional',
};

const GREEK_CASE: Record<string, string> = {
  N: 'Nominativo',
  G: 'Genitivo',
  D: 'Dativo',
  A: 'Acusativo',
  V: 'Vocativo',
};

const GREEK_NUM: Record<string, string> = {
  S: 'Sing.',
  P: 'Plur.',
};

const GREEK_GEN: Record<string, string> = {
  M: 'Masc.',
  F: 'Fem.',
  N: 'Neutro',
};

const GREEK_TENSE: Record<string, string> = {
  P: 'Presente',
  I: 'Imperfeito',
  F: 'Futuro',
  A: 'Aoristo',
  R: 'Perfeito',
  L: 'Mais-que-perfeito',
  '2A': '2.º Aoristo',
  '2R': '2.º Perfeito',
};

const GREEK_VOICE: Record<string, string> = {
  A: 'Ativa',
  M: 'Média',
  P: 'Passiva',
  D: 'Média depoente',
  O: 'Passiva depoente',
  N: 'Média/Passiva depoente',
  E: 'Média ou Passiva',
};

const GREEK_MOOD: Record<string, string> = {
  I: 'Indicativo',
  S: 'Subjuntivo',
  O: 'Optativo',
  M: 'Imperativo',
  N: 'Infinitivo',
  P: 'Particípio',
};

const OSHB_POS: Record<string, string> = {
  A: 'Adjetivo',
  C: 'Conjunção',
  D: 'Advérbio',
  N: 'Substantivo',
  P: 'Pronome',
  R: 'Preposição',
  S: 'Sufixo pronominal',
  T: 'Partícula',
  V: 'Verbo',
};

const OSHB_STEM: Record<string, string> = {
  q: 'Qal',
  N: 'Nifal',
  p: 'Piel',
  P: 'Pual',
  h: 'Hifil',
  H: 'Hofal',
  t: 'Hitpael',
  o: 'Polel',
  O: 'Polal',
  r: 'Hitpolel',
  m: 'Poel',
  M: 'Poal',
  l: 'Pilpel',
  L: 'Polpal',
};

const OSHB_CONJ: Record<string, string> = {
  p: 'Perfeito',
  q: 'Perfeito consec.',
  i: 'Imperfeito',
  w: 'Imperfeito consec.',
  h: 'Coortativo',
  j: 'Jussivo',
  v: 'Imperativo',
  r: 'Particípio ativo',
  s: 'Particípio passivo',
  a: 'Infinitivo absoluto',
  c: 'Infinitivo construto',
};

function decodeOshbSegment(seg: string): string {
  if (!seg) return '';
  const body = seg.startsWith('H') || seg.startsWith('A') ? seg.slice(1) : seg;
  if (!body) return seg;
  if (body === 'c') return 'Conjunção (וְ)';
  if (body === 'Td') return 'Artigo definido (הַ)';
  if (body === 'To') return 'Marcador de objeto direto (אֵת)';
  if (body === 'Tn') return 'Partícula negativa';
  if (body === 'Ti') return 'Partícula interrogativa';
  if (body === 'Tm') return 'Interjeição';
  if (body === 'R' || body === 'Rd') return body === 'Rd' ? 'Preposição + Artigo' : 'Preposição';

  const pos = OSHB_POS[body[0]];
  if (!pos) return seg;

  if (body[0] === 'V') {
    const stem = OSHB_STEM[body[1]] ?? body[1] ?? '';
    const conj = OSHB_CONJ[body[2]] ?? body[2] ?? '';
    const extra = body.slice(3);
    const parts = [pos, stem, conj, extra].filter(Boolean);
    return parts.join(' ');
  }

  if (body[0] === 'N') {
    const sub = body[1] === 'p' ? 'próprio' : body[1] === 'g' ? 'gentílico' : '';
    const gen = body[2] === 'm' ? 'masc.' : body[2] === 'f' ? 'fem.' : body[2] === 'b' ? 'comum' : '';
    const num = body[3] === 's' ? 'sing.' : body[3] === 'p' ? 'plur.' : body[3] === 'd' ? 'dual' : '';
    const st = body[4] === 'c' ? 'construto' : body[4] === 'a' ? 'absoluto' : '';
    return [pos, sub, gen, num, st].filter(Boolean).join(' ');
  }

  if (body[0] === 'S' && body[1] === 'p') {
    return `Sufixo pron. ${body.slice(2)}`;
  }

  return `${pos}${body.length > 1 ? ` (${body.slice(1)})` : ''}`;
}

/**
 * Decodes Hebrew, Aramaic (classic or OSHB), or Koine Greek morphological tags into readable Portuguese philological notes.
 */
export function explainMorphology(code: string, language: BiblicalLanguage): string {
  if (!code) return '';

  if (language === 'hebraico' || language === 'aramaico') {
    if (code.includes('|')) {
      const parts = code.split('|').map((s) => s.trim());
      return parts.map((p) => HEBREW_TOKENS[p] ?? p).join(' + ');
    }
    if (HEBREW_TOKENS[code]) {
      return HEBREW_TOKENS[code];
    }
    if (code.startsWith('H') || code.startsWith('A')) {
      const isAramaic = code.startsWith('A');
      const raw = code.slice(1);
      const segs = raw.split('/').map((s) => decodeOshbSegment(s));
      return `${isAramaic ? 'Aramaico · ' : ''}${segs.join(' + ')}`;
    }
    return code;
  }

  // Greek Robinson-style morphology decoding (e.g., N-NSM, V-IAI-3S, V-AAI-3S, T-GSM, P-1NS)
  const segments = code.split('-');
  const pos = GREEK_POS[segments[0]];
  if (!pos) return code;

  if (segments.length === 1) return pos;

  if (segments[0] === 'V') {
    const tvm = segments[1] ?? '';
    const extra = segments[2] ?? '';
    let idx = 0;
    let tenseKey = tvm[0] ?? '';
    if (tenseKey === '2' && tvm.length >= 2) {
      tenseKey = tvm.slice(0, 2);
      idx = 2;
    } else {
      idx = 1;
    }
    const voiceKey = tvm[idx] ?? '';
    const moodKey = tvm[idx + 1] ?? '';

    const parts = [
      pos,
      GREEK_TENSE[tenseKey] ?? tenseKey,
      GREEK_VOICE[voiceKey] ?? voiceKey,
      GREEK_MOOD[moodKey] ?? moodKey,
    ];

    if (extra) {
      if (moodKey === 'P' && extra.length === 3) {
        parts.push(
          `${GREEK_CASE[extra[0]] ?? extra[0]} ${GREEK_NUM[extra[1]] ?? extra[1]} ${GREEK_GEN[extra[2]] ?? extra[2]}`
        );
      } else if (extra.length === 2 && ['1', '2', '3'].includes(extra[0])) {
        parts.push(`${extra[0]}.ª pess. ${GREEK_NUM[extra[1]] ?? extra[1]}`);
      } else {
        parts.push(extra);
      }
    }
    return parts.filter(Boolean).join(' · ');
  }

  // Nominal / Pronominal / Article parsing (e.g. N-NSM, P-1NS, P-GSM, T-ASF)
  const inflection = segments[1] ?? '';
  if (inflection === 'N' || inflection === 'PRI') {
    return `${pos} · Indeclinável`;
  }

  const out: string[] = [pos];
  if (inflection.length === 3 && ['1', '2'].includes(inflection[0])) {
    out.push(`${inflection[0]}.ª pess.`);
    out.push(GREEK_CASE[inflection[1]] ?? inflection[1]);
    out.push(GREEK_NUM[inflection[2]] ?? inflection[2]);
  } else if (inflection.length === 3) {
    out.push(GREEK_CASE[inflection[0]] ?? inflection[0]);
    out.push(GREEK_NUM[inflection[1]] ?? inflection[1]);
    out.push(GREEK_GEN[inflection[2]] ?? inflection[2]);
  } else if (inflection.length === 2) {
    out.push(GREEK_CASE[inflection[0]] ?? inflection[0]);
    out.push(GREEK_NUM[inflection[1]] ?? inflection[1]);
  } else if (inflection) {
    out.push(inflection);
  }

  return out.join(' · ');
}
