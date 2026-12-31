/**
 * Las clases cortas para visitadores médicos en láminas studygram.
 *
 *   node scripts/laminas-para-visitadores.mjs <producto> <salida.pdf> [--unidad 1-4] [--png <carpeta>]
 *
 * El contenido sale de contenido/visitadores/<producto>.mjs y no se genera si
 * scripts/lib/visitadores.mjs encuentra una cifra sin respaldo. El PDF no se
 * guarda en el repositorio, que es público.
 */
import { AVATARES } from '../api/lib/aula/avatares.js';
import { PRIVACIDAD, frasesDeCierre } from '../api/lib/aula/cierres.js';
import { C, dibujo, e, hoja, ico, imagen, imprimir } from './lib/studygram.mjs';
import { CARAS, MOMENTOS, cargar, revisar } from './lib/visitadores.mjs';

const [id, salida, ...op] = process.argv.slice(2);
const valor = (o) => (op.includes(o) ? op[op.indexOf(o) + 1] : null);
if (!/^[a-z-]+$/.test(id || '') || !salida) { console.error('Uso: node scripts/laminas-para-visitadores.mjs <producto> <salida.pdf> [--unidad 1-4] [--png <carpeta>]'); process.exit(2); }
const datos = await cargar(id);
const fallas = revisar(datos);
if (fallas.length) { console.error(fallas.join('\n')); process.exit(1); }

const { curso } = datos;
const tutora = AVATARES.find((a) => a.id === curso.tutora);
const foto = `<i class="cara" style="--c:#6a3fd0;background-image:${imagen(`img/avatares/${curso.tutora}.webp`)}"></i>`;
const cara = (q, c) => `<i class="cara" style="--c:${c};background-image:${imagen(`img/clases/laminas/visitadores-cara-${CARAS[q]}.webp`)}"></i>`;
const mom = Object.fromEntries(MOMENTOS.map((m) => [m.id, m]));
const respuestas = (x) => `<p class="resp"><b>Respuestas</b>${x.map((t, i) => `<span><i>${i + 1}</i>${e(t)}</span>`).join('')}</p>`;
const pie = curso.corto; const pieDibujo = `${curso.corto}. Personas ficticias; ilustración creada con IA para Edvanta.`;

const mirar = (m) => {
  if (m.tipo === 'tabla') return (c) => `<table${m.filas.length > 6 ? " class=\"densa\"" : ""}><tr>${m.columnas.map((x) => `<th>${c(x)}</th>`).join('')}</tr>${m.filas.map((f) => `<tr>${f.map((x) => `<td>${c(x)}</td>`).join('')}</tr>`).join('')}</table>`;
  if (m.tipo === 'barras') { const tope = Math.max(...m.barras.map((b) => b[1])); return () => `<p class="unidad">${e(m.unidad)}</p><ul class="barras${m.barras.length < 4 ? " pocas" : ""}">${m.barras.map(([t, v, rot], i) => `<li style="--c:${C[i % 5]}"><span>${e(t)}</span><div><u style="width:${(v / tope) * 74}%"></u><b>${e(rot)}</b></div></li>`).join('')}</ul>`; }
  if (m.tipo === 'pasos') return (c) => `<ol class="paso" style="--n:${m.pasos.length}">${m.pasos.map(([t, x], i) => `<li style="--c:${C[i % 5]}"><i>${i + 1}</i><b>${e(t)}</b>${c(x)}</li>`).join('')}</ol>`;
  if (m.tipo === 'escalera') { const tope = Math.max(...m.series.flatMap((s) => s[1].map((x) => parseFloat(x.replace(',', '.'))))); return (c) => `<div class="escal">${m.series.map(([t, v, x], i) => `<div style="--c:${C[i]}"><h3>${e(t)}</h3><ol>${v.map((y) => `<li style="height:${46 + (parseFloat(y.replace(',', '.')) / tope) * 190}px">${e(y)}</li>`).join('')}</ol><p>${c(x)}</p></div>`).join('')}</div>`; }
  const x = (v) => 330 + ((v - m.min) / (m.max - m.min)) * 480; const alto = m.filas.length * 58 + 46;
  return () => `<svg class="g" viewBox="0 0 960 ${alto}"><line x1="${x(1)}" x2="${x(1)}" y1="6" y2="${alto - 34}" stroke="#14214a" stroke-width="2.5" stroke-dasharray="7 6"/>${m.filas.map(([t, v, a, b, rot], i) => { const y = 34 + i * 58; const col = b < 1 ? C[1] : C[3]; return `<text x="0" y="${y + 6}" font-size="18.5" font-weight="700">${e(t)}</text><line x1="${x(a)}" x2="${x(b)}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="7" stroke-linecap="round"/><circle cx="${x(v)}" cy="${y}" r="12" fill="${col}"/><text x="850" y="${y + 7}" font-size="22" font-weight="800">${e(rot)}</text>`; }).join('')}<text x="${x(1)}" y="${alto - 8}" text-anchor="middle" font-size="16" font-weight="700">1: sin diferencia</text></svg>`;
};

