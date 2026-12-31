#!/usr/bin/env node
/**
 * Documento para que Karla lea y apruebe los textos curados que esperan
 * revisión: el texto completo de cada página, qué se corrigió, y cada
 * afirmación al lado de la frase literal de su fuente.
 *
 *   node scripts/revision-de-curadas.mjs                 escribe seo/calidad/revision.html
 *   node scripts/revision-de-curadas.mjs --comunidades   las señales de alarma: revision-comunidades.html
 *
 * Solo entran las que pasan scripts/verificar-evidencia.mjs: no se pide una
 * lectura sobre un texto cuyas citas no se encontraron.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getEnfermedad } from '../src/data/enfermedades.js';
import { titulosDe } from '../src/lib/enfermedades/texto.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(RAIZ, 'seo', 'calidad', 'evidencia');
const TIPO = { guia: 'Guía clínica', 'ficha-tecnica': 'Ficha técnica', 'revision-sistematica': 'Revisión sistemática', norma: 'Norma', ensayo: 'Ensayo clínico', agencia: 'Agencia de salud', cohorte: 'Estudio observacional', revision: 'Revisión', otro: 'Otro' };
const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rico = (t, s) => esc(t)
  .replace(/\[(\d{1,2})\](?!\()/g, `<sup><a href="#${s}-f$1">[$1]</a></sup>`)
  .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="https://edvanta.co$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|\s)\*([^*\s][^*]*)\*/g, '$1<em>$2</em>').replace(/`([^`]+)`/g, '<code>$1</code>');

function mdAHtml(md, s) {
  const out = []; let lista = null; let tabla = null;
  const cerrar = () => { if (lista) out.push(`</${lista}>`); if (tabla) out.push('</tbody></table></div>'); lista = null; tabla = null; };
  for (const l of md.split('\n')) {
    if (/^\s*$/.test(l)) { cerrar(); continue; }
    const h = l.match(/^(#{2,4})\s+(.*)/);
    if (h) { cerrar(); out.push(`<h${h[1].length + 1}>${rico(h[2], s)}</h${h[1].length + 1}>`); continue; }
    if (/^\s*\|/.test(l)) {
      const c = l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
      if (c.every((x) => /^:?-+:?$/.test(x))) continue;
      if (!tabla) { cerrar(); tabla = true; out.push(`<div class="t"><table><thead><tr>${c.map((x) => `<th>${rico(x, s)}</th>`).join('')}</tr></thead><tbody>`); } else out.push(`<tr>${c.map((x) => `<td>${rico(x, s)}</td>`).join('')}</tr>`);
      continue;
    }
    const v = l.match(/^\s*(?:([-*])|\d+\.)\s+(.*)/);
    if (v) { const tipo = v[1] ? 'ul' : 'ol'; if (lista !== tipo) { cerrar(); lista = tipo; out.push(`<${tipo}>`); } out.push(`<li>${rico(v[2].replace(/^\[ \]\s*/, ''), s)}</li>`); continue; }
    cerrar(); out.push(`<p>${rico(l.replace(/^>\s?/, ''), s)}</p>`);
  }
  cerrar(); return out.join('');
}
const P = (t, s) => (t ? `<p>${rico(t, s)}</p>` : '');
const L = (v, s) => (v?.length ? `<ul>${v.map((x) => `<li>${rico(x, s)}</li>`).join('')}</ul>` : '');

const COMUNIDADES = process.argv.includes('--comunidades');
const SALIDA = COMUNIDADES ? 'revision-comunidades.html' : 'revision.html';
const paginas = [];
for (const f of readdirSync(DIR).filter((x) => x.endsWith('.json'))) {
  const slug = f.slice(0, -5);
  const exp = JSON.parse(readFileSync(path.join(DIR, f), 'utf8'));
  if (Boolean(exp.modulo) !== COMUNIDADES) continue;
  let linea; try { linea = execFileSync('node', [path.join(RAIZ, 'scripts', 'verificar-evidencia.mjs'), slug], { encoding: 'utf8' }).split('\n')[0]; } catch (e) { console.log(`✗ ${slug} no pasa la verificación: queda fuera del documento`); continue; }
  const [, puntaje, halladas] = linea.match(/: (\d+)\/100 · (\d+\/\d+)/);
  let titulo; let cuerpo; let cambios; let fuentes;
  if (exp.pagina) {
    const md = readFileSync(path.join(RAIZ, exp.pagina), 'utf8');
    const [antes, despues] = md.split(/\n## (?:Fuentes|Referencias)\s*\n/);
    fuentes = [...despues.matchAll(/^\d+\.\s+(.+)$/gm)].map((m) => m[1].replace(/https?:\/\/\S+/, '').trim());
    cuerpo = mdAHtml(antes, slug); cambios = exp.cambios || [];
    const { getArticulo } = await import('../src/data/articulos.js');
    titulo = getArticulo(slug)?.title || slug;
  } else if (exp.modulo) {
    const c = (await import(pathToFileURL(path.join(RAIZ, exp.modulo)).href)).default;
    const { comunidadDeSlug } = await import('../src/data/comunidadesSalud.js');
    titulo = `Comunidad: ${comunidadDeSlug(c.slug).nombre}`; cambios = c.cambios; fuentes = c.fuentes.map((x) => x.texto);
    const h = c.herramienta;
    cuerpo = `<h3>Ve a urgencias o llama a la línea 123</h3>${L(c.alarma.urgencias, slug)}<h3>Llama hoy a tu equipo de salud</h3>${L(c.alarma.hoy, slug)}<h3>Lo que no es</h3>${P(c.noEs, slug)}${h ? `<h3>Herramienta: ${esc(h.titulo || comunidadDeSlug(c.slug).herramienta.titulo)}</h3>${L((h.items || []).map((x) => (typeof x === 'string' ? x : Object.values(x).flat().filter((y) => typeof y === 'string').join(' · '))), slug)}${P(h.nota, slug)}` : ''}`;
  } else {
    const c = (await import(pathToFileURL(path.join(RAIZ, 'src', 'data', 'enfermedadesCuradas', `${slug}.js`)).href)).default;
    const base = getEnfermedad(slug); const t = titulosDe(c); const i = c.intro;
    const sec = (h, x) => (x ? `<h3>${esc(h)}</h3>${x}` : '');
    titulo = base.name; cambios = c.cambios; fuentes = c.fuentes.map((x) => x.texto);
    cuerpo = [P(c.heroText, slug), sec('En breve', L(c.enBreve, slug)), sec('Definición', P(i.what, slug)), sec(t.causes, L(i.causes, slug)), sec(t.symptoms, L(i.symptoms, slug)), sec('Cuándo buscar atención médica', L(i.alarm, slug)), sec(t.diagnosis, P(i.diagnosis, slug)), sec(t.treatment, P(i.treatment, slug)), sec(t.followUp, P(i.followUp, slug)),
      ...(c.extra || []).map((x) => sec(x.titulo, (x.parrafos || []).map((p) => P(p, slug)).join('') + L(x.puntos, slug) + (x.tabla ? `<div class="t"><table><thead><tr>${x.tabla.columnas.map((k) => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${x.tabla.filas.map((r) => `<tr>${r.map((k) => `<td>${rico(k, slug)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''))),
      sec(t.commonMistakes, L(i.commonMistakes, slug)), sec('Qué puedes aprender a gestionar', P(i.patientRole, slug)),
      '<h3>Preguntas frecuentes</h3>', ...c.faqs.map((q) => `<h4>${esc(q.q)}</h4>${P(q.a, slug)}`)].join('');
  }
  paginas.push({ slug, ruta: exp.ruta || `/enfermedades/${slug}`, titulo, cuerpo, cambios, fuentes, exp, puntaje, halladas });
}
const limpio = (t) => t.replace(/\s*\[\d{1,2}\](?!\()/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').replace(/^\||\|$/g, '').replace(/\s*\|\s*/g, ' · ').trim();
const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Revisión clínica: ${paginas.length} ${COMUNIDADES ? 'comunidades de pacientes' : 'páginas de salud'}</title>
<style>
:root{color-scheme:light;--tinta:#1b1a2b;--suave:#5d5b70;--linea:#dcd9e8;--fondo:#fff;--caja:#f5f3fb;--acento:#4b2fa0;--ojo:#fff6e3;--ojo-l:#e3b341}
*{box-sizing:border-box}body{margin:0;overflow-wrap:anywhere;background:var(--fondo);color:var(--tinta);font:17px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
.w{max-width:820px;margin:0 auto;padding:40px 20px 90px}h1{font-size:32px;line-height:1.2;margin:0 0 12px}h2{font-size:27px;line-height:1.25;margin:0 0 6px}h3{font-size:19px;margin:28px 0 8px}h4{font-size:17px;margin:20px 0 4px}h5{font-size:16px;margin:16px 0 4px}
p{margin:0 0 12px}ul,ol{margin:0 0 12px;padding-left:22px}li{margin-bottom:6px}a{color:var(--acento)}sup{line-height:0;font-size:12px}sup a{text-decoration:none}
.suave{color:var(--suave);font-size:15px}.indice{width:100%}article{border-top:3px solid var(--tinta);margin-top:64px;padding-top:28px}
.t{overflow-x:auto;margin:12px 0 18px}table{border-collapse:collapse;width:100%;font-size:15px;line-height:1.45}th,td{overflow-wrap:normal;text-align:left;vertical-align:top;padding:9px 12px 9px 0;border-bottom:1px solid var(--linea)}th{font-size:14px}
.cambios{background:var(--ojo);border-left:4px solid var(--ojo-l);padding:16px 20px;margin:20px 0}.cambios h3{margin-top:0}.duda{background:var(--caja);padding:16px 20px;margin:20px 0}.duda h3{margin-top:0}
details{border:1px solid var(--linea);border-radius:8px;padding:12px 16px;margin:18px 0}summary{cursor:pointer;font-weight:600}q{quotes:"«" "»"}.lit{color:var(--suave)}
@media(max-width:600px){body{font-size:16px}h1{font-size:26px}h2{font-size:23px}}
@media print{details{border:0}article{break-before:page}}
</style></head><body><div class="w">
<h1>Revisión clínica: ${paginas.length} ${COMUNIDADES ? 'comunidades de pacientes' : 'páginas de salud'}</h1>
<p>Cada página se escribió con guías, fichas técnicas y estudios leídos el 29 de diciembre de 2026. Un programa buscó cada cita literal en su fuente. Otro lector comparó el texto con las fuentes en dos pasadas, y se corrigió lo que encontró. Falta tu lectura: ninguna está publicada.</p>
<p>Empieza por el recuadro amarillo de cada página: es lo que cambia frente a lo que hoy ve la gente. Para comprobar una frase, abre «De dónde sale cada dato» al final de la página.</p>
<div class="t"><table class="indice"><thead><tr><th>Página</th><th>Correcciones</th><th>Para tu criterio</th><th>Citas halladas</th><th>Puntaje</th></tr></thead><tbody>${paginas.map((p) => `<tr><td><a href="#${p.slug}">${esc(p.titulo)}</a></td><td>${p.cambios.length}</td><td>${p.exp.discrepancias?.length || 0}</td><td>${p.halladas}</td><td>${p.puntaje}</td></tr>`).join('')}</tbody></table></div>
${paginas.map((p) => `<article id="${p.slug}"><h2>${esc(p.titulo)}</h2><p class="suave">edvanta.co${p.ruta} · ${p.fuentes.length} fuentes · ${p.halladas} citas halladas</p>
<div class="cambios"><h3>Qué cambia frente a lo publicado</h3>${L(p.cambios, p.slug)}</div>
${p.exp.discrepancias?.length ? `<div class="duda"><h3>Para tu criterio</h3>${L(p.exp.discrepancias, p.slug)}</div>` : ''}
${p.cuerpo}
<h3>Fuentes</h3><ol>${p.fuentes.map((f, i) => `<li id="${p.slug}-f${i + 1}">${rico(f, p.slug)} <a href="${esc(p.exp.fuentes[i].url)}">Ver la fuente</a> <span class="suave">(${TIPO[p.exp.fuentes[i].tipo]}, ${p.exp.fuentes[i].anio})</span></li>`).join('')}</ol>
<details><summary>De dónde sale cada dato (${p.exp.afirmaciones.length})</summary><div class="t"><table><thead><tr><th>Lo que dice la página</th><th>Lo que dice la fuente</th></tr></thead><tbody>${p.exp.afirmaciones.map((a) => `<tr><td>${esc(limpio(a.texto))}</td><td><span class="lit"><q>${esc(a.cita)}</q></span> <a href="${esc(p.exp.fuentes.find((f) => f.id === a.fuente).url)}">[${a.fuente}]</a></td></tr>`).join('')}</tbody></table></div></details></article>`).join('\n')}
</div></body></html>`;
writeFileSync(path.join(RAIZ, 'seo', 'calidad', SALIDA), html);
console.log(`seo/calidad/${SALIDA}: ${paginas.length} páginas, ${paginas.reduce((n, p) => n + p.cambios.length, 0)} correcciones, ${paginas.reduce((n, p) => n + p.exp.afirmaciones.length, 0)} afirmaciones con su cita.`);
