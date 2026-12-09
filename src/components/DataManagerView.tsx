import { useMemo, useRef, useState } from 'react';
import type { AppPreferences, Book, StudyNotesMap } from '../types/bible';
import { SAMPLE_CHAPTER_TEMPLATE } from '../data/defaultBooks';
import { BIBLE_CANON, type CanonBookMeta } from '../data/bibleCanon';
import {
  buildBackupPayload,
  downloadTextFile,
  parseImportJson,
} from '../utils/storage';
import { generateStandaloneHtml } from '../utils/standaloneExport';
import { DownloadIcon, SearchIcon, UploadIcon } from './Icons';

interface DataManagerViewProps {
  allBooks: Book[];
  customBooks: Book[];
  notes: StudyNotesMap;
  preferences: AppPreferences;
  onImportData: (books: Book[], notes: StudyNotesMap, prefs?: AppPreferences) => void;
  onRemoveCustomBook: (bookId: string) => void;
  onClearAllNotes: () => void;
  onOpenBook: (bookId: string, chapterNum?: number) => void;
}

export function DataManagerView({
  allBooks,
  customBooks,
  notes,
  preferences,
  onImportData,
  onRemoveCustomBook,
  onClearAllNotes,
  onOpenBook,
}: DataManagerViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pasteJson, setPasteJson] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmResetNotes, setConfirmResetNotes] = useState(false);
  const [canonFilter, setCanonFilter] = useState<'ALL' | 'AT' | 'NT'>('ALL');
  const [canonSearch, setCanonSearch] = useState('');

  const filteredCanon = useMemo(() => {
    const q = canonSearch.trim().toLowerCase();
    return BIBLE_CANON.filter((item) => {
      if (canonFilter === 'AT' && item.testament !== 'AT') return false;
      if (canonFilter === 'NT' && item.testament !== 'NT') return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.originalName.toLowerCase().includes(q)
      );
    });
  }, [canonFilter, canonSearch]);

  const noteCount = Object.values(notes).filter((v) => v.trim().length > 0).length;

  function handleExportBackup() {
    const payload = buildBackupPayload(customBooks, notes, preferences);
    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(
      `biblia-interlinear-backup-${dateStamp}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
    setFeedback({
      type: 'ok',
      text: `Backup exportado com ${customBooks.length} livro(s) adicional(is) e ${noteCount} nota(s) pessoal(is).`,
    });
  }

  function handleDownloadStandaloneHtml() {
    const html = generateStandaloneHtml(allBooks, notes, preferences);
    downloadTextFile(
      'biblia-interlinear-offline.html',
      html,
      'text/html;charset=utf-8'
    );
    setFeedback({
      type: 'ok',
      text: 'Ficheiro único autónomo (biblia-interlinear-offline.html) gerado sem dependências externas. Pode guardá-lo em disco ou pen USB.',
    });
  }

  function handleDownloadTemplate() {
    downloadTextFile(
      'modelo-capitulo-salmo100.json',
      JSON.stringify(SAMPLE_CHAPTER_TEMPLATE, null, 2),
      'application/json;charset=utf-8'
    );
    setFeedback({
      type: 'ok',
      text: 'Modelo de capítulo (Salmo 100 em hebraico) descarregado. Use este formato para adicionar outros livros.',
    });
  }

  function handleDownloadCanonBookTemplate(meta: CanonBookMeta) {
    const isGreek = meta.language === 'grego';
    const template = {
      book: {
        id: meta.id,
        name: meta.name,
        originalName: meta.originalName,
        testament: meta.testament,
        language: meta.language,
        direction: meta.direction,
      },
      chapter: {
        chapter: 1,
        title: `${meta.name} 1`,
        verses: [
          {
            num: 1,
            almeida: `Texto Almeida clássico de ${meta.name} 1:1...`,
            words: [
              isGreek
                ? {
                    orig: 'Ἐν',
                    translit: 'En',
                    lit: 'Em',
                    strong: 'G1722',
                    morph: 'PREP',
                  }
                : {
                    orig: 'יְהוָה',
                    translit: 'Adonái',
                    lit: 'SENHOR',
                    strong: 'H3068',
                    morph: 'N-ms',
                  },
            ],
          },
        ],
      },
    };
    downloadTextFile(
      `modelo-${meta.id}-cap1.json`,
      JSON.stringify(template, null, 2),
      'application/json;charset=utf-8'
    );
    setFeedback({
      type: 'ok',
      text: `Modelo JSON preparado para ${meta.name} (${meta.testament} · ${meta.language}). Preencha os versículos e importe o ficheiro.`,
    });
  }

  function handleLoadSampleIntoApp() {
    try {
      const result = parseImportJson(JSON.stringify(SAMPLE_CHAPTER_TEMPLATE));
      onImportData(result.books, result.notes);
      setFeedback({
        type: 'ok',
        text: 'Exemplo carregado: Salmos 100:1 (Hebraico) adicionado à sua biblioteca local e guardado em localStorage.',
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erro ao carregar exemplo.',
      });
    }
  }

  function processJsonText(rawText: string) {
    try {
      const result = parseImportJson(rawText);
      onImportData(result.books, result.notes, result.preferences);
      setFeedback({
        type: 'ok',
        text: `Importação concluída: ${result.chapterCount} capítulo(s) e ${result.noteCount} nota(s) guardados localmente.`,
      });
      setPasteJson('');
    } catch (err) {
      setFeedback({
        type: 'err',
        text:
          err instanceof Error
            ? `Erro na importação JSON: ${err.message}`
            : 'Ficheiro JSON inválido.',
      });
    }
  }

  function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      processJsonText(String(reader.result ?? ''));
    };
    reader.onerror = () => {
      setFeedback({ type: 'err', text: 'Não foi possível ler o ficheiro selecionado.' });
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  }

  return (
    <section className="mx-auto max-w-[1160px] px-4 py-6 sm:px-5 sm:py-8">
      <div className="border-b border-[#DFD8CC] pb-5 sm:pb-6 dark:border-[#2E2B27]">
        <p className="text-xs text-[#57534E] dark:text-stone-400">
          Armazenamento 100% Offline · 66 livros · 1.189 capítulos · 31.106 versículos · {noteCount} notas guardadas
        </p>
        <h1 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl dark:text-[#F2EFE9]">
          Bíblia Interlinear Completa (66 Livros), Importação e Backup
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#57534E] dark:text-stone-400">
          Todos os 66 livros, 1.189 capítulos e 31.106 versículos da Bíblia em Hebraico Massorético, Aramaico Bíblico (AT) e Grego Koiné (NT) com referência Almeida já estão integrados 100% offline. Escolha qualquer livro abaixo para ler imediatamente.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mt-5 rounded-md border px-4 py-3 text-sm ${
            feedback.type === 'ok'
              ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950 dark:border-emerald-700/50 dark:bg-emerald-950/40 dark:text-emerald-200'
              : 'border-red-700/30 bg-red-50 text-red-950 dark:border-red-700/50 dark:bg-red-950/40 dark:text-red-200'
          }`}
        >
          <span className="font-semibold">
            {feedback.type === 'ok' ? 'Confirmado: ' : 'Atenção: '}
          </span>
          {feedback.text}
        </div>
      )}

      {/* Full 66-Book Biblical Canon Catalog */}
      <div className="mt-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-editorial text-xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
              Todos os 66 Livros da Bíblia (39 AT · 27 NT)
            </h2>
            <p className="mt-1 text-xs text-[#57534E] dark:text-stone-400">
              Toque em «Abrir» para ler imediatamente ou em «+ Cap.» para descarregar o modelo JSON e acrescentar novos capítulos a qualquer livro.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-52">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E] dark:text-stone-400" />
              <input
                type="search"
                value={canonSearch}
                onChange={(e) => setCanonSearch(e.target.value)}
                placeholder="Procurar livro..."
                className="min-h-[42px] w-full rounded-md border border-[#DFD8CC] bg-white py-1.5 pl-9 pr-3 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none sm:min-h-[36px] dark:border-[#2E2B27] dark:bg-[#1A1816] dark:text-[#F2EFE9]"
              />
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-md border border-[#DFD8CC] bg-[#F4EFE6] p-1 sm:flex dark:border-[#2E2B27] dark:bg-[#1A1816]">
              {([
                { id: 'ALL', label: 'Todos (66)' },
                { id: 'AT', label: 'AT (39)' },
                { id: 'NT', label: 'NT (27)' },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCanonFilter(tab.id)}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded px-2 py-1 text-xs font-medium transition-colors sm:min-h-0 sm:px-2.5 ${
                    canonFilter === tab.id
                      ? 'bg-white text-[#1C1917] shadow-xs dark:bg-[#2B2824] dark:text-[#F2EFE9]'
                      : 'text-[#57534E] hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCanon.map((meta) => {
            const isGreek = meta.language === 'grego';
            return (
              <div
                key={meta.id}
                className="flex items-center justify-between gap-2.5 rounded-md border border-[#D8CEBC] bg-white px-3.5 py-3 transition-colors dark:border-[#343029] dark:bg-[#1A1815]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-editorial text-sm font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
                      {meta.name}
                    </span>
                    <span
                      dir={meta.direction}
                      className={`truncate text-xs ${
                        isGreek
                          ? 'font-greek text-[#1E3A8A] dark:text-blue-300'
                          : 'font-hebrew text-[#78350F] dark:text-amber-300'
                      }`}
                    >
                      {meta.originalName}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#57534E] dark:text-stone-400">
                    <span className="font-semibold text-emerald-800 dark:text-emerald-400">
                      {meta.totalChapters} {meta.totalChapters === 1 ? 'capítulo completo' : 'capítulos completos'}
                    </span>
                    {' · '}
                    {meta.testament}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenBook(meta.id, 1)}
                    className="min-h-[38px] cursor-pointer rounded-md bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#34302C] dark:bg-[#F2EFE9] dark:text-[#11100F] dark:hover:bg-[#DED8CE]"
                  >
                    Abrir
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadCanonBookTemplate(meta)}
                    title={`Descarregar modelo JSON para personalizar ${meta.name}`}
                    className="min-h-[38px] cursor-pointer rounded-md border border-[#DFD8CC] bg-[#FBF9F5] px-2 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] dark:border-[#302C28] dark:bg-[#141311] dark:text-stone-300 dark:hover:text-blue-300"
                  >
                    JSON
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Primary Actions Grid */}
      <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {/* Export Backup */}
        <div className="flex flex-col justify-between rounded-md border border-[#DFD8CC] bg-white p-4 sm:p-5 dark:border-[#2E2B27] dark:bg-[#161412]">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
              01. Exportar Backup (.json)
            </h2>
            <p className="mt-2 text-sm text-[#57534E] dark:text-stone-400">
              Guarda todas as suas notas pessoais, preferências de leitura e livros adicionais num ficheiro portátil para cópia de segurança.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportBackup}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#34302C] dark:border-[#F2EFE9] dark:bg-[#F2EFE9] dark:text-[#11100F] dark:hover:bg-[#DED8CE]"
          >
            <DownloadIcon className="h-4 w-4 shrink-0" />
            <span>Exportar Backup (.json)</span>
          </button>
        </div>

        {/* Import JSON */}
        <div className="flex flex-col justify-between rounded-md border border-[#DFD8CC] bg-white p-4 sm:p-5 dark:border-[#2E2B27] dark:bg-[#161412]">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
              02. Importar Dados (.json)
            </h2>
            <p className="mt-2 text-sm text-[#57534E] dark:text-stone-400">
              Carregue um backup anterior ou novos livros e capítulos bíblicos em JSON. Os dados são fundidos automaticamente na biblioteca local.
            </p>
          </div>
          <div className="mt-5">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileSelected}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#1E3A8A] bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#172E6E] dark:border-blue-400 dark:bg-blue-700 dark:hover:bg-blue-600"
            >
              <UploadIcon className="h-4 w-4 shrink-0" />
              <span>Importar Ficheiro (.json)</span>
            </button>
          </div>
        </div>

        {/* Standalone Single-File HTML Export */}
        <div className="flex flex-col justify-between rounded-md border border-[#DFD8CC] bg-white p-4 sm:p-5 dark:border-[#2E2B27] dark:bg-[#161412]">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
              03. Ficheiro Único Offline (.html)
            </h2>
            <p className="mt-2 text-sm text-[#57534E] dark:text-stone-400">
              Gera um ficheiro <span className="font-mono-ref">index.html</span> 100% autónomo (zero CDNs, CSS/JS e capítulos atuais embutidos) pronto a abrir sem internet.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadStandaloneHtml}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[#DFD8CC] bg-[#F4EFE6] px-4 py-2 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#EAE2D6] dark:border-[#34302B] dark:bg-[#221F1C] dark:text-[#F2EFE9] dark:hover:bg-[#2D2A26]"
          >
            <DownloadIcon className="h-4 w-4 shrink-0" />
            <span>Descarregar HTML Autónomo</span>
          </button>
        </div>
      </div>

      {/* Paste JSON & Schema Guide */}
      <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <h3 className="font-editorial text-xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
            Colar Capítulo ou Livro diretamente em JSON
          </h3>
          <p className="mt-1 text-sm text-[#57534E] dark:text-stone-400">
            Cole um objeto de capítulo, livro completo ou backup JSON abaixo para adicioná-lo de imediato ao armazenamento local.
          </p>
          <textarea
            rows={8}
            value={pasteJson}
            onChange={(e) => setPasteJson(e.target.value)}
            placeholder='{"book": {"id": "salmos", "name": "Salmos", "testament": "AT", "language": "hebraico", "direction": "rtl"}, "chapter": {"chapter": 100, "verses": [...]}}'
            className="font-mono-ref mt-3 w-full rounded-md border border-[#DFD8CC] bg-white p-3 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none dark:border-[#2E2B27] dark:bg-[#161412] dark:text-[#F2EFE9]"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!pasteJson.trim()}
              onClick={() => processJsonText(pasteJson)}
              className="min-h-[42px] cursor-pointer rounded-md border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#34302C] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#F2EFE9] dark:bg-[#F2EFE9] dark:text-[#11100F]"
            >
              Validar e Guardar Capítulo
            </button>
            <button
              type="button"
              onClick={handleLoadSampleIntoApp}
              className="min-h-[42px] cursor-pointer rounded-md border border-[#DFD8CC] bg-[#F4EFE6] px-4 py-2 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#EAE2D6] dark:border-[#2E2B27] dark:bg-[#1A1816] dark:text-stone-200 dark:hover:bg-[#262320]"
            >
              Testar com Exemplo (Salmo 100:1)
            </button>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="min-h-[42px] cursor-pointer px-2 text-sm font-medium text-[#1E3A8A] underline-offset-2 hover:underline dark:text-blue-300"
            >
              Descarregar modelo JSON
            </button>
          </div>
        </div>

        {/* Installed Custom Books & Local Notes Management */}
        <div className="min-w-0 lg:col-span-5">
          <h3 className="font-editorial text-xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
            Livros Carregados ({allBooks.length})
          </h3>
          <div className="mt-3 divide-y divide-[#EBE5DA] rounded-md border border-[#DFD8CC] bg-white dark:divide-[#262320] dark:border-[#2E2B27] dark:bg-[#161412]">
            {allBooks.map((book) => (
              <div key={book.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0">
                  <div className="font-medium text-[#1C1917] dark:text-[#F2EFE9]">
                    {book.name}
                    <span className="ml-2 text-xs text-[#57534E] dark:text-stone-400">
                      {book.testament} · {book.language === 'grego' ? 'LTR' : 'RTL'}
                    </span>
                  </div>
                  <div className="text-xs text-[#57534E] dark:text-stone-400">
                    Capítulos: {book.chapters.map((c) => c.chapter).join(', ')}
                    {book.isCustom ? ' · Importado' : ' · Base embutida'}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenBook(book.id, book.chapters[0]?.chapter)}
                    className="min-h-[34px] cursor-pointer px-2 text-xs font-medium text-[#1E3A8A] hover:underline dark:text-blue-300"
                  >
                    Ler
                  </button>
                  {book.isCustom && (
                    <button
                      type="button"
                      onClick={() => onRemoveCustomBook(book.id)}
                      className="min-h-[34px] cursor-pointer px-1 text-xs text-red-700 hover:underline dark:text-red-400"
                    >
                      Remover
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-md border border-[#DFD8CC] bg-[#F4EFE6]/70 p-4 dark:border-[#2E2B27] dark:bg-[#1A1816]">
            <h4 className="text-sm font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
              Estrutura JSON Esperada
            </h4>
            <pre className="font-mono-ref mt-2 overflow-x-auto text-[11px] leading-relaxed text-[#44403C] dark:text-stone-300">
{`{
  "book": {
    "id": "salmos",
    "name": "Salmos",
    "originalName": "תְּהִלִּים",
    "testament": "AT",
    "language": "hebraico",
    "direction": "rtl"
  },
  "chapter": {
    "chapter": 100,
    "title": "Exortação ao Louvor",
    "verses": [{
      "num": 1,
      "almeida": "Celebrai com júbilo...",
      "words": [{
        "orig": "יְהוָה",
        "translit": "Adonái",
        "lit": "SENHOR",
        "strong": "H3068",
        "morph": "N-ms"
      }]
    }]
  }
}`}
            </pre>
          </div>

          {noteCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-stone-400">
              <span>{noteCount} nota(s) guardada(s) neste dispositivo</span>
              {!confirmResetNotes ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetNotes(true)}
                  className="min-h-[36px] cursor-pointer text-red-700 hover:underline dark:text-red-400"
                >
                  Apagar todas as notas
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllNotes();
                      setConfirmResetNotes(false);
                      setFeedback({ type: 'ok', text: 'Todas as notas pessoais foram removidas.' });
                    }}
                    className="min-h-[36px] cursor-pointer font-semibold text-red-700 hover:underline dark:text-red-400"
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetNotes(false)}
                    className="min-h-[36px] cursor-pointer hover:underline"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
