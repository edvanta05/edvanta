/**
 * El curso de inglés en láminas studygram, PDF carta horizontal.
 *
 *   node scripts/laminas-de-ingles.mjs <1-12 | metodologia> <salida.pdf> [--png <carpeta>] [--dibujos <carpeta>]
 *   Con --html <archivo> deja las hojas en pantalla ancha para el video (scripts/video-de-ingles.mjs).
 *
 * El contenido sale de contenido/idiomas/. Mismos colores de las láminas de
 * clase (src/components/experiencia/lamina.css): fondo blanco, texto oscuro,
 * nada por debajo de 14 px. Avisa si a una hoja no le cabe algo.
 * El PDF no se guarda en el repositorio, que es público.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { M, MOMENTOS, PARTES, QUE, UNIDADES, revisar } from './lib/ingles.mjs';

const [que, salida, ...op] = process.argv.slice(2);
const valor = (o) => (op.includes(o) ? op[op.indexOf(o) + 1] : null);
if (!/^([1-9]|1[0-2]|metodologia)$/.test(que || '') || !salida) {
  console.error('Uso: node scripts/laminas-de-ingles.mjs <1-12 | metodologia> <salida.pdf> [--png <carpeta>]');
  process.exit(2);
}
const fallas = revisar();
if (fallas.length) { console.error(fallas.join('\n')); process.exit(1); }

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const e = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
/** «**x**» resalta con marcador amarillo. */
const r = (t) => e(t).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
const cit = (t) => e(t).replace(/ ?\[(\d+(?:,\d+)*)\]/g, '<sup>$1</sup>');
const dato = (f, tipo) => `data:${tipo};base64,${readFileSync(path.join(raiz, 'public', f)).toString('base64')}`;
const vistas = new Map();
/** Cada dibujo se incrusta una sola vez, como variable CSS. */
const dibujo = (n) => { if (!vistas.has(n)) vistas.set(n, dato(`img/clases/laminas/ingles-${n}.webp`, 'image/webp')); return `<i class="dib" role="img" style="background-image:var(--d-${n})"></i>`; };
const hayDibujo = (n) => existsSync(path.join(raiz, 'public', 'img', 'clases', 'laminas', `ingles-${n}.webp`));

const C = ['#1138a8', '#0b7f87', '#6a3fd0', '#c6203c', '#a84a05'];
const CARAS = { Laura: 'laura', Daniel: 'daniel', Emma: 'emma', Andrés: 'andres', Grace: 'grace', Susan: 'susan' };
const COLOR = { Laura: C[1], Daniel: C[0], Emma: C[2], Andrés: C[2], Grace: C[0], Susan: C[3] };
const ico = {
  voz: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  si: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg>',
  no: '<svg viewBox="0 0 24 24"><path d="M6.5 6.500l11 11m0-11-11 11"/></svg>',
};
const logo = readFileSync(path.join(raiz, 'public', 'img', 'logo-edvanta.svg'), 'utf8').replace('<svg', '<svg class="logo"');

let hojaN = 0;
const hoja = ({ pildora, titulo, min, color = C[0], cuerpo, clase = '', pie = '' }) => {
  hojaN += 1;
  return `<section class="h ${clase}" style="--c:${color}"><header><div><span class="pil">${e(pildora)}</span>${min ? `<span class="min">${min} min</span>` : ''}<h2>${r(titulo)}</h2></div>${logo}</header><div class="cu">${cuerpo}</div><footer><span>${pie || 'Inglés A1 para químicos farmacéuticos'}</span><b>${hojaN}</b></footer></section>`;
};
const cara = (q) => {
  if (CARAS[q]) { dibujo(`cara-${CARAS[q]}`); return `<i class="cara" style="background-image:var(--d-cara-${CARAS[q]});--c:${COLOR[q]}"></i>`; }
  const k = [...q].reduce((s, l) => s + l.charCodeAt(0), 0) % C.length;
  return `<i class="cara ini" style="--c:${C[k]}">${e(q.replace(/^M(r|s)\. /, '')[0])}</i>`;
};
/** Burbujas: la primera persona a la izquierda, las demás a la derecha. */
const charla = (d, clase = '') => `<div class="ch ${clase}" style="--f:${Math.ceil(d.length / 2)}">${d.map(([q, en, es]) => `<div class="${q === d[0][0] ? 'iz' : 'de'}">${cara(q)}<p><small>${e(q)}</small><strong>${e(en)}</strong>${es ? `<em>${e(es)}</em>` : ''}</p></div>`).join('')}</div>`;
const respuestas = (x) => `<p class="resp"><b>Respuestas</b>${x.map((t, i) => `<span><i>${i + 1}</i>${e(t)}</span>`).join('')}</p>`;
const mom = (id) => MOMENTOS.find((m) => m.id === id);
const nota = 'Ilustración creada con IA para Edvanta. Inglés A1 para químicos farmacéuticos';

