/**
 * Código escondido en cualquier campo de cualquier bloque: nada ejecutable
 * llega al HTML que leen estudiantes y visitantes.
 */
import sanitizeHtml from 'sanitize-html';
import { describe, expect, it } from 'vitest';
import { apoyoDeClase, htmlDeApoyo } from '../lib/clase-publica.js';
import { FORMATOS } from '../lib/aula/studio/formatos.js';
import { BLOQUES, datosNuevos } from '../lib/estudio/bloques.js';
import { htmlDeDocumento } from '../lib/estudio/html.js';
import { formulaMathML } from '../lib/estudio/formula.js';

const CARGAS = [
  '<img src=x onerror=alert(1)>', '<script>alert(1)</script>', '"><svg onload=alert(1)>', 'javascript:alert(1)', ' JaVaScRiPt:alert(1)', 'java\tscript:alert(1)',
  '<a href="javascript:alert(1)">x</a>', '<iframe srcdoc="<script>1</script>"></iframe>', '\\href{javascript:alert(1)}{x}', 'data:text/html,<script>1</script>', '" onmouseover="alert(1)', '<noscript><p title="</noscript><img src=x onerror=alert(1)>">',
];
const llenar = (v, m) => (typeof v === 'string' ? m : Array.isArray(v) ? v.map((x) => llenar(x, m)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, llenar(x, m)])) : v);

/** Lo peligroso que queda en un HTML, leído etiqueta por etiqueta. */
function peligros(html) {
  const mal = [];
  sanitizeHtml(html, {
    allowedTags: false, allowedAttributes: false, allowVulnerableTags: true,
    transformTags: {
      '*': (tag, attribs) => {
        if (['script', 'object', 'embed', 'noscript'].includes(tag)) mal.push(tag);
        for (const [k, v] of Object.entries(attribs)) {
          // eslint-disable-next-line no-control-regex
          const plano = String(v).replace(/[\u0000-\u0020]/g, '');
          if (/^on/i.test(k) || k === 'srcdoc' || (/^(href|src|action|formaction|xlink:href)$/i.test(k) && /^(javascript|vbscript|data:text)/i.test(plano))) mal.push(`${tag} ${k}=${v}`);
        }
        return { tagName: tag, attribs };
      },
    },
  });
  return mal;
}

describe('HTML seguro en todos los bloques', () => {
  it('la prueba reconoce el código peligroso', () => {
    for (const h of ['<script>1</script>', '<img src=x onerror=a>', '<a href=" javascript:a">x</a>', '<iframe srcdoc="x"></iframe>']) expect(peligros(h), h).not.toEqual([]);
  });

  it.each(Object.keys(BLOQUES))('%s', (tipo) => {
    for (const carga of CARGAS) {
      const doc = FORMATOS.documento.leer({ v: 1, resumen: carga, portada: { src: carga, alt: carga }, revisorUrl: carga, relacionados: [{ titulo: carga, url: carga }], bloques: [{ id: 'a', tipo, datos: llenar(datosNuevos(tipo), carga) }] });
      const html = htmlDeDocumento(doc, { medio: (x) => x, formula: formulaMathML, referencias: [{ id: 1, cita: carga, url: carga }] });
      expect(peligros(html), carga).toEqual([]);
      for (const u of [doc.portada?.src, doc.revisorUrl, ...doc.relacionados.map((r) => r.url)]) expect(String(u || '')).not.toMatch(/^\s*(java\s*script|data:text)/i);
    }
  });
});

describe('la clase abierta sin sesión', () => {
  it('muestra los bloques de Studio en su HTML', () => {
    const datos = datosNuevos('flujo'); datos.titulo = 'Ruta de una queja'; datos.nodos[0].texto = 'Recibir'; datos.nodos[1].texto = 'Investigar';
    const apoyo = apoyoDeClase([{ type: 'documento', data: { v: 1, bloques: [{ id: 'a', tipo: 'flujo', datos }] } }]);
    expect(apoyo).toHaveLength(1);
    expect(htmlDeApoyo(apoyo)).toMatch(/Ruta de una queja[\s\S]*Investigar/);
  });
});
