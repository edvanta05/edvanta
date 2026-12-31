/**
 * Los cursos de producto, del contenido al aula.
 *
 *   visitadores: contenido/visitadores/<id>.mjs (la clase corta) y
 *                contenido/visitadores/lecturas/<id>.mjs (su lectura)
 *   pacientes:   contenido/pacientes-producto/<id>.mjs
 *
 * En esos archivos se cita con la clave de la fuente: [m1] o [m1,r2]. Aquí
 * se numeran en Vancouver, por orden de aparición, y se arma el bloque
 * «experiencia» que dibuja el aula. Lo usan generar-migracion-producto.mjs y
 * las pruebas.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { leerExperiencia } from '../../api/lib/experiencia.js';
import { visibles } from '../../api/lib/citas-vancouver.js';
import { cargar, revisar } from './visitadores.mjs';
import { revisarTexto } from '../../src/lib/salud/normasPacientes.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const VISITADORES = ['lidocaina', 'metoprolol', 'vitamina-d', 'dapoxetina', 'bexaroteno', 'pidotimod', 'cosmeticos'];
export const PACIENTES = ['liraglutida', 'lidocaina', 'metoprolol', 'vitamina-d', 'dapoxetina', 'bexaroteno', 'pidotimod', 'interferon', 'cosmeticos'];
export const MINUTOS = { visitadores: 20, pacientes: 15 };

const CITA = /\[([a-z]{1,2}\d+(?:,[a-z]{1,2}\d+)*)\]/g;
export const textos = (x) => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(textos) : x && typeof x === 'object' ? Object.values(x).flatMap(textos) : []);
export const claves = (t) => [...String(t).matchAll(CITA)].flatMap((m) => m[1].split(','));
const sinClaves = (t) => String(t).replace(/ ?\[[a-z]{1,2}\d+(?:,[a-z]{1,2}\d+)*\]/g, '');
export const palabras = (t) => sinClaves(t).trim().split(/\s+/).filter(Boolean).length;

/** Cambia las claves por números, en el orden en que se leen, y agrega las referencias. */
export function numerar(clase, fuentes, donde) {
  const provisional = leerExperiencia({ ...clase, referencias: [{ cita: 'provisional' }] });
  const orden = [];
  const citaDe = (k) => { if (!fuentes[k]) throw new Error(`${donde}: la fuente [${k}] no existe.`); return orden.findIndex((o) => o === k || fuentes[o].cita === fuentes[k].cita); };
  for (const t of visibles(provisional)) for (const k of claves(t)) if (citaDe(k) < 0) orden.push(k);
  const texto = JSON.stringify(provisional).replace(/(\d) (%|mg\b)/g, '$1\u00a0$2').replace(CITA, (_, g) => {
    const n = [...new Set(g.split(',').map((k) => { const i = citaDe(k); if (i < 0) throw new Error(`${donde}: [${k}] solo se cita en una respuesta escondida; cítala también en la lectura.`); return i + 1; }))].sort((a, b) => a - b);
    return `[${n.join(',')}]`;
  });
  return leerExperiencia({ ...JSON.parse(texto), estiloCitas: 'vancouver', referencias: orden.map((k) => ({ cita: fuentes[k].cita, url: fuentes[k].url })) });
}

const TEXTO_DEL_DIBUJO = 'Una persona de visita médica conversa con un profesional de la salud en su lugar de trabajo.';
const DIMENSIONES = { ancho: 960, alto: 640 };
const VISITA = new Set(['Daniela', 'Camilo']);
const ROLES = { Marta: 'Química farmacéutica' };
const ICONOS_DE_DATO = ['Target', 'BarChart3', 'ClipboardCheck', 'Scale', 'Lightbulb'];
const numero = (t) => parseFloat(String(t).replace(',', '.'));
const punto = (t) => (/[.?!»]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);

