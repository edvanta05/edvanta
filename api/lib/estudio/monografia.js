/**
 * ============================================================
 *  monografia.js — La monografía del vademécum, editable
 *
 *  Conserva la forma de src/data/vademecum (así la página pública es la
 *  misma) y suma los campos estructurados que antes quedaban sueltos en
 *  el texto: estructura química, indicaciones por jurisdicción, próxima
 *  actualización. Los textos son planos, con citas [n]; nunca HTML.
 * ============================================================
 */
import { enlaceSeguro, medioSeguro } from './documento.js';

/** Las secciones de una monografía. `clave`: las que no pueden faltar. */
export const SECCIONES = [
  ['farmacoquimica', 'Farmacoquímica y estructura química', true],
  ['farmacodinamia', 'Farmacodinamia', true],
  ['farmacocinetica', 'Farmacocinética', true],
  ['indicaciones', 'Indicaciones por jurisdicción', true],
  ['posologia', 'Posología', true],
  ['contraindicaciones-y-advertencias', 'Contraindicaciones y advertencias', true],
  ['interacciones', 'Interacciones', true],
  ['reacciones-adversas', 'Reacciones adversas', true],
  ['embarazo-y-lactancia', 'Embarazo y lactancia', true],
  ['uso-pediatrico-y-geriatrico', 'Uso pediátrico y geriátrico', false],
  ['insuficiencia-renal-y-hepatica', 'Insuficiencia renal y hepática', false],
  ['evidencia', 'Evidencia clínica', true],
  ['monitorizacion', 'Monitorización', false],
  ['regulacion', 'Información regulatoria', true],
  ['atencion-farmaceutica', 'Atención farmacéutica y modelo de Minnesota', true],
  ['prm', 'Problemas relacionados con medicamentos', false],
  ['experiencia-farmacoterapeutica', 'Experiencia farmacoterapéutica', true],
  ['educacion-del-paciente', 'Educación del paciente', false],
];

const cad = (v, max) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '').slice(0, max);
const uno = (v, max) => cad(v, max).replace(/\s*\n\s*/g, ' ');
const lista = (v, n) => (Array.isArray(v) ? v.slice(0, n) : []);
const icono = (v) => (/^[A-Za-z0-9]{1,40}$/.test(v || '') ? { icono: v } : {});
const num = (v) => (Number.isFinite(Number(v)) && v !== '' && v !== null ? Number(v) : 0);

const BLOQUE = {
  subtitulo: (v) => uno(v, 300),
  nota: (v) => cad(v, 4000),
  lista: (v) => lista(v, 60).map((t) => cad(t, 3000)),
  pasos: (v) => lista(v, 60).map((t) => cad(t, 3000)),
  tabla: (v) => {
    const columnas = lista(v?.columnas, 10).map((t) => uno(t, 300));
    return { columnas, filas: lista(v?.filas, 120).map((f) => Array.from({ length: columnas.length }, (_, i) => cad(f?.[i], 3000))) };
  },
  alerta: (v) => ({ tono: ['alto', 'medio', 'bajo', 'info'].includes(v?.tono) ? v.tono : 'medio', titulo: uno(v?.titulo, 300), texto: cad(v?.texto, 3000) }),
  claves: (v) => lista(v, 12).map((c) => ({ ...icono(c?.icono), titulo: uno(c?.titulo, 200), texto: cad(c?.texto, 1500) })),
  mapa: (v) => ({ centro: uno(v?.centro, 200), ramas: lista(v?.ramas, 10).map((r) => ({ titulo: uno(r?.titulo, 200), ...icono(r?.icono), nodos: lista(r?.nodos, 10).map((t) => uno(t, 300)) })) }),
  triangulo: (v) => ({ titulo: uno(v?.titulo, 300), centro: uno(v?.centro, 200), vertices: lista(v?.vertices, 3).map((x) => ({ titulo: uno(x?.titulo, 200), ...icono(x?.icono), texto: cad(x?.texto, 1500) })) }),
  ciclo: (v) => ({ titulo: uno(v?.titulo, 300), centro: uno(v?.centro, 200), pasos: lista(v?.pasos, 8).map((x) => ({ titulo: uno(x?.titulo, 200), ...icono(x?.icono), texto: cad(x?.texto, 1500) })) }),
  barras: (v) => ({
    titulo: uno(v?.titulo, 300),
    ...(v?.unidad ? { unidad: Array.isArray(v.unidad) ? v.unidad.slice(0, 2).map((t) => uno(t, 40)) : uno(v.unidad, 40) } : {}),
    datos: lista(v?.datos, 20).map((x) => ({ etiqueta: uno(x?.etiqueta, 200), valor: num(x?.valor), ...(x?.texto ? { texto: cad(x.texto, 600) } : {}) })),
    ...(v?.nota ? { nota: cad(v.nota, 1500) } : {}),
  }),
  quiz: (v) => ({ pregunta: cad(v?.pregunta, 1500), opciones: lista(v?.opciones, 6).map((o) => ({ texto: cad(o?.texto, 800), correcta: o?.correcta === true, retro: cad(o?.retro, 1500) })) }),
  cta: (v) => ({ ...(v?.etiqueta ? { etiqueta: uno(v.etiqueta, 120) } : {}), titulo: uno(v?.titulo, 200), texto: cad(v?.texto, 1200), url: enlaceSeguro(v?.url), ...icono(v?.icono), ...(v?.compra === true ? { compra: true } : {}), ...(v?.boton ? { boton: uno(v.boton, 80) } : {}) }),
};
export const CLASES_DE_BLOQUE = ['parrafo', ...Object.keys(BLOQUE)];

