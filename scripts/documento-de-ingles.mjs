/**
 * La metodología de inglés y la Unidad 1, para revisar.
 *
 *   node scripts/documento-de-ingles.mjs [salida.pdf]
 *
 * Escribe docs/aula/METODOLOGIA-INGLES.md y, si se pide, el PDF. Todo sale de
 * contenido/idiomas/. Comprueba que cada clase esté completa y que cada cita
 * tenga su fuente.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as M from '../contenido/idiomas/metodologia.mjs';
import { CIERRE, CLASES, MOMENTOS, UNIDAD } from '../contenido/idiomas/ingles-a1-farmaceuticos/unidad-1.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// ── Comprobaciones ───────────────────────────────────────────
const fallas = [];
const todo = JSON.stringify([M.PRINCIPIOS, M.HORAS, M.NIVEL, M.NECESIDAD]);
const citadas = [...new Set([...todo.matchAll(/\[(\d+(?:,\d+)*)\]/g)].flatMap((m) => m[1].split(',').map(Number)))].sort((a, b) => a - b);
if (citadas.join() !== M.FUENTES.map((_, i) => i + 1).join()) fallas.push(`Citas y fuentes no coinciden: ${citadas}`);
if (MOMENTOS.reduce((s, m) => s + m.min, 0) !== 45) fallas.push('Los momentos no suman 45 minutos.');
for (const c of CLASES) {
  const pide = { dialogo: 6, preguntas: 3, frases: 5, guiada: 5, conversa: 5, vueltas: 3, repaso: 5, puedo: 2 };
  for (const [k, n] of Object.entries(pide)) if ((c[k]?.length || 0) < n) fallas.push(`Clase ${c.n}: ${k} tiene ${c[k]?.length || 0} de ${n}.`);
  if (c.n > 1 && !/^De la clase/.test(c.repaso.at(-1)[0])) fallas.push(`Clase ${c.n}: el repaso no trae nada de la anterior.`);
}
if (fallas.length) { console.error(fallas.join('\n')); process.exit(1); }

const PARTES = { escuchar: ['Escuchar y leer', '#1b7f86'], hablar: ['Hablar y escribir', '#1f4fa3'], lengua: ['Estudiar la lengua', '#6d4bb8'], fluidez: ['Ganar fluidez', '#a8480b'] };
const minutos = (p) => MOMENTOS.filter((m) => m.parte === p).reduce((s, m) => s + m.min, 0);
const QUE = {
  recuerda: 'Dice de memoria lo de la clase anterior e intenta lo de hoy antes de que se lo expliquen.',
  escucha: 'Oye una conversación del trabajo: una vez sin texto y otra con texto. Responde tres preguntas.',
  frases: 'Ve las cinco frases de la clase y una regla corta, comparada con el español.',
  sonido: 'Distingue dos sonidos parecidos, los repite y ve qué se le entendió.',
  guiada: 'Cinco ejercicios cortos. En cada error, la explicación.',
  conversa: 'La tutora virtual pregunta y la persona responde con sus datos. Corrige un error a la vez.',
  vueltas: 'La misma tarea tres veces: con apoyo, con pistas y sin ayuda.',
  otra: 'Una conversación nueva con las mismas frases, para comprobar que las entiende en otro lugar.',
};

// ── Markdown ─────────────────────────────────────────────────
const md = `<!-- Generado por scripts/documento-de-ingles.mjs desde contenido/idiomas/. No editar a mano. -->
# Metodología de los cursos de inglés

${M.IDEA}

Curso piloto: **Inglés A1 para químicos farmacéuticos**. La Unidad 1 está escrita en \`contenido/idiomas/ingles-a1-farmaceuticos/unidad-1.mjs\`.

## Qué dice la investigación y qué hacemos

| Principio | Qué dice la investigación | Qué hacemos |
|---|---|---|
${M.PRINCIPIOS.map((p) => `| **${p.titulo}** | ${p.dice} | ${p.hacemos} |`).join('\n')}

## La clase: ocho momentos, 45 minutos

| Momento | Min | Qué pasa | Suma a |
|---|---|---|---|
${MOMENTOS.map((m) => `| ${m.nombre} | ${m.min} | ${QUE[m.id]} | ${PARTES[m.parte][0]} |`).join('\n')}

Después: una tarea de unos 15 minutos y tres repasos de 5, a los días 1, 3 y 7. La sexta clase de cada unidad es de repaso y prueba.

## Lo que se puede prometer

${M.PROMESA.no}

${M.PROMESA.si.map(([t, x]) => `- **${t}.** ${x}`).join('\n')}

## Horas y nivel

${M.HORAS}

${M.NIVEL}

${M.NECESIDAD}

## Mapa del curso

${M.MAPA.map(([t, x], i) => `${i + 1}. **${t}.** ${x}`).join('\n')}

## Dudas abiertas

${M.DUDAS.map((d) => `- ${d}`).join('\n')}

## Fuentes

${M.FUENTES.map((f, i) => `${i + 1}. ${f.cita}${f.de ? ` ${f.de}.` : ''} ${f.url}`).join('\n')}
`;
mkdirSync(path.join(raiz, 'docs', 'aula'), { recursive: true });
writeFileSync(path.join(raiz, 'docs', 'aula', 'METODOLOGIA-INGLES.md'), md);

// ── PDF ──────────────────────────────────────────────────────
const salida = process.argv[2];
if (!salida) { console.log('docs/aula/METODOLOGIA-INGLES.md'); process.exit(0); }
const e = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const cit = (t) => e(t).replace(/ ?\[(\d+(?:,\d+)*)\]/g, '<sup>$1</sup>');
const fuente = (f) => `data:font/woff2;base64,${readFileSync(path.join(raiz, 'public', 'fuentes', f)).toString('base64')}`;
const logo = readFileSync(path.join(raiz, 'public', 'img', 'logo-edvanta.svg'), 'utf8');
const cara = `data:image/webp;base64,${readFileSync(path.join(raiz, 'public', 'img', 'avatares', 'megan-collins.webp')).toString('base64')}`;

const momento = (id, cuerpo) => { const m = MOMENTOS.find((x) => x.id === id); return `<section class="mo" style="--c:${PARTES[m.parte][1]}"><h4>${m.nombre}<span>${m.min} min</span></h4>${cuerpo}</section>`; };
const dialogo = (d) => `<div class="di">${d.map(([q, en, es]) => `<p><b>${e(q)}</b><span>${e(en)}${es ? `<i>${e(es)}</i>` : ''}</span></p>`).join('')}</div>`;
const lista = (x) => `<ol>${x.map((t) => `<li>${e(t)}</li>`).join('')}</ol>`;
const tabla = (cab, filas, clase = '') => `<table class="${clase}"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const clase = (c) => `<article class="clase">
<header><p>Unidad 1, clase ${c.n}</p><h2>${e(c.titulo)}</h2><h3>${e(c.es)}</h3></header>
<div class="puedo"><b>Al terminar puedo</b><ul>${c.puedo.map((p) => `<li>${e(p)}</li>`).join('')}</ul></div>
${momento('recuerda', `<p>${e(c.recuerda)}</p>`)}
${momento('escucha', `<p>${e(c.escena)}</p>${dialogo(c.dialogo)}${tabla(['Pregunta', 'Respuesta'], c.preguntas.map((p) => p.map(e)))}`)}
${momento('frases', `${tabla(['Frase', 'Español', 'Suena parecido a'], c.frases.map(([a, b, s]) => [`<strong>${e(a)}</strong>`, e(b), e(s)]))}<p class="cam"><b>Para cambiar una pieza:</b> ${e(c.cambia.join('; '))}.</p>
<div class="re"><b>${e(c.fijate.regla)}</b><p><s>${e(c.fijate.mal)}</s> <strong>${e(c.fijate.bien)}</strong></p><p>${e(c.fijate.porque)}</p></div>`)}
${momento('sonido', `<p>${e(c.sonido.oido)}</p><p class="pa">${c.sonido.pares.map(([a, b, x]) => `<span><strong>${e(a)}</strong> o <strong>${e(b)}</strong>${x ? ` <i>${e(x)}</i>` : ''}</span>`).join('')}</p><p>${e(c.sonido.voz)}</p>`)}
${momento('guiada', tabla(['Ejercicio', 'Respuesta'], c.guiada.map((p) => p.map(e))))}
${momento('conversa', tabla(['La tutora dice', 'La persona responde'], c.conversa.map(([a, b]) => [`<strong>${e(a)}</strong>`, e(b)])))}
${momento('vueltas', lista(c.vueltas))}
${momento('otra', `<p>${e(c.otra.escena)}</p>${dialogo(c.otra.dialogo)}<p><b>${e(c.otra.pregunta[0])}</b> ${e(c.otra.pregunta[1])}</p>`)}
<section class="mo" style="--c:#152d60"><h4>Después de la clase</h4><p><b>Tarea.</b> ${e(c.tarea)}</p><p><b>Repaso, días 1, 3 y 7.</b> Del español al inglés, sin mirar:</p>${tabla(['Español', 'Inglés'], c.repaso.map((p) => p.map(e)))}</section>
</article>`;

const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>Metodología y Unidad 1 de Inglés A1 para químicos farmacéuticos</title><style>
@font-face{font-family:Manrope;src:url(${fuente('manrope-latin.woff2')});font-weight:200 800}
@font-face{font-family:Inter;src:url(${fuente('inter-latin.woff2')});font-weight:100 900}
@page{size:Letter;margin:13mm 16mm 14mm}
*{box-sizing:border-box}body{margin:0;color:#1d2540;font:400 10.3pt/1.46 Inter,sans-serif}
h1,h2,h3,h4{font-family:Manrope,sans-serif;margin:0;color:#152d60;text-wrap:balance;break-after:avoid}
h1{font-size:31pt;line-height:1.1;letter-spacing:-.03em;font-weight:800}h2{font-size:20pt;line-height:1.18;letter-spacing:-.02em;font-weight:800}
p{margin:0 0 7pt}sup{font-size:7pt;line-height:0;color:#1b6d74;margin-left:1pt}a{color:#1f4fa3;text-decoration:none}
.por{display:flex;flex-direction:column;min-height:246mm}.por svg{width:92pt;height:50pt}.por h1{margin-top:44mm;max-width:150mm}
.por .idea{margin-top:16pt;max-width:140mm;font-size:13pt;line-height:1.55}.por .tut{display:flex;align-items:center;gap:14pt;margin-top:auto}.por img{width:62pt;height:62pt;border-radius:50%;object-fit:cover}.por .tut p{margin:0}
.sec{break-before:page}.sec>h2{margin-bottom:11pt}.sec h3{font-size:13pt;margin:12pt 0 5pt}
table{width:100%;border-collapse:collapse;margin:4pt 0 7pt;font-size:9.6pt;line-height:1.38}th{padding:4pt 8pt 4pt 0;border-bottom:1.2pt solid #152d60;color:#152d60;font-weight:600;text-align:left}td{padding:3.6pt 8pt 3.6pt 0;border-bottom:.5pt solid #d5daea;vertical-align:top}tr{break-inside:avoid}thead{display:table-header-group}
.pri td:first-child{width:25%;font-weight:600;color:#152d60}.pri td:nth-child(2){width:41%}
.barra{display:flex;gap:2pt;margin:10pt 0 4pt}.barra span{height:15pt;background:var(--c);color:#fff;font:600 8.4pt/15pt Inter;text-align:center}
.ley{display:flex;gap:16pt;font-size:9.2pt;margin-bottom:8pt}.ley span::before{content:"";display:inline-block;width:8pt;height:8pt;margin-right:5pt;background:var(--c)}
.mapa{columns:2;column-gap:22pt;padding-left:16pt;margin:6pt 0}.mapa li{break-inside:avoid;margin-bottom:5pt}.mapa b{color:#152d60;display:block}
.si{padding:0;margin:5pt 0;list-style:none}.si li{margin-bottom:3pt;padding-left:0}.si b{color:#152d60}
.clase{break-before:page}.clase header{margin-bottom:9pt}.clase header p{margin:0 0 2pt;color:#1b6d74;font-weight:600}.clase header h2{font-size:24pt}.clase header h3{font-size:13pt;font-weight:600;color:#3b4668}
.puedo{margin-bottom:10pt;padding:9pt 13pt;background:#eef4fb;border-radius:7pt}.puedo ul{margin:3pt 0 0;padding-left:14pt}
.mo{margin:0 0 10pt;break-inside:avoid}.mo h4{display:flex;justify-content:space-between;margin-bottom:5pt;padding-bottom:3pt;border-bottom:1.6pt solid var(--c);color:var(--c);font-size:12.4pt;font-weight:800}.mo h4 span{font:500 9.4pt/1.8 Inter;color:#4a5470}
.mo ol{margin:0;padding-left:15pt}.mo li{margin-bottom:3pt}.mo table{break-inside:avoid}
.di{margin:4pt 0 7pt;break-inside:avoid}.di p{display:flex;gap:9pt;margin:0 0 4pt}.di b{flex:none;width:46pt;color:#1b6d74}.di i,.pa i{font-style:normal;color:#5a6480}.di i{display:block;font-size:9.4pt}
.re{padding:8pt 12pt;background:#f4f0fb;border-radius:7pt;break-inside:avoid}.re p{margin:2pt 0 0}.re s{color:#a02236;margin-right:8pt}.re strong{color:#0f6b52}
.pa{display:flex;flex-wrap:wrap;gap:3pt 20pt}.cam{font-size:9.6pt}
.fu{padding-left:17pt;font-size:8.8pt;line-height:1.36}.fu li{margin-bottom:3.4pt;overflow-wrap:anywhere}
</style><body>
<div class="por">${logo}<h1>Inglés A1 para químicos farmacéuticos</h1><p class="idea">Metodología y Unidad 1 completa, para tu revisión.</p><p class="idea">${e(M.IDEA)}</p><div class="tut"><img src="${cara}" alt=""><p><b>Megan Collins</b><br>Tutora virtual del curso</p></div></div>
<div class="sec"><h2>Qué dice la investigación y qué hacemos</h2>${tabla(['Principio', 'Qué dice la investigación', 'Qué hacemos en clase'], M.PRINCIPIOS.map((p) => [e(p.titulo), cit(p.dice), e(p.hacemos)]), 'pri')}</div>
<div class="sec"><h2>Una clase tiene ocho momentos</h2><p>Son 45 minutos. El color muestra a qué suma cada uno: el tiempo queda repartido en cuatro partes casi iguales.</p>
<div class="barra">${MOMENTOS.map((m) => `<span style="--c:${PARTES[m.parte][1]};flex:${m.min}">${m.min}</span>`).join('')}</div><div class="ley">${Object.entries(PARTES).map(([k, [t, c]]) => `<span style="--c:${c}">${t}, ${minutos(k)} min</span>`).join('')}</div>
${tabla(['Momento', 'Min', 'Qué pasa'], MOMENTOS.map((m) => [`<strong style="color:${PARTES[m.parte][1]}">${m.nombre}</strong>`, m.min, QUE[m.id]]))}
<p>Después vienen una tarea de unos 15 minutos y tres repasos de 5, a los días 1, 3 y 7.</p>
<h3>Lo que se puede prometer</h3><p>${e(M.PROMESA.no)} Lo que sí podemos asegurar:</p><ul class="si">${M.PROMESA.si.map(([t, x]) => `<li><b>${e(t)}.</b> ${e(x)}</li>`).join('')}</ul><h3>Lo que todavía no está claro</h3>${M.DUDAS.map((d) => `<p style="margin-bottom:4pt">${e(d)}</p>`).join('')}</div>
<div class="sec"><h2>El curso completo</h2><p>${cit(M.HORAS)}</p><p>${cit(M.NIVEL)}</p><p>${cit(M.NECESIDAD)}</p><h3>Doce unidades, doce misiones</h3><ol class="mapa">${M.MAPA.map(([t, x]) => `<li><b>${e(t)}</b>${e(x)}</li>`).join('')}</ol>
<h3>Unidad 1: ${e(UNIDAD.titulo)}</h3><p>${e(UNIDAD.meta)}</p>${tabla(['Clase', 'Qué aprende'], [...CLASES, CIERRE].map((c) => [`<strong>${c.n}. ${e(c.titulo)}</strong>`, e(c.es)]))}</div>
${CLASES.map(clase).join('')}
<article class="clase"><header><p>Unidad 1, clase 6</p><h2>${e(CIERRE.titulo)}</h2><h3>${e(CIERRE.es)}</h3></header>${tabla(['Parte', 'Min', 'Qué pasa'], CIERRE.partes.map((p) => [`<strong>${e(p.nombre)}</strong>`, p.min, e(p.que)]))}
<section class="mo" style="--c:#1b7f86"><h4>La escucha de la prueba</h4>${dialogo(CIERRE.escucha.dialogo)}${tabla(['Pregunta', 'Respuesta'], CIERRE.escucha.preguntas.map((p) => p.map(e)))}</section>
<section class="mo" style="--c:#1f4fa3"><h4>Cómo se valora la misión</h4>${tabla(['Criterio', 'Está logrado cuando'], CIERRE.criterios.map(([a, b]) => [`<strong>${e(a)}</strong>`, e(b)]))}<p><b>${e(CIERRE.pasa)}</b></p></section></article>
<div class="sec"><h2>Fuentes</h2><ol class="fu">${M.FUENTES.map((f) => `<li>${e(f.cita)}${f.de ? ` ${e(f.de)}.` : ''}<br><a href="${e(f.url)}">${e(f.url.replace(/\?utm.*$/, ''))}</a></li>`).join('')}</ol></div>
</body></html>`;
const { chromium } = createRequire(import.meta.url)('playwright');
const nav = await chromium.launch();
const pag = await nav.newPage();
await pag.setContent(html, { waitUntil: 'load' });
await pag.evaluate(() => document.fonts.ready);
await pag.pdf({ path: salida, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="width:100%;padding:0 17mm;font:8px Arial;color:#5a6480;text-align:right"><span class="pageNumber"></span></div>' });
await nav.close();
console.log(salida);