/** «Míralo» como figura de la clase. */
function figura(m, despuesDe) {
  const base = { despuesDe, titulo: m.titulo, nota: m.nota };
  if (m.tipo === 'tabla') return { ...base, tipo: 'tabla', columnas: m.columnas.map((x) => x || 'Qué se compara'), filas: m.filas, alt: `Tabla: ${m.titulo}. ${m.filas.map((f) => sinClaves(f.slice(0, 2).join(': '))).join('; ')}.`.slice(0, 400) };
  if (m.tipo === 'barras') return { ...base, tipo: 'grafico', eje: m.unidad, fuente: m.nota, nota: undefined, barras: m.barras.map(([etiqueta, valor, rotulo]) => ({ etiqueta, valor, rotulo })), alt: `Gráfico, ${m.unidad}: ${m.barras.map((b) => `${b[0]}, ${b[2]}`).join('; ')}.` };
  if (m.tipo === 'pasos') return { ...base, tipo: 'linea_de_tiempo', hitos: m.pasos.map(([titulo, texto], i) => ({ cuando: `Paso ${i + 1}`, titulo, texto })), alt: `Pasos: ${m.pasos.map((p) => p[0]).join(', ')}.` };
  if (m.tipo === 'escalera') return { ...base, tipo: 'tabla', columnas: ['Para', 'Escalones, en miligramos al día', 'Ten en cuenta'], filas: m.series.map(([t, v, x]) => [t, v.join(' → '), x]), alt: `Tabla: ${m.titulo}. ${m.series.map(([t, v]) => `${t}: ${v.join(', ')}`).join('; ')}.` };
  return { ...base, tipo: 'grafico', eje: 'Razón de riesgo y su intervalo de confianza del 95 %', fuente: m.nota, nota: undefined, referencia: { valor: 1, texto: 'Sin diferencia' }, barras: m.filas.map(([etiqueta, valor, min, max, rotulo]) => ({ etiqueta, valor, min, max, rotulo })), alt: `Gráfico de razones de riesgo: ${m.filas.map((f) => `${f[0]}, ${f[4]}`).join('; ')}.` };
}

/** Una clase corta para visitadores como experiencia del aula. */
export function claseDeVisita(c, { curso, unidad, anterior, lectura }) {
  const nombres = [...new Set(c.dialogo.map(([q]) => q))];
  const id = (q) => `p${'abcd'[nombres.indexOf(q)]}`;
  const ultima = c === unidad.clases.at(-1);
  const s = lectura.length;
  const mision = c.n === 12 ? 'Tu visita completa' : 'La misión de la unidad';
  const [no, si, porque] = c.pares[2];
  const bien = { texto: si, correcta: true, retro: porque };
  const mal = { texto: no, correcta: false, retro: porque };
  return {
    duracion: MINUTOS.visitadores,
    ...(c.n === 1 ? { bienvenida: { texto: `${curso.meta} Son 12 clases de unos ${MINUTOS.visitadores} minutos. En cada una escuchas una visita, dominas cinco datos, lees por qué importan y practicas en voz alta hasta decirlo sin leer. ${curso.aviso}` } } : {}),
    objetivo: punto(c.es),
    objetivos: c.puedo,
    gancho: { titulo: c.titulo, texto: c.escena },
    activacion: [{ pregunta: c.recuerda, respuesta: anterior ? `Compara lo que dijiste con el mensaje de la clase anterior: «${anterior.dilo}» Lo que arriesgaste sobre el tema de hoy lo compruebas en esta clase.` : 'Guarda tu respuesta. Al terminar la clase vuelve a ella y mira qué le cambiarías.' }],
    ilustraciones: [{ tipo: 'lamina', despuesDe: 0, src: `/img/clases/laminas/${c.dibujo}.webp`, ...DIMENSIONES, alt: TEXTO_DEL_DIBUJO, pie: 'Personas ficticias. Ilustración creada con IA para Edvanta.' }],
    dialogos: [{
      despuesDe: 0, titulo: 'Escucha la visita', escena: `Léelo en voz alta y busca la respuesta: ${c.preguntas[0][0].charAt(0) === '¿' ? c.preguntas[0][0] : `«${c.preguntas[0][0]}»`}`,
      personajes: nombres.map((q) => ({ id: id(q), nombre: q, rol: VISITA.has(q) ? 'Visita médica' : ROLES[q] || (/^Dr/.test(q) ? 'Médico' : 'Profesional de la salud'), lado: VISITA.has(q) ? 'visitador' : 'cliente' })).map((p) => (/^Dra\./.test(p.nombre) ? { ...p, rol: 'Médica' } : p)),
      turnos: c.dialogo.map(([q, texto]) => ({ quien: id(q), texto })),
    }],
    conceptos: c.datos.map(([termino, definicion], i) => ({ icono: ICONOS_DE_DATO[i], termino, definicion })),
    secciones: ultima ? [...lectura, { titulo: mision, parrafos: [unidad.mision.situacion, 'Haz esta visita con un compañero o grábala con tu celular. Después compárala con la lista.'] }] : lectura,
    figuras: [figura(c.mira, 1), ...(ultima ? [{ despuesDe: s + 1, tipo: 'tabla', titulo: 'Cómo sabes que lo lograste', columnas: ['En tu visita', 'Listo cuando'], filas: unidad.mision.criterios.map((x, i) => [`Punto ${i + 1}`, x]), alt: 'Lista de cuatro puntos para revisar la visita de práctica.' }] : [])],
    pausas: [{ despuesDe: s, pregunta: '¿Cuál de estas dos frases puedes decir en una visita?', opciones: c.n % 2 ? [bien, mal] : [mal, bien], objetivo: 1 }],
    practica: {
      titulo: 'Practica y conversa', enunciado: 'Responde en voz alta, sin mirar. Las pistas son preguntas que te puede hacer un profesional, con el comienzo de la respuesta.',
      preguntas: c.practica.map(([p]) => p), pistas: c.conversa.map(([a, b]) => `${a.startsWith('¿') ? a : `«${a}»`} Empieza así: «${b}»`), solucion: c.practica.map(([p, r]) => `**${p}** ${r}`), objetivo: c.puedo.map((_, i) => i + 1),
    },
    errores: c.pares.map(([mal, bien, porque]) => ({ error: `«${mal}»`, correccion: `Mejor: «${bien}» ${porque}` })),
    comprueba: [...c.preguntas, ...c.repaso].map(([pregunta, respuesta]) => ({ pregunta, respuesta })),
    resumen: [`Dilo sin leer: «${curso.condicion?.clases.includes(c.n) ? `${curso.condicion.texto} ` : ''}${c.dilo}»`, `Tarea: ${c.tarea.charAt(0).toLowerCase()}${c.tarea.slice(1)}`],
    keywords: [sinClaves(c.titulo), curso.corto],
  };
}