const clase = (u, c) => {
  const p = `Unidad ${u} · Clase ${c.n}`; const propio = hayDibujo(`${u}-${c.n}`) ? `${u}-${c.n}` : `${u}`;
  return [
    hoja({ pildora: p, titulo: `**${c.titulo}**`, clase: 'porta', color: C[(c.n - 1) % 5], pie: nota, cuerpo: `<div class="dos p"><div>${dibujo(propio)}</div><div class="col"><p class="sub">${e(c.es)}</p><div class="caja"><h3>Al terminar puedo</h3><ul class="ok">${c.puedo.map((x) => `<li>${ico.si}<span>${e(x)}</span></li>`).join('')}</ul></div><div class="nota"><h3>${mom('recuerda').nombre}, ${mom('recuerda').min} min</h3><p>${e(c.recuerda)}</p></div></div></div>` }),
    hoja({ pildora: p, titulo: `${mom('escucha').nombre.replace('Escucha', '**Escucha**')}`, min: mom('escucha').min, color: C[1], cuerpo: `<p class="esc">${e(c.escena)} Oye una vez sin leer y otra leyendo.</p>${charla(c.dialogo, c.dialogo.length > 6 ? 'largo denso' : 'largo')}<div class="preg">${c.preguntas.map(([a], i) => `<p><i>${i + 1}</i>${e(a)}</p>`).join('')}</div>${respuestas(c.preguntas.map((x) => x[1]))}` }),
    hoja({ pildora: p, titulo: `Cinco frases que **ya puedes usar**`, min: mom('frases').min, color: C[2], cuerpo: `<ol class="fr">${c.frases.map(([a, b, s], i) => `<li style="--c:${C[i]}"><i>${i + 1}</i><div><strong>${e(a)}</strong><span>${e(b)}</span></div><p>${ico.voz}${e(s)}</p></li>`).join('')}</ol><div class="cam"><h3>Cambia una pieza</h3>${c.cambia.map((x) => { const k = x.lastIndexOf(':'); return `<span><b>${e(x.slice(0, k))}</b>${e(x.slice(k + 1))}</span>`; }).join('')}</div>` }),
    hoja({ pildora: p, titulo: `**Fíjate**: ${c.fijate.regla}`, min: mom('sonido').min, color: C[3], cuerpo: `<div class="xy"><p class="no">${ico.no}<strong>${e(c.fijate.mal)}</strong></p><p class="si">${ico.si}<strong>${e(c.fijate.bien)}</strong></p></div><p class="por">${e(c.fijate.porque)}</p><div class="son"><h3>${mom('sonido').nombre}</h3><p>${e(c.sonido.oido)}</p><div class="par">${c.sonido.pares.map(([a, b, x], i) => { const [m, n] = String(x).split(' / '); return `<div style="--c:${C[i]}"><span><strong>${e(a)}</strong>${n ? e(m) : ''}</span><b>o</b><span><strong>${e(b)}</strong>${n ? e(n) : ''}</span></div>`; }).join('')}</div><p class="nota">${ico.voz}<span>${e(c.sonido.voz)}</span></p></div>` }),
    hoja({ pildora: p, titulo: `Practica y **conversa con Megan**`, min: mom('guiada').min + mom('conversa').min, color: C[0], cuerpo: `<div class="dos q"><div class="col"><h3>${mom('guiada').nombre}</h3><ol class="ej">${c.guiada.map(([a], i) => `<li><i>${i + 1}</i><p>${e(a)}<u></u></p></li>`).join('')}</ol></div><div class="col"><h3>${mom('conversa').nombre}</h3><div class="ch tut">${c.conversa.map(([a, b]) => `<div class="iz"><i class="cara meg"></i><p><strong>${e(a)}</strong></p></div><div class="de"><p><strong>${e(b)}</strong></p></div>`).join('')}</div></div></div>${respuestas(c.guiada.map((x) => x[1]))}` }),
    hoja({ pildora: p, titulo: `Repite hasta que **te salga sin leer**`, min: mom('vueltas').min + mom('otra').min, color: C[4], cuerpo: `<ol class="vu">${c.vueltas.map((x, i) => `<li style="--c:${[C[1], C[2], C[4]][i]}"><i>${i + 1}</i><b>${['Con apoyo', 'Con pistas', 'Sin ayuda'][i]}</b><p>${e(x)}</p></li>`).join('')}</ol><div class="dos r"><div class="col"><h3>Otra escena</h3><p class="esc">${e(c.otra.escena)}</p>${charla(c.otra.dialogo, 'mini')}<p class="qa"><b>${e(c.otra.pregunta[0])}</b> ${e(c.otra.pregunta[1])}</p></div><div class="col"><h3>Repasa a los días 1, 3 y 7</h3><ul class="ta">${c.repaso.map(([a, b]) => `<li><span>${e(a)}</span><strong>${e(b)}</strong></li>`).join('')}</ul><p class="nota"><b>Tarea:</b> ${e(c.tarea)}</p></div></div>` }),
  ].join('');
};

