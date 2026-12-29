/** Descargar un documento de Studio como página HTML suelta o como JSON (que se puede volver a importar). */
import css from '../../styles/studio-documento.css?raw';
import { esc, htmlDeDocumento } from '../../../api/lib/estudio/html.js';
import { urlDeMedioPublico } from '../api';

const absoluta = (src) => { const u = urlDeMedioPublico(src); try { return new URL(u, window.location.origin).href; } catch { return u; } };
export async function paginaHtml({ titulo, doc, referencias }) {
  const conFormula = doc.bloques.some((b) => b.tipo === 'formula');
  const formula = conFormula ? (await import('../../../api/lib/estudio/formula.js')).formulaMathML : undefined;
  const cuerpo = htmlDeDocumento(doc, { medio: absoluta, referencias, ...(formula ? { formula } : {}) });
  return `<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${esc(titulo)}</title>\n<style>\nbody { margin: 0 auto; max-width: 48rem; padding: 2.5rem 1.25rem; font-family: Inter, system-ui, sans-serif; }\nh1 { font-size: 2.1rem; line-height: 1.15; color: #082E86; }\n${css}\n</style>\n</head>\n<body>\n<h1>${esc(titulo)}</h1>\n${doc.resumen ? `<p>${esc(doc.resumen)}</p>\n` : ''}${cuerpo}\n</body>\n</html>\n`;
}
export function descargar(nombre, contenido, tipo) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([contenido], { type: `${tipo};charset=utf-8` }));
  a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
