/** De un contenido a una propuesta: arma la petición, la reparte si es larga, valida y busca fuentes. */
import { cargarReferencias, citaDe } from '../citar.js';
import { FORMATOS } from '../formatos.js';
import { buscarFuera } from '../referencias/biblioteca.js';
import { AGENTES, esquemaDe, sistemaDe } from './agentes.js';
import { textosParaIA, clavesDeBloque, validarRespuesta } from './validar.js';
import { revisarCitas } from './vancouver.js';

const POR_PARTE = 48_000; // caracteres
const POR_TOKEN = 3.2; // en español, aproximado
const SISTEMA = 1500; // tokens de instrucciones y esquema

/** Tokens aproximados de una petición, a partir de los caracteres del contenido. */
export function estimar(caracteres, agente, { supervisar = false } = {}) {
  const a = AGENTES[agente];
  if (a.sinModelo) return { entrada: 0, salida: 0 };
  const partes = Math.max(1, Math.ceil(caracteres / POR_PARTE));
  const texto = caracteres / POR_TOKEN;
  const cambia = texto * a.salida;
  const r = { entrada: texto * 1.15 + SISTEMA * partes, salida: cambia * 1.2 + 1500 * partes };
  if (supervisar) { r.entrada += cambia * 2.2 + 500; r.salida += 700; }
  return { entrada: Math.round(r.entrada), salida: Math.round(r.salida) };
}

// «<» escapado: nada del contenido puede cerrar la etiqueta que lo envuelve.
const envolver = (etiqueta, v) => `<${etiqueta}>\n${JSON.stringify(v).replace(/</g, '\\u003c')}\n</${etiqueta}>`;

function repartir(textos) {
  const partes = [[]]; let n = 0;
  for (const t of textos) {
    if (n && n + t.texto.length > POR_PARTE) { partes.push([]); n = 0; }
    partes[partes.length - 1].push(t); n += t.texto.length;
  }
  return partes;
}

async function referenciasDe(db, formato, datos) {
  const ids = FORMATOS[formato].referenciasCitadas(datos);
  const m = await cargarReferencias(db, ids);
  if (formato !== 'monografia' && ids.length) return ids.filter((id) => m.has(id)).slice(0, 150).map((id) => ({ marca: `[@${id}]`, cita: citaDe(m.get(id)).slice(0, 400) }));
  return FORMATOS[formato].fuentes(datos).slice(0, 150).map((r, i) => ({ marca: `[${i + 1}]`, cita: String(r.cita).slice(0, 400) }));
}

/**
 * c: el contenido (fila de la base). `completar` cobra y registra cada
 * petición; `red`: { fetch } para las búsquedas de fuentes.
 */
export async function proponer(db, { c, agente, instruccion, supervisar, completar, red }) {
  const a = AGENTES[agente];
  if (a.sinModelo) return revisarCitas(db, { formato: c.formato, datos: c.datos });
  const { textos, reservados } = textosParaIA(c.formato, c.datos);
  const total = { cambios: [], descartados: [], advertencias: [], busquedas: [] };
  if (reservados) total.advertencias.push({ ruta: null, de: 'sistema', mensaje: `${reservados === 1 ? 'Un texto no se envió' : `${reservados} textos no se enviaron`} al agente: ${reservados === 1 ? 'es un testimonio o tiene' : 'son testimonios o tienen'} datos de contacto o de una persona.` });
  if (!textos.length) return { ...total, advertencias: [...total.advertencias, { ruta: null, de: 'sistema', mensaje: 'No hay textos para revisar.' }] };
  const referencias = await referenciasDe(db, c.formato, c.datos);
  const claves = clavesDeBloque(c.formato, c.datos);
  // El bloque de cada texto, para que «despuesDe» se pueda ubicar.
  const bloques = a.produce === 'bloques' ? claves.map((clave, i) => ({ clave, textos: `bloques.${i}.` })) : undefined;
  const partes = a.produce === 'seo' ? [repartir(textos)[0]] : repartir(textos);
  for (const [i, parte] of partes.entries()) {
    const contenido = { titulo: c.titulo, tipo: c.tipo, audiencia: c.audiencia, ...(partes.length > 1 ? { parte: `${i + 1} de ${partes.length}` } : {}), ...(a.produce === 'seo' ? { seoActual: { titulo: c.seo?.titulo || '', descripcion: c.seo?.descripcion || '', palabraClave: c.seo?.palabraClave || '' } } : {}), ...(bloques ? { bloques } : {}), textos: parte.map((t) => ({ ruta: t.ruta, texto: t.texto })), referencias };
    const tokens = parte.reduce((s, t) => s + t.texto.length, 0) / POR_TOKEN;
    const respuesta = await completar({
      agente, sistema: sistemaDe(agente), esquema: esquemaDe(agente), maxTokens: Math.round(Math.min(64_000, 12_000 + tokens * 2.5)),
      mensajes: [{ role: 'user', content: `${envolver('contenido', contenido)}\n\n${envolver('peticion', instruccion || 'Haz la revisión completa de tu papel.')}` }],
    });
    const v = validarRespuesta({ formato: c.formato, datos: c.datos, seo: c.seo || {}, textos: parte, respuesta });
    for (const k of Object.keys(total)) total[k].push(...v[k]);
  }
  const permitidos = { textos: 'texto', seo: 'seo', bloques: 'bloque' }[a.produce];
  total.cambios = total.cambios.filter((x) => x.tipo === permitidos).map((x, i) => ({ ...x, id: `${x.tipo[0]}${i + 1}` }));
  total.busquedas = total.busquedas.slice(0, 3);

  const revisables = total.cambios.filter((x) => x.tipo !== 'bloque');
  if (supervisar && revisables.length) {
    const r = await completar({
      agente: 'supervisor', sistema: sistemaDe('supervisor'), esquema: esquemaDe('supervisor'), maxTokens: 12_000,
      mensajes: [{ role: 'user', content: envolver('contenido', { titulo: c.titulo, audiencia: c.audiencia, propuestoPor: a.nombre, cambios: revisables.map((x) => ({ id: x.id, antes: x.antes, despues: x.despues })) }) }],
    });
    for (const o of Array.isArray(r?.observaciones) ? r.observaciones : []) total.cambios.find((x) => x.id === o?.id)?.alertas.push({ tipo: 'supervisor', mensaje: `Supervisor: ${String(o.mensaje || '').slice(0, 600)}` });
  }
  total.supervisada = Boolean(supervisar);

  for (const b of total.busquedas) {
    try { b.candidatos = (await buscarFuera(db, b.fuente, b.consulta, red)).slice(0, 4).map(({ resumen, ...x }) => x); } catch { b.candidatos = null; } // la base no respondió: queda la consulta
  }
  return total;
}
