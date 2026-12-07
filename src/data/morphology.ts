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
  'N-ms': 'Substantivo masc. sing.',
  'N-fs': 'Substantivo fem. sing.',
  'N-cs': 'Substantivo comum sing.',
  'N-mp': 'Substantivo masc. plur.',
  'N-fp': 'Substantivo fem. plur.',
  'N-cp': 'Substantivo comum plur.',
  'N-msc': 'Substantivo masc. sing. construto',
  'N-fsc': 'Substantivo fem. sing. construto',
  'N-csc': 'Substantivo comum sing. construto',
  'N-mpc': 'Substantivo masc. plur. construto',
  'N-cpc': 'Substantivo comum plur. construto',
  'Adj-ms': 'Adjetivo masc. sing.',
  'Adj-fs': 'Adjetivo fem. sing.',
  'Adj-mp': 'Adjetivo masc. plur.',
  'Num-ms': 'Numeral cardinal masc. sing.',
  'Num-oms': 'Numeral ordinal masc. sing.',
  'Num-mdc': 'Numeral dual construto',
  'V-Qal-Perf-3ms': 'Verbo Qal Perfeito 3.ª masc. sing.',
  'V-Qal-Perf-3fs': 'Verbo Qal Perfeito 3.ª fem. sing.',
  'V-Qal-Perf-1cs': 'Verbo Qal Perfeito 1.ª comum sing.',
  'V-Qal-Perf-3cp': 'Verbo Qal Perfeito 3.ª comum plur.',
  'V-Qal-ConsecImpf-3ms': 'Verbo Qal Imperfeito consecutivo (Wayyiqtol) 3.ª masc. sing.',
  'V-Qal-Juss-3ms': 'Verbo Qal Jussivo 3.ª masc. sing.',
  'V-Qal-Juss-3mp': 'Verbo Qal Jussivo 3.ª masc. plur.',
  'V-Qal-Impf-3ms': 'Verbo Qal Imperfeito 3.ª masc. sing.',
  'V-Qal-Impf-3mp': 'Verbo Qal Imperfeito 3.ª masc. plur.',
  'V-Qal-Impf-1cp': 'Verbo Qal Imperfeito 1.ª comum plur.',
  'V-Qal-ConjPerf-3cp': 'Verbo Qal Perfeito consecutivo (Weqatal) 3.ª comum plur.',
  'V-Qal-Imp-mp': 'Verbo Qal Imperativo masc. plur.',
  'V-Qal-Inf': 'Verbo Qal Infinitivo construto',
  'V-Qal-Prtcpl-ms': 'Verbo Qal Particípio ativo masc. sing.',
  'V-Qal-Prtcpl-fs': 'Verbo Qal Particípio ativo fem. sing.',
  'V-Piel-Prtcpl-fs': 'Verbo Piel Particípio fem. sing.',
  'V-Piel-ConsecImpf-3ms': 'Verbo Piel Imperfeito consecutivo 3.ª masc. sing.',
  'V-Hifil-ConsecImpf-3ms': 'Verbo Hifil (causativo) Imperf. consec. 3.ª masc. sing.',
  'V-Hifil-ConsecImpf-3fs': 'Verbo Hifil (causativo) Imperf. consec. 3.ª fem. sing.',
  'V-Hifil-Juss-3fs': 'Verbo Hifil Jussivo 3.ª fem. sing.',
  'V-Hifil-Prtcpl-ms': 'Verbo Hifil Particípio masc. sing.',
  'V-Hifil-Inf': 'Verbo Hifil Infinitivo construto',
  'V-Nifal-Impf-3mp': 'Verbo Nifal (passivo/reflex.) Imperf. 3.ª masc. plur.',
  'V-Nifal-Juss-3fs': 'Verbo Nifal Jussivo 3.ª fem. sing.',
  'V-Polel-Impf-3ms': 'Verbo Polel (intensivo) Imperf. 3.ª masc. sing.',
  '3ms': 'Sufixo pron. 3.ª masc. sing.',
  '3fs': 'Sufixo pron. 3.ª fem. sing.',
  '3mp': 'Sufixo pron. 3.ª masc. plur.',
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

/**
 * Decodes Hebrew or Koine Greek morphological tags into readable Portuguese philological notes.
 */
export function explainMorphology(code: string, language: BiblicalLanguage): string {
  if (!code) return '';

  if (language === 'hebraico' || language === 'aramaico') {
    const parts = code.split('|').map((s) => s.trim());
    return parts.map((p) => HEBREW_TOKENS[p] ?? p).join(' + ');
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