const unidad = ({ UNIDAD: U, CLASES, CIERRE: Z }) => {
  const u = U.numero; const p = `Unidad ${u} · Clase 6`;
  return [
    hoja({ pildora: `Inglés A1 para químicos farmacéuticos · Unidad ${u} de 12`, titulo: `**${U.titulo}**`, clase: 'tapa', pie: nota, cuerpo: `<div class="dos p"><div>${dibujo(u === 1 ? '1-1' : `${u}`)}</div><div class="col"><p class="meta">${e(U.meta)}</p><div class="tutora"><i class="cara meg"></i><p><b>Megan Collins</b>Tutora virtual del curso</p></div></div></div><ol class="cam6">${[...CLASES, Z].map((c, i) => `<li style="--c:${[...C, C[0]][i]}"><i>${c.n}</i><b>${e(c.titulo)}</b><span>${e(c.es)}</span></li>`).join('')}</ol>` }),
    ...CLASES.map((c) => clase(u, c)),
    hoja({ pildora: p, titulo: `**${Z.titulo}**: ${Z.es.charAt(0).toLowerCase()}${Z.es.slice(1)}`, min: 40, color: C[2], pie: nota, cuerpo: `<div class="dos s"><div>${dibujo(u === 1 ? '1-6' : `${u}`)}</div><div class="caja"><h3>La misión</h3><p>${e(Z.partes[2].que)}</p></div></div><ol class="pa">${Z.partes.map((x, i) => `<li style="--c:${C[i]}"><b>${e(x.nombre)}</b><small>${x.min} min</small><p>${i === 2 ? 'Haces la misión con la tutora, sin leer.' : e(x.que)}</p></li>`).join('')}</ol>` }),
    hoja({ pildora: p, titulo: `**Escucha** dos veces y responde`, min: Z.partes[1].min, color: C[1], cuerpo: `${charla(Z.escucha.dialogo, 'largo')}<div class="preg">${Z.escucha.preguntas.map(([a], i) => `<p><i>${i + 1}</i>${e(a)}</p>`).join('')}</div>${respuestas(Z.escucha.preguntas.map((x) => x[1]))}` }),
    hoja({ pildora: p, titulo: `**Cómo sabes que lo lograste**`, color: C[0], cuerpo: `<ul class="crit">${Z.criterios.map(([a, b], i) => `<li style="--c:${C[i]}">${ico.si}<div><b>${e(a)}</b><p>${e(b)}</p></div></li>`).join('')}</ul><p class="nota pasa"><span><b>Para pasar:</b> ${e(Z.pasa)}</span></p>` }),
  ].join('');
};

