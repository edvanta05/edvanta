/** LaTeX → MathML (temml). Se carga solo donde hay ecuaciones; no necesita JavaScript para verse. */
import temml from 'temml';
import { esc } from './html.js';

export function formulaMathML(latex) {
  try {
    return temml.renderToString(String(latex || ''), { displayMode: true, throwOnError: true, trust: false, maxExpand: 200, maxSize: [20, 40] });
  } catch (e) {
    return `<p class="sd-error">No se pudo leer la fórmula: ${esc(String(e.message).slice(0, 160))}</p><code>${esc(latex)}</code>`;
  }
}
