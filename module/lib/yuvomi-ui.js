/**
 * Seitenkopf und Rueckmeldung ohne Yuvomis interne Dateien
 *
 * Seit Yuvomi 2.88 duerfen Module nur noch /api.js, /i18n.js und
 * /utils/html.js importieren (MODULES.md, "Client Entry"); /utils/page-layout.js
 * und /utils/toast-show.js liegen im Buendel und haben keine Adresse mehr. Ein
 * Import davon laesst das Modul gar nicht erst laden. Das Markup hier ist das
 * aus MODULES.md, gleich dem, was page-layout.js erzeugte; die Rueckmeldung geht
 * an window.yuvomi.showToast, die Toast-Flaeche der App, und hat einen eigenen
 * schlichten Ersatz, falls eine Yuvomi-Version sie nicht mehr anbietet.
 */
import { esc } from '/utils/html.js';

/**
 * Kopf und Koerper einer Modulseite. `title` wird hier escaped, `actions` und
 * `content` sind fertiges Markup des Aufrufers.
 */
export function pageMarkup({ title, actions = '', bodyClass = '', content = '', wrap = false }) {
  const toolbar = ['page-toolbar', wrap && 'page-toolbar--wrap', 'page-toolbar--narrow'].filter(Boolean).join(' ');
  const body = ['app-page__body', bodyClass].filter(Boolean).join(' ');
  return `<div class="${toolbar}">\n<h1 class="page-toolbar__title">${esc(title)}</h1>\n`
    + (actions ? `<div class="page-toolbar__actions">\n${actions}\n</div>\n` : '')
    + `</div>\n<div class="${body}">\n<section class="page-section page-measure">\n${content}\n</section>\n</div>`;
}

/** Wie Yuvomis showToast(message, type, duration, onUndo); type: default|success|danger|warning. */
export function showToast(message, type = 'default', duration = 3000, onUndo = null) {
  const appToast = globalThis.window?.yuvomi?.showToast;
  if (typeof appToast === 'function') {
    try {
      appToast(message, type, duration, onUndo);
      return;
    } catch { /* unten der Ersatz */ }
  }
  fallbackToast(message, type, duration);
}

function fallbackToast(message, type, duration) {
  if (typeof document === 'undefined') return;
  const alarm = type === 'danger' || type === 'warning';
  const el = document.createElement('div');
  el.className = `toast${type !== 'default' ? ` toast--${type}` : ''}`;
  el.setAttribute('role', alarm ? 'alert' : 'status');
  el.textContent = message;
  Object.assign(el.style, {
    position: 'fixed', left: '50%', bottom: '24px', transform: 'translateX(-50%)', zIndex: '10000', maxWidth: 'calc(100vw - 32px)',
  });
  document.body.appendChild(el);
  setTimeout(() => el.remove(), Math.max(duration, 3000));
}