const metodologia = () => {
  const min = (k) => MOMENTOS.filter((m) => m.parte === k).reduce((s, m) => s + m.min, 0);
  const tarj = (x, i) => `<li style="--c:${C[i % 5]}"><b>${e(x.titulo)}</b><p>${cit(x.dice)}</p><p class="ha">${ico.si}<span>${e(x.hacemos)}</span></p></li>`;
  const mitad = Math.ceil(M.FUENTES.length / 2);
  return [
    hoja({ pildora: 'Inglés A1 para químicos farmacéuticos', titulo: '**Cómo enseñamos inglés**', clase: 'tapa', pie: nota, cuerpo: `<div class="dos p"><div>${dibujo('1-1')}</div><div class="col"><p class="meta">${e(M.IDEA)}</p><div class="tutora"><i class="cara meg"></i><p><b>Megan Collins</b>Tutora virtual del curso</p></div></div></div>` }),
    ...[0, 4, 8].map((k) => hoja({ pildora: 'Lo que dice la investigación', titulo: ['Tiempo, claridad **y frases completas**', 'Que te entiendan **y que te salga**', 'Ver, entender **y dominar**'][k / 4], color: C[k / 4], cuerpo: `<ol class="pri">${M.PRINCIPIOS.slice(k, k + 4).map((x, i) => tarj(x, i + k / 4)).join('')}</ol>`, pie: 'Los números remiten a las fuentes, al final.' })),
    hoja({ pildora: 'La clase', titulo: '**Ocho momentos** en 45 minutos', color: C[1], cuerpo: `<div class="bar">${MOMENTOS.map((m) => `<span style="--c:${PARTES[m.parte][1]};flex:${m.min}">${m.min}</span>`).join('')}</div><p class="ley">${Object.entries(PARTES).map(([k, [t, c]]) => `<span style="--c:${c}">${t}: ${min(k)} min</span>`).join('')}</p><ol class="ocho">${MOMENTOS.map((m, i) => `<li style="--c:${PARTES[m.parte][1]}"><i>${i + 1}</i><div><b>${m.nombre}</b><p>${QUE[m.id]}</p></div></li>`).join('')}</ol><p class="nota">Después vienen una tarea de unos 15 minutos y tres repasos de 5, a los días 1, 3 y 7.</p>` }),
    hoja({ pildora: 'El curso', titulo: '**Doce unidades**, doce misiones', color: C[2], cuerpo: `<ol class="doce">${M.MAPA.map(([t, x], i) => `<li style="--c:${C[i % 5]}"><i>${i + 1}</i><div><b>${e(t)}</b><p>${e(x)}</p></div></li>`).join('')}</ol><p class="nota">${cit(M.HORAS)}</p>` }),
    hoja({ pildora: 'Lo que se puede prometer', titulo: 'No hay garantías, **sí hay comprobación**', color: C[3], cuerpo: `<p class="esc">${e(M.PROMESA.no)}</p><ol class="pri tres">${M.PROMESA.si.map(([t, x], i) => `<li style="--c:${C[i]}"><b>${e(t)}</b><p>${e(x)}</p></li>`).join('')}</ol><p class="nota">${cit(M.NIVEL)} ${cit(M.NECESIDAD)}</p>` }),
    hoja({ pildora: 'Dudas abiertas', titulo: 'Lo que **todavía no está claro**', color: C[4], cuerpo: `<ol class="pri tres">${M.DUDAS.map((x, i) => `<li style="--c:${C[i]}"><p>${e(x)}</p></li>`).join('')}</ol>` }),
    ...[[0, mitad], [mitad, M.FUENTES.length]].map(([a, b]) => hoja({ pildora: 'Fuentes', titulo: `Fuentes **${a + 1} a ${b}**`, cuerpo: `<ol class="fu" start="${a + 1}">${M.FUENTES.slice(a, b).map((f) => `<li>${e(f.cita)}${f.de ? ` ${e(f.de)}.` : ''} <a href="${e(f.url)}">${e(f.url.replace(/\?utm.*$/, ''))}</a></li>`).join('')}</ol>` })),
  ].join('');
};