/** Curso de visitadores listo para el aula: { curso, clases: [{ n, titulo, datos }], fallas }. */
export async function cursoDeVisita(id) {
  const d = await cargar(id);
  const archivo = path.join(raiz, 'contenido', 'visitadores', 'lecturas', `${id}.mjs`);
  const fallas = revisar(d);
  if (!existsSync(archivo)) return { curso: d.curso, clases: [], fallas: [...fallas, `Falta contenido/visitadores/lecturas/${id}.mjs.`] };
  const { default: lecturas } = await import(pathToFileURL(archivo).href);
  if (lecturas.length !== 12) fallas.push(`Van 12 lecturas y hay ${lecturas.length}.`);
  const planas = d.unidades.flatMap((u) => u.clases.map((c) => ({ c, u })));
  const clases = planas.map(({ c, u }, i) => {
    const lectura = lecturas[i] || [];
    const donde = `${id}, clase ${c.n}`;
    fallas.push(...revisarLectura(lectura, d, donde, { min: 280, max: 520 }));
    try { return { n: c.n, datos: numerar(claseDeVisita(c, { curso: d.curso, unidad: u, anterior: planas[i - 1]?.c, lectura }), d.propias, donde) }; } catch (e) { fallas.push(`${donde}: ${e.message}${e.field ? ` (${e.field})` : ''}`); return null; }
  }).filter(Boolean);
  return { curso: d.curso, clases, fallas };
}

const RELLENO = /\b(es importante destacar|cabe (?:destacar|resaltar)|en este sentido|hoy en día|juega un papel|un papel (?:clave|fundamental|crucial)|en (?:resumen|conclusión),|sin duda|es fundamental)\b/i;
const PROMESAS = /garantiz|sin riesgo|100 ?% segur|milagr|la mejor opción/i;
export const MARCAS = /saxenda|victoza|liratida|ozempic|wegovy|rybelsus|trulicity|byetta|betaloc|lopres|\btoprol|betaprol|priligy|adimod|targretin|relax elixir|versatis|lidoderm|pharmarket/i;
const cifras = (t) => [...sinClaves(t).matchAll(/\d+(?:[.,]\d+)*/g)].map((m) => m[0].replace(/^(\d+)\.(\d{3})$/, '$1$2').replace(/,0$/, ''));
const LETRAS = { dos: '2', tres: '3', cuatro: '4', cinco: '5', seis: '6', siete: '7', ocho: '8', nueve: '9', diez: '10', once: '11', doce: '12', quince: '15', veinte: '20', treinta: '30' };
const dichas = (f) => new Set(f.dice.flatMap((d) => cifras(`${d.es || d} ${d.literal || ''}`).concat([...`${d.es || d}`.toLowerCase().matchAll(/\p{L}+/gu)].map((m) => LETRAS[m[0]]).filter(Boolean))));

/** Toda cifra de una frase tiene que estar en una fuente citada en ese párrafo. */
function cifrasSinRespaldo(t, fuentes) {
  const ks = claves(t);
  const hay = new Set(ks.flatMap((k) => (fuentes[k] ? [...dichas(fuentes[k])] : [])));
  return cifras(t).filter((x) => !hay.has(x) && !/^[0-6]$/.test(x));
}

