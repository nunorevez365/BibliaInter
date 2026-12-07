import { useRef, useState } from 'react';
import type { AppPreferences, Book, StudyNotesMap } from '../types/bible';
import { SAMPLE_CHAPTER_TEMPLATE } from '../data/defaultBooks';
import {
  buildBackupPayload,
  downloadTextFile,
  parseImportJson,
} from '../utils/storage';
import { generateStandaloneHtml } from '../utils/standaloneExport';
import { DownloadIcon, UploadIcon } from './Icons';

interface DataManagerViewProps {
  allBooks: Book[];
  customBooks: Book[];
  notes: StudyNotesMap;
  preferences: AppPreferences;
  onImportData: (books: Book[], notes: StudyNotesMap, prefs?: AppPreferences) => void;
  onRemoveCustomBook: (bookId: string) => void;
  onClearAllNotes: () => void;
}

export function DataManagerView({
  allBooks,
  customBooks,
  notes,
  preferences,
  onImportData,
  onRemoveCustomBook,
  onClearAllNotes,
}: DataManagerViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pasteJson, setPasteJson] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmResetNotes, setConfirmResetNotes] = useState(false);

  const totalChapters = allBooks.reduce((sum, b) => sum + b.chapters.length, 0);
  const totalVerses = allBooks.reduce(
    (sum, b) => sum + b.chapters.reduce((s, c) => s + c.verses.length, 0),
    0
  );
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
      'modelo-capitulo-salmo23.json',
      JSON.stringify(SAMPLE_CHAPTER_TEMPLATE, null, 2),
      'application/json;charset=utf-8'
    );
    setFeedback({
      type: 'ok',
      text: 'Modelo de capítulo (Salmo 23 em hebraico) descarregado. Use este formato para adicionar outros livros.',
    });
  }

  function handleLoadSampleIntoApp() {
    try {
      const result = parseImportJson(JSON.stringify(SAMPLE_CHAPTER_TEMPLATE));
      onImportData(result.books, result.notes);
      setFeedback({
        type: 'ok',
        text: 'Exemplo carregado: Salmos 23 (Hebraico) adicionado à sua biblioteca local e guardado em localStorage.',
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
    <section className="mx-auto max-w-[1160px] px-5 py-8">
      <div className="border-b border-[#DFD8CC] pb-6 dark:border-[#2E2B27]">
        <p className="text-xs text-[#57534E] dark:text-stone-400">
          Armazenamento 100% Local · {allBooks.length} livros · {totalChapters} capítulos · {totalVerses} versículos · {noteCount} notas guardadas
        </p>
        <h1 className="font-editorial mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2EFE9]">
          Importação, Backup e Ficheiro Único Offline
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#57534E] dark:text-stone-400">
          Todos os capítulos importados e notas pessoais permanecem exclusivamente no seu navegador (localStorage). Exporte cópias de segurança em JSON ou descarregue a aplicação inteira num único ficheiro HTML autónomo para pen USB.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mt-6 rounded-md border px-4 py-3 text-sm ${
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

      {/* Primary Actions Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Export Backup */}
        <div className="flex flex-col justify-between rounded-md border border-[#DFD8CC] bg-white p-5 dark:border-[#2E2B27] dark:bg-[#161412]">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
              01. Exportar Backup (.json)
            </h2>
            <p className="mt-2 text-sm text-[#57534E] dark:text-stone-400">
              Guarda todas as suas notas pessoais, preferências de leitura e livros adicionais num ficheiro portátil para cópia de segurança em disco ou pen USB.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportBackup}
            className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#34302C] dark:border-[#F2EFE9] dark:bg-[#F2EFE9] dark:text-[#11100F] dark:hover:bg-[#DED8CE]"
          >
            <DownloadIcon className="h-4 w-4" />
            <span className="whitespace-nowrap">Exportar Backup (.json)</span>
          </button>
        </div>

        {/* Import JSON */}
        <div className="flex flex-col justify-between rounded-md border border-[#DFD8CC] bg-white p-5 dark:border-[#2E2B27] dark:bg-[#161412]">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
              02. Importar Dados (.json)
            </h2>
            <p className="mt-2 text-sm text-[#57534E] dark:text-stone-400">
              Carregue um backup anterior ou novos livros/capítulos bíblicos em formato JSON. Os dados são fundidos automaticamente na biblioteca local.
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
              className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#1E3A8A] bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#172E6E] dark:border-blue-400 dark:bg-blue-700 dark:hover:bg-blue-600"
            >
              <UploadIcon className="h-4 w-4" />
              <span className="whitespace-nowrap">Importar Ficheiro (.json)</span>
            </button>
          </div>
        </div>

        {/* Standalone Single-File HTML Export */}
        <div className="flex flex-col justify-between rounded-md border border-[#DFD8CC] bg-white p-5 dark:border-[#2E2B27] dark:bg-[#161412]">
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
            className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[#DFD8CC] bg-[#F4EFE6] px-4 py-2 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#EAE2D6] dark:border-[#34302B] dark:bg-[#221F1C] dark:text-[#F2EFE9] dark:hover:bg-[#2D2A26]"
          >
            <DownloadIcon className="h-4 w-4" />
            <span className="whitespace-nowrap">Descarregar HTML Autónomo</span>
          </button>
        </div>
      </div>

      {/* Paste JSON & Schema Guide */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="font-editorial text-xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
            Colar Capítulo ou Livro diretamente em JSON
          </h3>
          <p className="mt-1 text-sm text-[#57534E] dark:text-stone-400">
            Cole um objeto de capítulo, livro completo ou backup JSON abaixo para adicioná-lo de imediato ao armazenamento local.
          </p>
          <textarea
            rows={9}
            value={pasteJson}
            onChange={(e) => setPasteJson(e.target.value)}
            placeholder='{"book": {"id": "salmos", "name": "Salmos", "testament": "AT", "language": "hebraico", "direction": "rtl"}, "chapter": {"chapter": 23, "verses": [...]}}'
            className="font-mono-ref mt-3 w-full rounded-md border border-[#DFD8CC] bg-white p-3 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none dark:border-[#2E2B27] dark:bg-[#161412] dark:text-[#F2EFE9]"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!pasteJson.trim()}
              onClick={() => processJsonText(pasteJson)}
              className="cursor-pointer rounded-md border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#34302C] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#F2EFE9] dark:bg-[#F2EFE9] dark:text-[#11100F]"
            >
              Validar e Guardar Capítulo
            </button>
            <button
              type="button"
              onClick={handleLoadSampleIntoApp}
              className="cursor-pointer rounded-md border border-[#DFD8CC] bg-[#F4EFE6] px-4 py-2 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#EAE2D6] dark:border-[#2E2B27] dark:bg-[#1A1816] dark:text-stone-200 dark:hover:bg-[#262320]"
            >
              Testar com Exemplo (Salmo 23:1)
            </button>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="cursor-pointer text-sm font-medium text-[#1E3A8A] underline-offset-2 hover:underline dark:text-blue-300"
            >
              Descarregar modelo JSON
            </button>
          </div>
        </div>

        {/* Installed Custom Books & Local Notes Management */}
        <div className="lg:col-span-5">
          <h3 className="font-editorial text-xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
            Livros na Biblioteca Local
          </h3>
          <div className="mt-3 divide-y divide-[#EBE5DA] rounded-md border border-[#DFD8CC] bg-white dark:divide-[#262320] dark:border-[#2E2B27] dark:bg-[#161412]">
            {allBooks.map((book) => (
              <div key={book.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <div>
                  <div className="font-medium text-[#1C1917] dark:text-[#F2EFE9]">
                    {book.name}
                    <span className="ml-2 text-xs text-[#57534E] dark:text-stone-400">
                      {book.testament} · {book.language === 'grego' ? 'LTR' : 'RTL'}
                    </span>
                  </div>
                  <div className="text-xs text-[#57534E] dark:text-stone-400">
                    Capítulos: {book.chapters.map((c) => c.chapter).join(', ')}
                    {book.isCustom ? ' · Importado pelo utilizador' : ' · Base embutida'}
                  </div>
                </div>
                {book.isCustom && (
                  <button
                    type="button"
                    onClick={() => onRemoveCustomBook(book.id)}
                    className="cursor-pointer text-xs text-red-700 hover:underline dark:text-red-400"
                  >
                    Remover
                  </button>
                )}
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
    "chapter": 23,
    "title": "O Senhor é o meu Pastor",
    "verses": [{
      "num": 1,
      "almeida": "O Senhor é o meu pastor...",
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
            <div className="mt-4 flex items-center justify-between text-xs text-[#57534E] dark:text-stone-400">
              <span>{noteCount} nota(s) guardada(s) neste navegador</span>
              {!confirmResetNotes ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetNotes(true)}
                  className="cursor-pointer text-red-700 hover:underline dark:text-red-400"
                >
                  Apagar todas as notas
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllNotes();
                      setConfirmResetNotes(false);
                      setFeedback({ type: 'ok', text: 'Todas as notas pessoais foram removidas.' });
                    }}
                    className="cursor-pointer font-semibold text-red-700 hover:underline dark:text-red-400"
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetNotes(false)}
                    className="cursor-pointer hover:underline"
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