const unidad = (u) => {
  const fuentes = [];
  const pasar = (c) => (t) => e(t).replace(/ ?\[([a-z]?\d+(?:,[a-z]?\d+)*)\]/g, (_, g) => `<sup>${g.split(',').map((k) => { const f = datos.propias[k] || c.larga.referencias[Number(k) - 1]; let i = fuentes.findIndex((x) => x.cita === f.cita || (/doi\.org/.test(f.url || '') && x.url === f.url)); if (i < 0) i = fuentes.push(f) - 1; return i + 1; }).sort((a, b) => a - b).join(',')}</sup>`);
  const clase = (c) => {
    const p = `Unidad ${u.n} · Clase ${c.n}`; const t = pasar(c); const frases = frasesDeCierre(c.cierre.tipo, c.n - 1);
    return [
      hoja({ pildora: `${p} · 15 minutos`, titulo: `**${c.titulo}**`, clase: 'porta', color: C[(c.n - 1) % 5], pie: pieDibujo, cuerpo: `<div class="dos p"><div>${dibujo(c.dibujo)}</div><div class="col"><p class="sub">${e(c.es)}</p><div class="caja"><h3>Al terminar puedo</h3><ul class="ok">${c.puedo.map((x) => `<li>${ico.si}<span>${e(x)}</span></li>`).join('')}</ul></div><div class="nota"><h3>${mom.recuerda.nombre}, ${mom.recuerda.min} min</h3><p>${e(c.recuerda)}</p></div></div></div>` }),
      hoja({ pildora: p, titulo: '**Escucha** la visita', min: mom.escucha.min, color: C[1], pie, cuerpo: `<p class="esc">${e(c.escena)}</p><div class="ch visita">${c.dialogo.map(([q, x]) => `<div class="${q === c.dialogo[0][0] ? 'iz' : 'de'}">${cara(q, q === c.dialogo[0][0] ? C[0] : C[1])}<p><small>${e(q)}</small><strong>${e(x)}</strong></p></div>`).join('')}</div><div class="preg">${c.preguntas.map(([a], i) => `<p><i>${i + 1}</i>${e(a)}</p>`).join('')}</div>${respuestas(c.preguntas.map((x) => x[1]))}` }),
      hoja({ pildora: p, titulo: 'Cinco datos que **debes dominar**', min: mom.datos.min, color: C[2], pie: `${pie}. Los números pequeños remiten a las fuentes, al final de la unidad.`, cuerpo: `<ol class="cinco">${c.datos.map(([a, b], i) => `<li style="--c:${C[i]}"><b>${e(a)}</b><p>${t(b)}</p></li>`).join('')}</ol>` }),
      hoja({ pildora: `${p} · Míralo`, titulo: c.mira.titulo, min: mom.mira.min, color: C[0], pie, cuerpo: `${mirar(c.mira)(t)}<p class="nota">${t(c.mira.nota)}</p>` }),
      hoja({ pildora: p, titulo: '**Fíjate**: no digas eso, di esto', min: mom.fijate.min, color: C[3], pie, cuerpo: `<ul class="par3">${c.pares.map(([a, b, x]) => `<li><p class="no">${ico.no}<span>${e(a)}</span></p><p class="si">${ico.si}<span>${e(b)}</span></p><p class="por">${t(x)}</p></li>`).join('')}</ul>` }),
      hoja({ pildora: p, titulo: `Practica y **conversa con ${tutora.nombre.split(' ')[0]}**`, min: mom.practica.min, color: C[0], pie: `${pie}. ${tutora.nombre} es una tutora virtual.`, cuerpo: `<div class="dos q"><div class="col"><h3>Responde</h3><ol class="ej">${c.practica.map(([a], i) => `<li><i>${i + 1}</i><p>${e(a)}<u></u></p></li>`).join('')}</ol></div><div class="col"><h3>La tutora virtual hace de médico</h3><div class="ch tut">${c.conversa.map(([a, b]) => `<div class="iz">${foto}<p><strong>${e(a)}</strong></p></div><div class="de"><p><strong>${e(b)}</strong></p></div>`).join('')}</div></div></div>${respuestas(c.practica.map((x) => x[1]))}` }),
      hoja({ pildora: p, titulo: '**Dilo sin leer**, en un minuto', min: mom.dilo.min, color: C[4], pie, cuerpo: `${curso.condicion?.clases.includes(c.n) ? `<p class="esc">${e(curso.condicion.texto)}</p>` : ''}<p class="dilo">${e(c.dilo)}</p><div class="dos r"><div class="col"><h3>Repasa los días 1, 3 y 7</h3><ul class="ta">${c.repaso.map(([a, b]) => `<li><span>${e(a)}</span><strong>${e(b)}</strong></li>`).join('')}</ul></div><div class="col"><h3>Antes de la próxima clase</h3><p class="nota"><b>Tarea:</b> ${e(c.tarea)}</p></div></div>` }),
      hoja({ pildora: `${p} · Tu opinión`, titulo: `**${frases.saludo}**`, color: C[2], pie: `${pie}. ${tutora.nombre} es una tutora virtual. Situación ficticia.`, cuerpo: `<div class="cierre"><div class="caja"><p>${e(c.cierre.situacion)}</p><p class="preg-c">${e(c.cierre.pregunta)}</p><div class="tutora">${foto}<p><b>${e(tutora.nombre)}</b>Tutora virtual del curso</p></div></div><p class="inv">${e(frases.invitacion)}</p><p class="nota">${e(PRIVACIDAD)}</p></div>` }),
    ].join('');
  };
  const portada = hoja({ pildora: `${curso.corto} · Unidad ${u.n} de ${datos.unidades.length}`, titulo: `**${u.titulo}**`, clase: 'tapa', pie: pieDibujo, cuerpo: `<div class="dos p"><div>${dibujo(u.dibujo)}</div><div class="col"><p class="meta">${e(u.n === 1 ? curso.meta : u.es)}</p><div class="tutora">${foto}<p><b>${e(tutora.nombre)}</b>Tutora virtual del curso</p></div></div></div><ol class="cam">${u.clases.map((c, i) => `<li style="--c:${C[i]}"><i>${c.n}</i><b>${e(c.titulo)}</b><span>${e(c.es)}</span></li>`).join('')}</ol>` });
  const metodo = u.n > 1 ? '' : hoja({ pildora: 'Cómo es cada clase', titulo: '**Siete momentos** en 15 minutos', color: C[1], pie, cuerpo: `<ol class="siete">${MOMENTOS.map((m, i) => `<li style="--c:${C[i % 5]}"><i>${i + 1}</i><div><b>${m.nombre}, ${m.min}&nbsp;min</b><p>${m.que}</p></div></li>`).join('')}</ol><p class="nota">${e(curso.aviso)}</p>` });
  const clases = u.clases.map(clase).join('');
  const mision = hoja({ pildora: `Unidad ${u.n} · ${u.n === datos.unidades.length ? 'Proyecto final' : 'Misión'}`, titulo: u.n === datos.unidades.length ? '**Tu visita completa**' : '**La misión** de la unidad', color: C[2], pie, cuerpo: `<div class="caja"><h3>La situación</h3><p>${e(u.mision.situacion)}</p></div><h3>Cómo sabes que lo lograste</h3><ul class="crit">${u.mision.criterios.map((x, i) => `<li style="--c:${C[i]}">${ico.si}<span>${e(x)}</span></li>`).join('')}</ul><p class="nota">Grábala o hazla con un compañero. La tutora virtual te da comentarios, pero no califica.</p>` });
  const por = Math.ceil(fuentes.length / Math.ceil(fuentes.length / 8)); const bloques = []; for (let i = 0; i < fuentes.length; i += por) bloques.push(i);
  return portada + metodo + clases + mision + bloques.map((a) => hoja({ pildora: `Unidad ${u.n}`, titulo: '**Fuentes**', pie, cuerpo: `<ol class="fu" start="${a + 1}">${fuentes.slice(a, a + por).map((f) => `<li>${e(f.cita)}${f.urlConMarca ? '' : ` <a href="${e(f.url)}">${e(f.url)}</a>`}</li>`).join('')}</ol>` })).join('');
};

const cual = valor('--unidad');
const cuerpo = datos.unidades.filter((u) => !cual || u.n === Number(cual)).map(unidad).join('');
const problemas = await imprimir({ titulo: curso.titulo, cuerpo, salida, png: valor('--png') });
console.log(`${salida}: ${cuerpo.split('<section ').length - 1} hojas.`);
if (problemas.length) { console.error(problemas.join('\n')); process.exitCode = 1; }