export function revisarLectura(lectura, { propias, derivadas = {} }, donde, { min, max }) {
  const f = [];
  const n = lectura.reduce((s, x) => s + palabras(x.parrafos.join(' ')), 0);
  if (n < min || n > max) f.push(`${donde}: la lectura tiene ${n} palabras; van de ${min} a ${max}.`);
  if (lectura.length < 2 || lectura.length > 4) f.push(`${donde}: van de 2 a 4 secciones.`);
  for (const t of lectura.flatMap((x) => x.parrafos)) {
    const numeroDeClase = Number(donde.match(/clase (\d+)/)?.[1]);
    for (const x of cifrasSinRespaldo(t, propias)) if (!(x in (derivadas[numeroDeClase] || {}))) f.push(`${donde}: ${x} no está en las fuentes que cita ese párrafo. «${t.slice(0, 90)}…»`);
    f.push(...tono(t, donde));
  }
  return f;
}

function tono(t, donde) {
  const f = [];
  if (RELLENO.test(t)) f.push(`${donde}: frase de relleno. «${t.match(RELLENO)[0]}»`);
  if (PROMESAS.test(t)) f.push(`${donde}: promesa. «${t.match(PROMESAS)[0]}»`);
  if (MARCAS.test(t)) f.push(`${donde}: nombra una marca. «${t.match(MARCAS)[0]}»`);
  for (const o of sinClaves(t).split(/(?<=[.?!»])\s+/)) if (palabras(o) > 34) f.push(`${donde}: frase de ${palabras(o)} palabras. «${o.slice(0, 70)}…»`);
  return f;
}

/** Curso para pacientes: el archivo ya viene con la forma de la experiencia. */
export async function cursoDePacientes(id) {
  const archivo = path.join(raiz, 'contenido', 'pacientes-producto', `${id}.mjs`);
  if (!existsSync(archivo)) return { curso: { id }, clases: [], fallas: [`Falta contenido/pacientes-producto/${id}.mjs.`] };
  const { CURSO, FUENTES, CLASES } = await import(pathToFileURL(archivo).href);
  const fallas = [];
  if (CLASES.length !== 9) fallas.push(`${id}: van 9 clases y hay ${CLASES.length}.`);
  for (const [k, f] of Object.entries(FUENTES)) if (!/^https:\/\//.test(f.url || '') || !f.cita || !f.dice?.length) fallas.push(`${id}: la fuente [${k}] necesita cita, url y lo que dice.`);
  const clases = CLASES.map(({ titulo, ...x }, i) => {
    const donde = `${id} pacientes, clase ${i + 1}`;
    const lectura = x.secciones || [];
    fallas.push(...revisarLectura(lectura, { propias: FUENTES }, donde, { min: 380, max: 750 }));
    for (const [k, a, b] of [['objetivos', 2, 3], ['activacion', 1, 1], ['conceptos', 3, 4], ['figuras', 1, 3], ['pausas', 1, 2], ['errores', 3, 3], ['comprueba', 4, 5], ['resumen', 3, 4]]) { const n = (x[k] || []).length; if (n < a || n > b) fallas.push(`${donde}: «${k}» lleva de ${a} a ${b} y tiene ${n}.`); }
    if (!x.caso && !x.practica) fallas.push(`${donde}: falta un caso o una práctica.`);
    if (!x.bienvenida?.texto || !x.objetivo) fallas.push(`${donde}: faltan la bienvenida o el objetivo.`);
    const { secciones, keywords, ...resto } = x;
    for (const t of textos(resto)) fallas.push(...tono(t, donde));
    for (const t of [...(x.conceptos || []).map((c) => c.definicion), ...(x.errores || []).map((e) => `${e.error} ${e.correccion}`), ...(x.figuras || []).map((g) => textos(g).join(' ')), ...(x.resumen || [])]) if (claves(t).length) for (const n of cifrasSinRespaldo(t, FUENTES)) fallas.push(`${donde}: ${n} no está en la fuente que cita. «${t.slice(0, 90)}…»`);
    for (const h of revisarTexto(textos({ titulo, ...x }).join('\n'))) fallas.push(`${donde}: ${h.porque} «${h.contexto}»`);
    try { return { n: i + 1, titulo, datos: numerar({ duracion: MINUTOS.pacientes, ...x, bienvenida: { texto: x.bienvenida?.texto, ...(i ? { titulo: 'En esta clase' } : {}) } }, FUENTES, donde) }; } catch (e) { fallas.push(`${donde}: ${e.message}${e.field ? ` (${e.field})` : ''}`); return null; }
  }).filter(Boolean);
  const usadas = new Set(textos(CLASES).flatMap(claves));
  for (const k of Object.keys(FUENTES)) if (/^k/.test(k) && !usadas.has(k)) fallas.push(`${id}: la fuente [${k}] no se usa.`);
  return { curso: CURSO, clases, fallas: [...new Set(fallas)] };
}