const leerBloque = (b) => {
  if (typeof b === 'string') return cad(b, 8000);
  const k = b && typeof b === 'object' ? Object.keys(BLOQUE).find((x) => x in b) : null;
  return k ? { [k]: BLOQUE[k](b[k]) } : null;
};

export function leerMonografia(m = {}) {
  const grupo = m.tipo === 'grupo';
  const opcionales = {};
  // Campos estructurados nuevos; solo se escriben si tienen algo.
  if (m.dci) opcionales.dci = uno(m.dci, 200);
  if (m.formula) opcionales.formula = uno(m.formula, 200);
  if (m.pesoMolecular) opcionales.pesoMolecular = uno(m.pesoMolecular, 60);
  if (/^[A-Za-z0-9@+\-[\]()=#$/\\%.:*]{1,1200}$/.test(m.smiles || '')) opcionales.smiles = m.smiles;
  if (medioSeguro(m.estructura?.src)) opcionales.estructura = { src: medioSeguro(m.estructura.src), alt: uno(m.estructura.alt, 300) };
  if (Array.isArray(m.jurisdicciones) && m.jurisdicciones.length) {
    opcionales.jurisdicciones = lista(m.jurisdicciones, 12).map((j) => ({ pais: uno(j?.pais, 80), entidad: uno(j?.entidad, 80), estado: uno(j?.estado, 160), indicacion: cad(j?.indicacion, 2000) }));
  }
  for (const k of ['autor', 'revisor', 'segundoRevisor', 'reviewedAt']) if (m[k]) opcionales[k] = uno(m[k], 200);
  if (enlaceSeguro(m.revisorUrl)) opcionales.revisorUrl = enlaceSeguro(m.revisorUrl);
  if (m.paraPacientes) opcionales.paraPacientes = cad(m.paraPacientes, 6000);
  return {
    tipo: grupo ? 'grupo' : 'medicamento',
    slug: uno(m.slug, 200), nombre: uno(m.nombre, 200), titulo: uno(m.titulo, 300),
    ...(grupo ? {} : {
      grupo: uno(m.grupo, 200), clase: uno(m.clase, 400), atc: uno(m.atc, 80),
      ...(Array.isArray(m.marcas) ? { marcas: lista(m.marcas, 30).map((t) => uno(t, 120)).filter(Boolean) } : {}), vias: lista(m.vias, 15).map((t) => uno(t, 80)).filter(Boolean),
      mecanismo: cad(m.mecanismo, 3000), resumenCorto: cad(m.resumenCorto, 800),
    }),
    actualizado: /^\d{4}-\d{2}-\d{2}$/.test(m.actualizado || '') ? m.actualizado : null,
    resumen: cad(m.resumen, 5000),
    datosClave: lista(m.datosClave, 30).map((d) => [uno(d?.[0], 200), cad(d?.[1], 1500)]),
    secciones: lista(m.secciones, 40).map((s) => ({
      id: /^[a-z0-9-]{1,100}$/.test(s?.id || '') ? s.id : 'seccion', titulo: uno(s?.titulo, 300),
      ...(s?.destacado ? { destacado: true } : {}), bloques: lista(s?.bloques, 120).map(leerBloque).filter((b) => b !== null),
    })),
    referencias: lista(m.referencias, 120).map((r) => ({ texto: cad(r?.texto, 2000), ...(/^https?:\/\//i.test(r?.url || '') ? { url: enlaceSeguro(r.url) } : {}), ...(Number.isInteger(r?.refId) ? { refId: r.refId } : {}) })),
    enlaces: lista(m.enlaces, 60).map((e) => [uno(e?.[0], 300), enlaceSeguro(e?.[1])]).filter((e) => e[0] && e[1]),
    seo: { titulo: uno(m.seo?.titulo, 160), descripcion: uno(m.seo?.descripcion, 400) },
    ...opcionales,
  };
}

/** Textos con cita posible, en el orden en que se guardan. */
export function textosCitables(m) {
  const salida = [];
  const ver = (v) => { if (typeof v === 'string') salida.push(v); else if (Array.isArray(v)) v.forEach(ver); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!['icono', 'url', 'tono', 'id'].includes(k)) ver(x); }); };
  ver(m.resumen); ver(m.datosClave); ver(m.jurisdicciones); m.secciones.forEach((s) => ver(s.bloques));
  return salida;
}

const conTexto = (v) => (typeof v === 'string' ? Boolean(v.trim()) : v && typeof v === 'object' ? Object.values(v).some(conTexto) : false);

export function problemasDeMonografia(m, { numerosEn }) {
  const p = [];
  const falta = (v, ruta, nombre) => { if (!String(v || '').trim()) p.push({ ruta, mensaje: `Falta «${nombre}».` }); };
  falta(m.nombre, 'nombre', 'Nombre'); falta(m.titulo, 'titulo', 'Título'); falta(m.resumen, 'resumen', 'Resumen');
  if (m.tipo === 'medicamento') {
    falta(m.clase, 'clase', 'Clase farmacológica'); falta(m.atc, 'atc', 'Código ATC'); falta(m.grupo, 'grupo', 'Grupo terapéutico'); falta(m.mecanismo, 'mecanismo', 'Mecanismo de acción');
    for (const [id, titulo, clave] of SECCIONES) {
      const i = m.secciones.findIndex((s) => s.id === id);
      if (clave && (i < 0 || !conTexto(m.secciones[i].bloques))) p.push({ ruta: i < 0 ? 'secciones' : `secciones.${i}`, mensaje: i < 0 ? `Falta la sección «${titulo}».` : `La sección «${titulo}» está vacía.` });
    }
  }
  if (m.estructura && !m.estructura.alt.trim()) p.push({ ruta: 'estructura', mensaje: 'La imagen de la estructura necesita un texto alternativo.' });
  m.secciones.forEach((s, i) => s.bloques.forEach((b, j) => {
    if (b.quiz && !b.quiz.opciones.some((o) => o.correcta)) p.push({ ruta: `secciones.${i}.bloques.${j}`, mensaje: `Una pregunta de «${s.titulo}» no tiene respuesta correcta.` });
    if (b.cta && !b.cta.url) p.push({ ruta: `secciones.${i}.bloques.${j}`, mensaje: `Una invitación de «${s.titulo}» no tiene dirección.` });
  }));
  const ids = m.secciones.map((s) => s.id);
  if (new Set(ids).size !== ids.length) p.push({ ruta: 'secciones', mensaje: 'Hay dos secciones con la misma clave.' });
  const n = m.referencias.length;
  if (!n) p.push({ ruta: 'referencias', mensaje: 'Una monografía no se publica sin referencias.' });
  m.referencias.forEach((r, i) => { if (!r.texto.trim()) p.push({ ruta: `referencias.${i}`, mensaje: `La referencia ${i + 1} está vacía.` }); });
  const sinFuente = [...new Set(textosCitables(m).flatMap(numerosEn).filter((x) => x < 1 || x > n))];
  if (sinFuente.length) p.push({ ruta: 'referencias', mensaje: `El texto cita fuentes que no están en la lista: ${sinFuente.join(', ')}.` });
  return p;
}

export function monografiaNueva({ nombre, slug }) {
  return leerMonografia({ tipo: 'medicamento', slug, nombre, titulo: `${nombre}: farmacología, evidencia y atención farmacéutica`, secciones: SECCIONES.filter(([, , c]) => c).map(([id, titulo]) => ({ id, titulo, bloques: [''] })) });
}
