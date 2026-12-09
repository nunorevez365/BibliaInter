import type { AppPreferences, Book, StudyNotesMap } from '../types/bible';

/**
 * Generates a 100% standalone, zero-dependency single-file HTML version
 * of the Offline Interlinear Bible Manual (CSS + JS + Embedded Books + Notes),
 * ready to be saved to disk or a USB stick and opened offline in any browser.
 */
export function generateStandaloneHtml(
  books: Book[],
  notes: StudyNotesMap,
  preferences: AppPreferences
): string {
  const safeBooksJson = JSON.stringify(books).replace(/<\//g, '<\\/');
  const safeNotesJson = JSON.stringify(notes).replace(/<\//g, '<\\/');
  const safePrefsJson = JSON.stringify(preferences).replace(/<\//g, '<\\/');

  return `<!DOCTYPE html>
<html lang="pt" class="${preferences.theme === 'dark' ? 'dark' : ''}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>Manual Interlinear Bíblico — Ficheiro Único Offline</title>
<style>
:root {
  --bg: #FBF9F5;
  --surface: #F4EFE6;
  --card: #FFFFFF;
  --ink: #1C1917;
  --muted: #57534E;
  --border: #DDD5C7;
  --accent-heb: #78350F;
  --accent-grk: #1E3A8A;
  --highlight: #FEF08A;
  --scale: ${preferences.fontScale};
  --font-serif: "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif;
  --font-ui: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-mono: "SFMono-Regular", ui-monospace, Menlo, Consolas, monospace;
  --font-heb: "SBL Hebrew", "Ezra SIL", "Frank Ruehl CLM", "David", "Times New Roman", serif;
  --font-grk: "SBL Greek", "Gentium Plus", "Palatino Linotype", Georgia, serif;
}
html.dark {
  --bg: #11100F;
  --surface: #1B1917;
  --card: #161412;
  --ink: #F3EFE8;
  --muted: #A8A29E;
  --border: #302C28;
  --accent-heb: #F59E0B;
  --accent-grk: #93C5FD;
  --highlight: #713F12;
}
* { box-sizing: border-box; }
html, body {
  overflow-x: clip;
  max-width: 100%;
}
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-ui);
  line-height: 1.5;
}
header {
  border-bottom: 1px solid var(--border);
  background: var(--bg);
  position: sticky;
  top: 0;
  z-index: 20;
  padding-top: env(safe-area-inset-top, 0px);
}
.header-inner, .toolbar-inner, main {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 16px;
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 12px;
  padding-bottom: 12px;
  flex-wrap: wrap;
}
.brand {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.toolbar {
  border-bottom: 1px solid var(--border);
  background: var(--surface);
  padding: 10px 0;
}
.toolbar-inner {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
select, input[type="search"], button {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--ink);
  border-radius: 6px;
  padding: 8px 11px;
  min-height: 40px;
  max-width: 100%;
}
input[type="search"] {
  flex: 1 1 200px;
  min-width: 150px;
}
button {
  cursor: pointer;
  white-space: nowrap;
}
button:hover { opacity: 0.88; }
button.primary {
  background: var(--ink);
  color: var(--bg);
  border-color: var(--ink);
  font-weight: 600;
}
.chapter-header {
  padding: 28px 0 18px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 16px;
}
.chapter-meta {
  font-size: 0.8rem;
  color: var(--muted);
  margin-bottom: 6px;
}
.chapter-title {
  font-family: var(--font-serif);
  font-size: 2rem;
  margin: 0;
  font-weight: 600;
}
.verse-block {
  padding: 18px 0;
  border-bottom: 1px solid var(--border);
  break-inside: avoid;
  page-break-inside: avoid;
}
.verse-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.verse-num {
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 1.05rem;
}
.words-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.word-card {
  border: 1px solid var(--border);
  background: var(--card);
  border-radius: 5px;
  padding: 8px 10px;
  min-width: 84px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  break-inside: avoid;
  page-break-inside: avoid;
}
.word-card.match {
  background: var(--highlight);
  border-color: var(--ink);
}
.word-orig {
  font-size: calc(1.38rem * var(--scale));
  font-weight: 600;
  line-height: 1.35;
}
.lang-heb { font-family: var(--font-heb); color: var(--accent-heb); }
.lang-grk { font-family: var(--font-grk); color: var(--accent-grk); }
.word-translit {
  font-size: calc(0.76rem * var(--scale));
  font-style: italic;
  color: var(--muted);
}
.word-lit {
  font-size: calc(0.86rem * var(--scale));
  font-weight: 600;
  margin-top: 2px;
}
.word-meta {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--muted);
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid var(--border);
}
.almeida {
  font-family: var(--font-serif);
  font-size: calc(0.98rem * var(--scale));
  color: var(--ink);
  background: var(--surface);
  padding: 10px 14px;
  border-radius: 5px;
  border: 1px solid var(--border);
}
.note-box {
  margin-top: 10px;
}
.note-box textarea {
  width: 100%;
  min-height: 64px;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: 5px;
  background: var(--card);
  color: var(--ink);
}
.note-display {
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--muted);
  padding-top: 6px;
  border-top: 1px dashed var(--border);
}
.status-msg {
  font-size: 0.82rem;
  color: var(--muted);
  padding: 8px 0;
}
@media print {
  @page { size: A4 portrait; margin: 15mm 14mm; }
  html, body, html.dark, html.dark body {
    background: #FFFFFF !important;
    color: #000000 !important;
    font-size: 10.5pt !important;
  }
  .no-print, header, .toolbar, .note-toggle, .note-editor { display: none !important; }
  main { max-width: 100%; padding: 0; }
  .verse-block { break-inside: avoid; page-break-inside: avoid; border-color: #BBBBBB; }
  .word-card { break-inside: avoid; page-break-inside: avoid; border: 0.5pt solid #BBBBBB; background: #FFFFFF !important; }
  .word-card * { color: #000000 !important; }
  .almeida { background: #FFFFFF !important; border: 0.5pt solid #CCCCCC; color: #000000 !important; }
  .note-display { color: #111111 !important; border-color: #666666; }
}
</style>
</head>
<body>
<header class="no-print">
  <div class="header-inner">
    <div class="brand">Manual Interlinear Bíblico</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      <button type="button" id="btnExport">Exportar Backup (.json)</button>
      <button type="button" id="btnImport">Importar Dados (.json)</button>
      <input type="file" id="fileImport" accept=".json,application/json" style="display:none" />
      <button type="button" class="primary" id="btnPrint">Imprimir Capítulo / Guardar PDF</button>
    </div>
  </div>
</header>

<section class="toolbar no-print">
  <div class="toolbar-inner">
    <select id="selBook" aria-label="Livro"></select>
    <select id="selChapter" aria-label="Capítulo"></select>
    <input type="search" id="inpSearch" placeholder="Pesquisar português, transliteração ou Strong (ex: H430, G3056)..." />
    <button type="button" id="btnFontDec" title="Diminuir letra">A−</button>
    <button type="button" id="btnFontInc" title="Aumentar letra">A+</button>
    <button type="button" id="btnTheme" title="Alternar claro/escuro">Claro / Escuro</button>
  </div>
</section>

<main>
  <div id="statusMsg" class="status-msg no-print"></div>
  <div id="chapterHeader" class="chapter-header"></div>
  <div id="versesContainer"></div>
</main>

<script>
(function() {
  const EMBEDDED_BOOKS = ${safeBooksJson};
  const EMBEDDED_NOTES = ${safeNotesJson};
  const EMBEDDED_PREFS = ${safePrefsJson};

  const K_BOOKS = 'mib_standalone_books_v1';
  const K_NOTES = 'mib_standalone_notes_v1';
  const K_PREFS = 'mib_standalone_prefs_v1';

  let customBooks = [];
  let notes = Object.assign({}, EMBEDDED_NOTES);
  let prefs = Object.assign({ theme: 'light', fontScale: 1 }, EMBEDDED_PREFS);

  try {
    const sb = localStorage.getItem(K_BOOKS);
    if (sb) customBooks = JSON.parse(sb);
    const sn = localStorage.getItem(K_NOTES);
    if (sn) notes = Object.assign({}, notes, JSON.parse(sn));
    const sp = localStorage.getItem(K_PREFS);
    if (sp) prefs = Object.assign({}, prefs, JSON.parse(sp));
  } catch (e) {}

  function getBooks() {
    const map = new Map();
    EMBEDDED_BOOKS.forEach(b => map.set(b.id, { ...b, chapters: b.chapters.slice() }));
    customBooks.forEach(cb => {
      if (!map.has(cb.id)) {
        map.set(cb.id, cb);
      } else {
        const ex = map.get(cb.id);
        const cmap = new Map();
        ex.chapters.forEach(c => cmap.set(c.chapter, c));
        cb.chapters.forEach(c => cmap.set(c.chapter, c));
        map.set(cb.id, { ...ex, chapters: Array.from(cmap.values()).sort((a,b) => a.chapter - b.chapter) });
      }
    });
    return Array.from(map.values());
  }

  function norm(s) {
    return (s || '').normalize('NFD').replace(/[\\u0300-\\u036f\\u0591-\\u05C7]/g, '').toLowerCase().trim();
  }

  let books = getBooks();
  let currentBookId = books[0] ? books[0].id : '';
  let currentChapterNum = books[0] && books[0].chapters[0] ? books[0].chapters[0].chapter : 1;
  let searchQuery = '';
  let openNoteKey = null;

  const selBook = document.getElementById('selBook');
  const selChapter = document.getElementById('selChapter');
  const inpSearch = document.getElementById('inpSearch');
  const chapterHeader = document.getElementById('chapterHeader');
  const versesContainer = document.getElementById('versesContainer');
  const statusMsg = document.getElementById('statusMsg');

  function applyPrefs() {
    document.documentElement.classList.toggle('dark', prefs.theme === 'dark');
    document.documentElement.style.setProperty('--scale', String(prefs.fontScale));
    try { localStorage.setItem(K_PREFS, JSON.stringify(prefs)); } catch (e) {}
  }

  function renderSelectors() {
    books = getBooks();
    selBook.innerHTML = '';
    books.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = b.name + ' (' + b.testament + ')';
      if (b.id === currentBookId) opt.selected = true;
      selBook.appendChild(opt);
    });
    const book = books.find(b => b.id === currentBookId) || books[0];
    if (!book) return;
    currentBookId = book.id;
    selChapter.innerHTML = '';
    book.chapters.forEach(c => {
      const opt = document.createElement('option');
      opt.value = String(c.chapter);
      opt.textContent = 'Capítulo ' + c.chapter;
      if (c.chapter === currentChapterNum) opt.selected = true;
      selChapter.appendChild(opt);
    });
    if (!book.chapters.some(c => c.chapter === currentChapterNum)) {
      currentChapterNum = book.chapters[0].chapter;
    }
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }

  function renderChapter() {
    const book = books.find(b => b.id === currentBookId);
    if (!book) return;
    const ch = book.chapters.find(c => c.chapter === currentChapterNum) || book.chapters[0];
    if (!ch) return;

    const langLabel = book.language === 'grego' ? 'Grego Koiné (LTR)' : 'Hebraico Massorético (RTL)';
    chapterHeader.innerHTML =
      '<div class="chapter-meta">' + esc(book.testament === 'AT' ? 'Antigo Testamento' : 'Novo Testamento') +
      ' · ' + esc(langLabel) + ' · ' + esc(book.originalName) + '</div>' +
      '<h1 class="chapter-title">' + esc(book.name) + ' ' + ch.chapter +
      (ch.title ? ' — ' + esc(ch.title) : '') + '</h1>';

    const q = norm(searchQuery);
    const filtered = ch.verses.filter(v => {
      if (!q) return true;
      if (norm(v.almeida).includes(q)) return true;
      return v.words.some(w => norm(w.lit).includes(q) || norm(w.translit).includes(q) || norm(w.strong).includes(q) || norm(w.orig).includes(q));
    });

    statusMsg.textContent = q ? ('Encontrados ' + filtered.length + ' de ' + ch.verses.length + ' versículos para "' + searchQuery + '".') : '';

    const langCls = book.language === 'grego' ? 'lang-grk' : 'lang-heb';
    versesContainer.innerHTML = filtered.map(v => {
      const nKey = book.id + ':' + ch.chapter + ':' + v.num;
      const savedNote = notes[nKey] || '';
      const wordsHtml = v.words.map(w => {
        const isMatch = q && (norm(w.lit).includes(q) || norm(w.translit).includes(q) || norm(w.strong).includes(q) || norm(w.orig).includes(q));
        return '<div class="word-card' + (isMatch ? ' match' : '') + '">' +
          '<div class="word-orig ' + langCls + '">' + esc(w.orig) + '</div>' +
          '<div class="word-translit">' + esc(w.translit) + '</div>' +
          '<div class="word-lit">' + esc(w.lit) + '</div>' +
          '<div class="word-meta">' + esc(w.strong) + ' · ' + esc(w.morph) + '</div>' +
        '</div>';
      }).join('');

      const noteEditor = openNoteKey === nKey
        ? '<div class="note-box note-editor no-print"><textarea data-nkey="' + esc(nKey) + '" placeholder="Escreva a sua nota de estudo...">' + esc(savedNote) + '</textarea></div>'
        : '';
      const notePrint = savedNote
        ? '<div class="note-display"><strong>Nota pessoal:</strong> ' + esc(savedNote) + '</div>'
        : '';

      return '<article class="verse-block">' +
        '<div class="verse-top">' +
          '<span class="verse-num">' + esc(book.name) + ' ' + ch.chapter + ':' + v.num + '</span>' +
          '<button type="button" class="note-toggle no-print" data-toggle="' + esc(nKey) + '">' + (savedNote ? 'Editar Nota' : '+ Nota') + '</button>' +
        '</div>' +
        '<div class="words-grid" dir="' + book.direction + '">' + wordsHtml + '</div>' +
        '<div class="almeida"><strong>Almeida:</strong> ' + esc(v.almeida) + '</div>' +
        notePrint +
        noteEditor +
      '</article>';
    }).join('');
  }

  versesContainer.addEventListener('click', e => {
    const btn = e.target.closest('[data-toggle]');
    if (!btn) return;
    const key = btn.getAttribute('data-toggle');
    openNoteKey = openNoteKey === key ? null : key;
    renderChapter();
  });

  versesContainer.addEventListener('input', e => {
    if (e.target.tagName !== 'TEXTAREA') return;
    const key = e.target.getAttribute('data-nkey');
    notes[key] = e.target.value;
    try { localStorage.setItem(K_NOTES, JSON.stringify(notes)); } catch (err) {}
  });

  selBook.addEventListener('change', () => {
    currentBookId = selBook.value;
    const b = books.find(x => x.id === currentBookId);
    currentChapterNum = b && b.chapters[0] ? b.chapters[0].chapter : 1;
    renderSelectors();
    renderChapter();
  });
  selChapter.addEventListener('change', () => {
    currentChapterNum = Number(selChapter.value);
    renderChapter();
  });
  inpSearch.addEventListener('input', () => {
    searchQuery = inpSearch.value;
    renderChapter();
  });
  document.getElementById('btnFontDec').addEventListener('click', () => {
    prefs.fontScale = Math.max(0.85, Number((prefs.fontScale - 0.1).toFixed(2)));
    applyPrefs();
  });
  document.getElementById('btnFontInc').addEventListener('click', () => {
    prefs.fontScale = Math.min(1.4, Number((prefs.fontScale + 0.1).toFixed(2)));
    applyPrefs();
  });
  document.getElementById('btnTheme').addEventListener('click', () => {
    prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
    applyPrefs();
  });
  document.getElementById('btnPrint').addEventListener('click', () => window.print());
  document.getElementById('btnExport').addEventListener('click', () => {
    const payload = { version: '1.0', exportedAt: new Date().toISOString(), customBooks, notes, preferences: prefs };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'biblia-interlinear-backup.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById('btnImport').addEventListener('click', () => document.getElementById('fileImport').click());
  document.getElementById('fileImport').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (data.notes) notes = Object.assign({}, notes, data.notes);
        if (Array.isArray(data.customBooks)) customBooks = customBooks.concat(data.customBooks);
        else if (data.book && data.chapter) customBooks.push({ ...data.book, chapters: [data.chapter] });
        else if (data.name && Array.isArray(data.chapters)) customBooks.push(data);
        localStorage.setItem(K_BOOKS, JSON.stringify(customBooks));
        localStorage.setItem(K_NOTES, JSON.stringify(notes));
        renderSelectors();
        renderChapter();
        statusMsg.textContent = 'Dados importados com sucesso para armazenamento local.';
      } catch (err) {
        statusMsg.textContent = 'Erro ao ler o ficheiro JSON: verifique a estrutura dos dados.';
      }
    };
    reader.readAsText(file);
  });

  applyPrefs();
  renderSelectors();
  renderChapter();
})();
</script>
</body>
</html>`;
}
