#!/usr/bin/env node
/**
 * Revisa el sitio construido (dist/): que toda página de salud traiga el
 * aviso, la línea de urgencias y quién responde, y que no diga nada que las
 * normas prohíben. Las reglas: src/lib/salud/normasPacientes.js.
 *
 *   npm run build && npm run auditar:pacientes
 *   npm run auditar:pacientes -- --informe    escribe seo/calidad/pacientes.md
 *
 * Sale con error si algo bloquea. Es la revisión de lo que lee Google; la
 * de lo que ve la persona es src/__tests__/normas-pacientes.test.jsx.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { articulos } from '../src/data/articulos.js';
import { GUIAS_VENTA } from '../src/data/guiasVenta.js';
import { BRASIL_GUIAS } from '../src/data/brasil.js';
import { EBOOKS } from '../src/data/ebooks/catalogo.js';
import { esContenidoDeSalud } from '../src/lib/seo/indexabilidad.js';
import { ELEMENTOS, NORMAS, PENDIENTES_DE_KARLA, REGLAS_DE_TEXTO, revisarTexto } from '../src/lib/salud/normasPacientes.js';
import { ebookEsDePacientes, guiaEsDePacientes, paginaDeSalud } from '../src/lib/salud/paginasDeSalud.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = process.env.DIST_DIR ? path.resolve(process.env.DIST_DIR) : path.join(RAIZ, 'dist');
if (!existsSync(DIST)) { console.error('No existe dist/: corre antes `npm run build`.'); process.exit(1); }

const porSlug = (lista) => new Map(lista.map((x) => [x.slug, x]));
const ARTICULOS = porSlug(articulos); const GUIAS = porSlug(GUIAS_VENTA); const LIBROS = porSlug(EBOOKS);
/** Los de tipo «datos» solo cuentan si son para pacientes o de salud. */
const leToca = (ruta, pagina) => {
  const slug = ruta.split('/').pop();
  if (pagina.tipo === 'articulo') return esContenidoDeSalud(ARTICULOS.get(slug) || {});
  if (pagina.tipo === 'guia' && ruta.startsWith('/guia/')) return guiaEsDePacientes(GUIAS.get(slug));
  if (ruta.startsWith('/br/guias/')) return Boolean(BRASIL_GUIAS.find((g) => g.slug === slug)?.paraPacientes);
  if (pagina.tipo === 'ebook') return ebookEsDePacientes(LIBROS.get(slug));
  return pagina.tipo !== 'aplicacion';
};
const texto = (html) => html.replace(/<(script|style|head|template)[\s\S]*?<\/\1>/g, ' ')
  .replace(/<\/?(p|li|h\d|a|section|div|ul|ol|td|tr|th|article|aside|nav|main|dt|dd|br)\b[^>]*>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'");

// dist trae cada página dos veces (x.html y x/index.html): se revisan las dos y se cuenta una.
const paginas = [];
const sumar = (p) => {
  const ya = paginas.find((x) => x.ruta === p.ruta);
  if (!ya) paginas.push(p);
  else if (p.faltan.length > ya.faltan.length || p.dichos.length > ya.dichos.length) Object.assign(ya, p);
};
for (const f of readdirSync(DIST, { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  const ruta = `/${f.replaceAll(path.sep, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')}`;
  const pagina = paginaDeSalud(ruta);
  if (!pagina || !leToca(ruta, pagina)) continue;
  const html = readFileSync(path.join(DIST, f), 'utf8');
  const t = texto(html);
  const enlaces = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  // Una entrada sin contenido propio (la de una redirección o una app) no es una página que se lea.
  if (!/<h1/.test(html)) continue;
  const portugues = ruta.startsWith('/br/');
  const faltan = Object.entries(ELEMENTOS)
    .filter(([id]) => (portugues ? ['educativo', 'urgencia'].includes(id) : pagina.tipo === 'landing' || pagina.tipo === 'comunidad' || id !== 'responsable'))
    .filter(([, e]) => !e.esta(t, enlaces)).map(([, e]) => e.nombre);
  // Las reglas de texto se aplican a lo que Edvanta promete; un artículo
  // científico habla de curación y de dosis citando a otros: ahí avisan.
  const suave = ['articulo', 'enfermedad', 'ficha'].includes(pagina.tipo);
  const dichos = revisarTexto(t).map((h) => (suave && h.gravedad === 'bloquea' ? { ...h, gravedad: 'avisa' } : h));
  sumar({ ruta, tipo: pagina.tipo, indexa: !/<meta name="robots" content="[^"]*noindex/.test(html), faltan, dichos });
}

const con = (g) => paginas.filter((p) => p.dichos.some((h) => h.gravedad === g));
const bloqueadas = paginas.filter((p) => p.faltan.length || p.dichos.some((h) => h.gravedad === 'bloquea'));
for (const p of bloqueadas.slice(0, 40)) {
  console.log(`✗ ${p.ruta}`);
  p.faltan.forEach((x) => console.log(`    falta: ${x}`));
  p.dichos.filter((h) => h.gravedad === 'bloquea').forEach((h) => console.log(`    ${h.porque} «…${h.contexto}…»`));
}
console.log(`${paginas.length} páginas de salud · ${bloqueadas.length} bloqueadas · ${con('pendiente').length} con frases que decide Karla · ${con('avisa').length} con avisos`);

if (process.argv.includes('--informe')) {
  const tipos = [...new Set(paginas.map((p) => p.tipo))];
  writeFileSync(path.join(RAIZ, 'seo', 'calidad', 'pacientes.md'), `# Páginas para pacientes frente a las normas

Generado por \`npm run auditar:pacientes -- --informe\` sobre el sitio construido. Reglas: \`src/lib/salud/normasPacientes.js\`.

| Tipo | Páginas | En Google | Cumplen | Con avisos |
|---|---|---|---|---|
${tipos.map((t) => { const l = paginas.filter((p) => p.tipo === t); return `| ${t} | ${l.length} | ${l.filter((p) => p.indexa).length} | ${l.filter((p) => !bloqueadas.includes(p)).length} | ${l.filter((p) => p.dichos.some((h) => h.gravedad === 'avisa')).length} |`; }).join('\n')}

## Lo que decide Karla

| Dónde | Qué dice | Qué falta |
|---|---|---|
${PENDIENTES_DE_KARLA.map((p) => `| ${p.donde} | «${p.frase}» | ${p.falta} |`).join('\n')}

## Lo que bloquea

${bloqueadas.length ? bloqueadas.map((p) => `- \`${p.ruta}\`: ${[...p.faltan.map((x) => `falta «${x}»`), ...p.dichos.filter((h) => h.gravedad === 'bloquea').map((h) => `${h.porque} «${h.frase}»`)].join('; ')}`).join('\n') : 'Nada.'}

## Para leer con calma

Frases de artículos, enfermedades y fichas que hablan de curar, revertir o tomar una dosis. Muchas son correctas porque citan un estudio o una ficha técnica. Se revisan cuando cada página pasa por su reescritura con fuentes.

${con('avisa').filter((p) => p.indexa).map((p) => `- \`${p.ruta}\`: ${[...new Set(p.dichos.filter((h) => h.gravedad === 'avisa').map((h) => `«${h.contexto}»`))].slice(0, 3).join(' · ')}`).join('\n')}

## Las reglas

| Regla | Por qué | Norma |
|---|---|---|
${REGLAS_DE_TEXTO.map((r) => `| ${r.id} | ${r.porque} | ${r.normas.map((n) => `[${NORMAS[n].nombre}](${NORMAS[n].url})`).join('; ')} |`).join('\n')}
`);
  console.log('Informe: seo/calidad/pacientes.md');
}
process.exit(bloqueadas.length ? 1 : 0);