const cuerpo = que === 'metodologia' ? metodologia() : unidad(UNIDADES[Number(que) - 1]);
const css = `
@font-face{font-family:Manrope;src:url(${dato('fuentes/manrope-latin.woff2', 'font/woff2')});font-weight:200 800}
@font-face{font-family:Inter;src:url(${dato('fuentes/inter-latin.woff2', 'font/woff2')});font-weight:100 900}
:root{${[...vistas].map(([n, d]) => `--d-${n}:url(${d})`).join(';')};--megan:url(${dato('img/avatares/megan-collins.webp', 'image/webp')})}
@page{size:11in 8.5in;margin:0}*{box-sizing:border-box}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
p,ul,ol,h2,h3{margin:0;padding:0}ul,ol{list-style:none}i,em{font-style:normal}
.h{position:relative;width:1056px;height:816px;padding:32px 42px 18px;display:flex;flex-direction:column;gap:14px;overflow:hidden;break-after:page;color:#14214a;background:#fff;font:500 17px/1.4 Inter,sans-serif}
header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}.logo{flex:none;width:auto;height:58px}
.pil{display:inline-block;padding:7px 15px;border-radius:20px;background:var(--c);color:#fff;font:700 14px/1.15 Manrope}.min{margin-left:12px;font:700 15px Manrope}
h2{margin-top:9px;color:#1138a8;font:800 36px/1.12 Manrope;letter-spacing:-.03em;text-wrap:balance}h3{color:var(--c);font:800 20px/1.2 Manrope;letter-spacing:-.015em}
mark{color:inherit;padding:0 4px;margin:0 -4px;background:linear-gradient(transparent 60%,#ffd935 60%,#ffd935 93%,transparent 93%)}
.cu{flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;justify-content:safe center}.porta h2,.tapa h2{font-size:50px}
footer{display:flex;justify-content:space-between;padding-top:8px;border-top:1.5px solid #cdd5ef;font-size:14px;line-height:1.3}
.col{display:flex;flex-direction:column;gap:12px;min-width:0}.dos{display:grid;gap:28px}.dos.p{grid-template-columns:54fr 46fr;align-items:center}.dos.q{grid-template-columns:43fr 57fr}.dos.r{grid-template-columns:1fr 1fr}.dos.s{grid-template-columns:44fr 56fr;align-items:center}
.dib{display:block;width:100%;height:470px;background:center/contain no-repeat}.tapa .dib{height:330px}.s .dib{height:270px}
.sub{font:700 25px/1.22 Manrope}.meta{font:600 21px/1.42 Manrope}
.caja{padding:16px 19px;border:2.5px solid var(--c);border-radius:18px;display:grid;gap:9px}.caja>p{font-size:18.5px;line-height:1.45}
.ok{display:grid;gap:9px}.ok li{display:grid;grid-template-columns:26px 1fr;gap:10px}
svg:not(.logo){flex:none;width:26px;height:26px;padding:4px;border-radius:50%;background:var(--c);fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.nota{padding:12px 17px;border-left:7px solid #ffd935;border-radius:12px;background:#fff6c9;font-size:16.5px}.nota h3{color:#14214a;font-size:18px;margin-bottom:4px}p.nota:has(svg){display:flex;gap:11px;align-items:center}
.esc{font-size:18px;font-weight:600}
.cara{flex:none;width:50px;height:50px;border-radius:50%;border:3px solid var(--c);background:#fff center/cover no-repeat}.cara.ini{background:var(--c);color:#fff;font:800 21px/44px Manrope;text-align:center}.cara.meg{--c:#6a3fd0;background-image:var(--megan)}
.ch{display:grid;gap:8px}.ch>div{display:flex;gap:10px;align-items:flex-end;max-width:76%}.ch .de{flex-direction:row-reverse;justify-self:end}
.ch p{padding:8px 16px 9px;border-radius:18px 18px 18px 4px;background:#e3eafd;border:2px solid #1138a8}.ch .de p{border-radius:18px 18px 4px 18px;background:#d8f1f0;border-color:#0b7f87}
.ch small{display:block;font:800 14px/1.2 Manrope}.ch strong{display:block;font:700 20px/1.28 Manrope}.ch em{display:block;font-size:15.5px;line-height:1.3}
.largo{grid-template-columns:1fr 1fr;grid-auto-flow:column;gap:13px 30px;grid-template-rows:repeat(var(--f),auto)}.largo>div{max-width:97%}.largo strong{font-size:19px}.largo em{font-size:15.5px}
.cu:has(.denso){gap:11px}.denso{gap:6px 26px}.denso strong{font-size:16.5px;line-height:1.24}.denso em{font-size:14.5px;line-height:1.25}.denso p{padding:4px 13px 5px}.denso .cara{width:42px;height:42px}.denso .ini{line-height:36px}
.crit{display:grid;grid-template-columns:1fr 1fr;gap:20px}.crit li{display:flex;gap:16px;padding:24px 22px;border-radius:20px;border:2.5px solid var(--c);font-size:19px;line-height:1.45}.crit svg{width:40px;height:40px;padding:7px}.crit b{color:var(--c);font:800 25px/1.2 Manrope}.crit p{margin-top:6px}.nota.pasa{font-size:19px;padding:20px 24px}
.mini{gap:6px}.mini>div{max-width:94%}.mini strong{font-size:16.5px}.mini .cara{width:36px;height:36px;border-width:2.5px}.mini .ini{font-size:16px;line-height:31px}.mini p{padding:5px 13px 6px}
.tut{gap:6px}.tut>div{max-width:92%}.tut strong{font-size:17px}.tut .cara{width:42px;height:42px}.tut p{padding:7px 14px}.tut .de p{background:#fff;border-style:dashed}
.preg{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.preg p{display:flex;gap:10px;padding:10px 13px;border-radius:14px;border:2.5px solid var(--c);font-weight:600;font-size:16.5px;line-height:1.3}
.preg i,.ej i,.resp i,.fr i,.vu i,.cam6 i,.ocho i,.doce i{flex:none;display:inline-block;width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;font:800 16px/28px Manrope;text-align:center}
.resp{display:flex;flex-wrap:wrap;gap:4px 18px;padding:9px 15px;border-radius:12px;background:#eaf0ff;font-size:15px}.resp b{font-family:Manrope;font-weight:800}.resp i{width:20px;height:20px;font-size:12.5px;line-height:20px;margin-right:6px}
.fr{display:grid;gap:9px}.fr li{display:grid;grid-template-columns:38px 1fr auto;gap:15px;align-items:center;padding:9px 16px;border-radius:17px;border:2.5px solid var(--c)}.fr>li>i{width:38px;height:38px;font-size:21px;line-height:38px}.fr strong{display:block;color:var(--c);font:800 24px/1.2 Manrope;letter-spacing:-.015em}.fr span{font-size:17px}.fr p{display:flex;gap:9px;align-items:center;justify-self:end;max-width:370px;font:700 16.5px/1.25 Manrope}
.cam{display:flex;flex-wrap:wrap;gap:9px;align-items:center}.cam h3{width:100%}.cam span{padding:7px 14px;border-radius:20px;background:#ece5fb;border:1.5px solid #6a3fd0;font-size:16px;line-height:1.25}.cam b{margin-right:7px;color:#4d27ad;font-weight:800}
.xy{display:grid;grid-template-columns:1fr 1fr;gap:18px}.xy p{display:flex;gap:13px;align-items:center;padding:26px 21px;border-radius:18px;font:800 26px/1.25 Manrope}.xy .no{--c:#c6203c;background:#fde4e8;border:2.5px solid #c6203c}.xy .si{--c:#0b7f87;background:#d8f1f0;border:2.5px solid #0b7f87}.xy svg{width:36px;height:36px;padding:6px}.xy strong{font-weight:800}
.por{font-size:21px;line-height:1.5}.son{--c:#6a3fd0;display:grid;gap:11px;margin-top:8px;padding-top:15px;border-top:2.5px dashed #6a3fd0}.par{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}.par>div{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;padding:20px 10px;border-radius:17px;border:2.5px solid var(--c);text-align:center;font-size:16.5px;line-height:1.25}.par strong{display:block;color:var(--c);font:800 23px/1.2 Manrope}
.ej{display:grid;gap:18px}.ej li{display:flex;gap:11px}.ej p{flex:1;font-weight:600;line-height:1.32}.ej u{display:block;height:25px;border-bottom:2px solid #1138a8}
.vu{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.vu li{padding:12px 15px;border-radius:17px;border:2.5px solid var(--c);font-size:16px;line-height:1.35}.vu b{margin-left:9px;color:var(--c);font:800 19px Manrope}.vu p{margin-top:6px}
.ta{display:grid;gap:6px}.ta li{display:grid;grid-template-columns:1fr 1fr;border:2px solid #1138a8;border-radius:12px;overflow:hidden;font-size:15px;line-height:1.28}.ta span,.ta strong{padding:7px 11px}.ta strong{background:#1138a8;color:#fff;font:700 15.5px/1.28 Manrope}.qa{font-size:16px}
.tutora{display:flex;gap:15px;align-items:center}.tutora .cara{width:88px;height:88px}.tutora b{display:block;font:800 21px Manrope}
.cam6{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}.cam6 li{display:grid;align-content:start;grid-template-columns:28px 1fr;gap:1px 11px;padding:10px 13px;border-radius:15px;border:2.5px solid var(--c);font-size:15.5px;line-height:1.3}.cam6 i{grid-row:span 2}.cam6 b{color:var(--c);font:800 17.5px/1.2 Manrope}
.pa{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.pa li{padding:13px 13px;border-radius:16px;border:2.5px solid var(--c);font-size:15px;line-height:1.36}.pa b{display:block;color:var(--c);font:800 19px Manrope}.pa small{font:700 14.5px Manrope}.pa p{margin-top:5px}
.pri{display:grid;grid-template-columns:1fr 1fr;gap:16px}.pri.tres{grid-template-columns:repeat(3,1fr)}.pri li{display:flex;flex-direction:column;gap:8px;padding:16px 18px;border-radius:18px;border:2.5px solid var(--c);font-size:16.5px;line-height:1.42}.pri b{color:var(--c);font:800 21px/1.2 Manrope}.ha{display:flex;gap:10px;font-weight:600;margin-top:auto}sup{color:var(--c);font-weight:700;font-size:12px;line-height:0;margin-left:2px}
.bar{display:flex;gap:4px}.bar span{height:44px;border-radius:10px;background:var(--c);color:#fff;font:800 19px/44px Manrope;text-align:center}.ley{display:flex;gap:26px;font-weight:600;font-size:16px}.ley span::before{content:"";display:inline-block;width:14px;height:14px;margin-right:8px;border-radius:4px;background:var(--c);vertical-align:-1px}
.ocho,.doce{display:grid;grid-template-columns:1fr 1fr;gap:11px 16px}.ocho li,.doce li{display:flex;gap:12px;padding:10px 14px;border-radius:15px;border:2.5px solid var(--c);font-size:15.5px;line-height:1.35}.ocho b,.doce b{color:var(--c);font:800 18.5px/1.2 Manrope}.doce{grid-template-columns:repeat(3,1fr)}
.fu{list-style:decimal;padding-left:28px;display:grid;gap:9px;font-size:14.5px;line-height:1.38;overflow-wrap:anywhere}.fu a{color:#1138a8}`;
/** Para el video: 1280 × 720, sin pie. */
const PANTALLA = valor('--html') ? `
.h{width:1280px;height:720px;padding:24px 46px 20px;gap:10px}.h footer{display:none}.h h2{margin-top:6px}.porta h2,.tapa h2{font-size:46px}
.dib{height:470px}.s .dib{height:250px}.preg p{padding:7px 13px}.fr li{padding:7px 16px}.xy p{padding:16px 21px}.ej{gap:10px}.crit li{padding:18px 22px}` : '';
const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>${que === 'metodologia' ? 'Cómo enseñamos inglés' : `Inglés A1 · Unidad ${que}`}</title><style>${css}${PANTALLA}</style><body>${cuerpo}</body></html>`;

const { chromium } = createRequire(import.meta.url)('playwright');
const nav = await chromium.launch();
const pag = await nav.newPage({ viewport: PANTALLA ? { width: 1280, height: 720 } : { width: 1056, height: 816 } });
await pag.setContent(html, { waitUntil: 'load' });
await pag.evaluate(() => document.fonts.ready);
// Agranda cada hoja hasta llenar el espacio libre: letra más grande, menos vacío.
await pag.evaluate((pantalla) => {
  for (const h of document.querySelectorAll('.h')) {
    const cu = h.querySelector('.cu'); const borde = h.getBoundingClientRect().right - 40;
    const cabe = () => {
      const c = cu.getBoundingClientRect(); const b = [...cu.children].map((n) => n.getBoundingClientRect());
      return Math.max(...b.map((x) => x.bottom)) - Math.min(...b.map((x) => x.top)) <= c.height - 6
        && [...cu.querySelectorAll('*')].every((n) => n.getBoundingClientRect().right <= borde && n.scrollWidth <= n.clientWidth + 2 || n.closest('svg') || getComputedStyle(n).display === 'inline');
    };
    // En pantalla ancha una hoja muy llena puede encogerse un poco.
    if (pantalla && !cabe()) for (let z = 0.98; z >= 0.92; z -= 0.02) { cu.style.zoom = z; if (cabe()) break; }
    else for (let z = 1.02; z <= 1.3; z += 0.02) { const antes = cu.style.zoom; cu.style.zoom = z; if (!cabe()) { cu.style.zoom = antes; break; } }
  }
}, Boolean(PANTALLA));
const problemas = await pag.evaluate(() => [...document.querySelectorAll('.h')].flatMap((h, i) => {
  const cu = h.querySelector('.cu'); const c = cu.getBoundingClientRect(); const o = h.getBoundingClientRect(); const x = [];
  const hijos = [...cu.children].map((n) => n.getBoundingClientRect());
  const alto = Math.max(...hijos.map((b) => b.bottom)) - Math.min(...hijos.map((b) => b.top));
  if (alto > c.height + 1) x.push(`Hoja ${i + 1}: sobran ${Math.round(alto - c.height)} px.`);
  for (const n of cu.querySelectorAll('*')) { const b = n.getBoundingClientRect(); if (b.right > o.right - 30 && !n.closest('svg')) { x.push(`Hoja ${i + 1}: algo se sale por la derecha.`); break; } }
  for (const n of h.querySelectorAll('p,span,strong,b,em,small,li')) if (n.textContent.trim() && !n.closest('sup,.resp i') && parseFloat(getComputedStyle(n).fontSize) < 14) { x.push(`Hoja ${i + 1}: letra de menos de 14 px.`); break; }
  return x;
}));
if (valor('--png')) {
  mkdirSync(valor('--png'), { recursive: true });
  for (const [i, h] of (await pag.locator('.h').all()).entries()) await h.screenshot({ path: path.join(valor('--png'), `${String(i + 1).padStart(2, '0')}.png`) });
}
if (PANTALLA) writeFileSync(valor('--html'), await pag.content());
else await pag.pdf({ path: salida, width: '11in', height: '8.5in', printBackground: true });
await nav.close();
console.log(`${salida}: ${hojaN} hojas.`);
if (problemas.length) { console.error(problemas.join('\n')); process.exitCode = 1; }
