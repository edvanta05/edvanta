/**
 * ============================================================
 *  biblioteca.js — Las referencias científicas de Studio
 *
 *  Los datos de una referencia salen de su base (PubMed, Crossref…) o los
 *  escribe una persona; nunca un modelo. «Verificada» significa una de dos
 *  cosas: la base confirmó que existe y coincide, o una persona con permiso
 *  la abrió y lo declaró, con su nombre y la fecha.
 * ============================================================
 */
import { audit } from '../../audit.js';
import { many, one, whereBuilder } from '../../db.js';
import { badRequest, bogotaYmd, conflict, forbidden, notFound, oneOf, pageResult, paging, str } from '../../http.js';
import { MARCA } from '../../../estudio/citas.js';
import { enlaceDeReferencia } from '../../../estudio/vancouver.js';
import { citaDe, cargarReferencias } from '../citar.js';
import { huellaDeContenido } from '../contenidos.js';
import { FORMATOS } from '../formatos.js';
import { exigir, exigirCurso } from '../permisos.js';
import { existeDoi } from './crossref.js';
import { comprobarEnlace } from './enlaces.js';
import { buscarEn, FUENTES } from './fuentes.js';
import { claveDeTitulo, leerDoi, leerNct, leerPmid, parecido } from './normalizar.js';
import { organismoDe } from './organismos.js';
import { FuenteNoDisponible } from './red.js';

export const TIPOS_REF = { articulo: 'Artículo', libro: 'Libro', capitulo: 'Capítulo de libro', norma: 'Norma', guia: 'Guía o lineamiento', ensayo: 'Ensayo clínico', web: 'Página web', informe: 'Informe' };
export const ESTADOS_REF = { pendiente: 'Pendiente de verificar', verificada: 'Verificada', no_encontrada: 'No encontrada', retractada: 'Retractada' };

// Lo que describe la obra. Cambiarlo a mano invalida la verificación.
const OBRA = ['tipo', 'titulo', 'autores', 'anio', 'fecha_publicacion', 'revista', 'volumen', 'numero', 'paginas', 'editorial', 'ciudad', 'edicion', 'organismo', 'jurisdiccion', 'doi', 'pmid', 'pmcid', 'nct', 'isbn', 'url'];
const EXTRA = ['resumen', 'licencia', 'acceso_abierto'];
const NOMBRE_DE = `NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '')`;
const redDe = (red) => ({ fetch: red?.fetch, ...(red?.esperaMs !== undefined ? { esperaMs: red.esperaMs } : {}) });

export function presentar(r) {
  return {
    ...Object.fromEntries([...OBRA, ...EXTRA].map((k) => [k, r[k] ?? null])),
    id: r.id, vigenteId: r.vigente_id ?? r.id, cita: citaDe(r), citaLibre: r.cita_libre || null, url: enlaceDeReferencia(r), urlPropia: r.url || null,
    estado: r.estado, estadoNombre: ESTADOS_REF[r.estado], tipoNombre: TIPOS_REF[r.tipo], fuente: r.fuente, fuenteNombre: FUENTES[r.fuente]?.nombre || 'Registro manual',
    organismoOficial: organismoDe(r.url)?.nombre || null, fechaConsulta: r.fecha_consulta, verificacion: r.verificacion || null,
    verificadaEn: r.verificada_en, verificadaPor: r.verificada_por_nombre || null, notas: r.notas, archivada: Boolean(r.archivada_en), fusionadaEn: r.fusionada_en || null,
    ...(r.usos !== undefined ? { usos: r.usos } : {}), creadaEn: r.created_at, actualizadaEn: r.updated_at,
  };
}

const USOS = `(SELECT count(*)::int FROM aula_studio_contenido_referencias cr WHERE cr.referencia_id = r.id) + (SELECT count(*)::int FROM aula_studio_preguntas p WHERE r.id = ANY(p.referencias))`;
const SELECT = `SELECT r.*, ${NOMBRE_DE} AS verificada_por_nombre, ${USOS} AS usos FROM aula_studio_referencias r LEFT JOIN aula_users u ON u.id = r.verificada_por`;

// ── Leer ────────────────────────────────────────────────────
export async function listarReferencias(db, query) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const w = whereBuilder();
  w.and(query.archivadas === '1' ? 'r.archivada_en IS NOT NULL AND r.fusionada_en IS NULL' : 'r.archivada_en IS NULL');
  if (query.estado) w.and(`r.estado = ${w.param(String(query.estado))}`);
  if (query.tipo) w.and(`r.tipo = ${w.param(String(query.tipo))}`);
  if (query.fuente) w.and(`r.fuente = ${w.param(String(query.fuente))}`);
  if (query.uso === 'sin') w.and(`${USOS} = 0`);
  if (query.uso === 'con') w.and(`${USOS} > 0`);
  if (query.q) {
    for (const palabra of String(query.q).slice(0, 200).split(/\s+/).filter(Boolean).slice(0, 8)) {
      const q = w.param(`%${palabra.replace(/[\\%_]/g, '\\$&')}%`);
      w.and(`concat_ws(' ', r.titulo, r.autores::text, r.revista, r.organismo, r.anio, r.doi, r.pmid, r.nct, r.cita_libre, r.url) ILIKE ${q}`);
    }
  }
  const { total } = await one(db, `SELECT count(*)::int AS total FROM aula_studio_referencias r ${w.sql}`, w.params);
  const filas = await many(db, `${SELECT} ${w.sql} ORDER BY ${query.orden === 'titulo' ? 'r.titulo' : query.orden === 'anio' ? 'r.anio DESC NULLS LAST' : 'r.updated_at DESC'}, r.id DESC LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  const cuentas = await many(db, 'SELECT estado, count(*)::int AS n FROM aula_studio_referencias WHERE archivada_en IS NULL GROUP BY 1');
  return { ...pageResult(filas.map(presentar), total, p), cuentas: Object.fromEntries(cuentas.map((x) => [x.estado, x.n])), tipos: TIPOS_REF, estados: ESTADOS_REF, fuentes: { manual: 'Registro manual', ...Object.fromEntries(Object.entries(FUENTES).map(([k, f]) => [k, f.nombre])) } };
}

export async function variasReferencias(db, ids) {
  const m = await cargarReferencias(db, ids);
  return ids.filter((id) => m.has(id)).map((id) => presentar(m.get(id)));
}

async function cargarRef(db, id, { bloquear = false } = {}) {
  if (bloquear) await db.query('SELECT id FROM aula_studio_referencias WHERE id = $1 FOR UPDATE', [id]);
  const r = await one(db, `${SELECT} WHERE r.id = $1`, [id]);
  if (!r) throw notFound('No encontramos esa referencia.');
  return r;
}

/** Dónde se usa. Los contenidos fuera del alcance de la persona solo se cuentan. */
export async function usosDe(db, id, studio) {
  const contenidos = await many(db, `SELECT c.id, c.titulo, c.tipo, c.estado, c.course_id, cr.orden, c.version_publicada_id IS NOT NULL AS publicado
    FROM aula_studio_contenido_referencias cr JOIN aula_studio_contenidos c ON c.id = cr.contenido_id WHERE cr.referencia_id = $1 ORDER BY c.titulo`, [id]);
  const { n: preguntas } = await one(db, 'SELECT count(*)::int AS n FROM aula_studio_preguntas WHERE $1 = ANY(referencias)', [id]);
  const visibles = contenidos.filter((c) => !studio.cursos || studio.cursos.includes(Number(c.course_id)));
  return { contenidos: visibles.map(({ course_id: _c, ...c }) => c), otros: contenidos.length - visibles.length, preguntas };
}

export async function obtenerReferencia(db, id, studio) {
  return { ...presentar(await cargarRef(db, id)), uso: await usosDe(db, id, studio) };
}

/** Con cursos asignados no se cambia una referencia que también usan otros. */
async function exigirAlcance(db, id, studio) {
  if (studio.cursos && (await usosDe(db, id, studio)).otros) throw forbidden('Esta referencia también se cita en contenidos fuera de tus cursos. Pide el cambio a quien edita la biblioteca.');
}

// ── Escribir ────────────────────────────────────────────────
const corto = (b, k, nombre, max = 300) => str(b[k], k, nombre, { max, optional: true });
function leerAutores(v) {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v) || v.length > 1000) throw badRequest('La lista de autores no es válida.', { field: 'autores' });
  return v.map((a) => (a?.grupo ? { grupo: String(a.grupo).trim().slice(0, 300) } : { apellido: String(a?.apellido || '').trim().slice(0, 160), iniciales: String(a?.iniciales || '').trim().slice(0, 12) })).filter((a) => a.grupo || a.apellido);
}
function leerObra(b) {
  const doi = b.doi ? leerDoi(b.doi) : null;
  if (b.doi && !doi) throw badRequest('El DOI no es válido. Empieza por 10., por ejemplo 10.1056/NEJMoa2034577.', { field: 'doi' });
  const pmid = b.pmid ? leerPmid(b.pmid) : null;
  if (b.pmid && !pmid) throw badRequest('El PMID son solo números.', { field: 'pmid' });
  const nct = b.nct ? leerNct(b.nct) : null;
  if (b.nct && !nct) throw badRequest('El registro es NCT seguido de 8 números.', { field: 'nct' });
  const url = corto(b, 'url', 'El enlace', 2000);
  if (url && !/^https?:\/\/[^\s<>"]+$/i.test(url)) throw badRequest('El enlace debe empezar por http:// o https://.', { field: 'url' });
  const anio = b.anio === undefined || b.anio === null || b.anio === '' ? null : Number(b.anio);
  if (anio !== null && !(Number.isInteger(anio) && anio >= 1500 && anio <= new Date().getFullYear() + 1)) throw badRequest('Revisa el año.', { field: 'anio' });
  return {
    tipo: oneOf(b.tipo ?? 'articulo', 'tipo', 'El tipo', Object.keys(TIPOS_REF)), titulo: str(b.titulo, 'titulo', 'El título', { max: 1000 }), autores: leerAutores(b.autores), anio,
    fecha_publicacion: corto(b, 'fecha_publicacion', 'La fecha', 60), revista: corto(b, 'revista', 'La revista'), volumen: corto(b, 'volumen', 'El volumen', 40), numero: corto(b, 'numero', 'El número', 40),
    paginas: corto(b, 'paginas', 'Las páginas', 60), editorial: corto(b, 'editorial', 'La editorial'), ciudad: corto(b, 'ciudad', 'La ciudad', 120), edicion: corto(b, 'edicion', 'La edición', 60),
    organismo: corto(b, 'organismo', 'El organismo'), jurisdiccion: corto(b, 'jurisdiccion', 'La jurisdicción', 120), doi, pmid, pmcid: corto(b, 'pmcid', 'El PMCID', 20), nct, isbn: corto(b, 'isbn', 'El ISBN', 30), url,
  };
}
const valor = (k, v) => (k === 'autores' ? JSON.stringify(v || []) : v ?? null);
const guardarCampos = (db, id, campos, now) => {
  const ks = Object.keys(campos);
  return db.query(`UPDATE aula_studio_referencias SET ${ks.map((k, i) => `${k} = $${i + 3}`).join(', ')}, updated_at = $2 WHERE id = $1`, [id, now, ...ks.map((k) => (k === 'verificacion' ? JSON.stringify(campos[k]) : valor(k, campos[k])))]);
};
const insertarRef = async (db, campos, now) => {
  const ks = Object.keys(campos);
  return (await one(db, `INSERT INTO aula_studio_referencias (${ks.join(', ')}, created_at, updated_at) VALUES (${ks.map((_k, i) => `$${i + 2}`).join(', ')}, $1, $1) ON CONFLICT DO NOTHING RETURNING id`, [now, ...ks.map((k) => (k === 'verificacion' ? JSON.stringify(campos[k]) : valor(k, campos[k])))]))?.id || null;
};

/** La que ya tiene ese DOI, PMID o NCT (también si está archivada). */
const conIds = (db, { doi, pmid, nct }, menos = 0) => one(db, `SELECT * FROM aula_studio_referencias WHERE id <> $4 AND ((doi IS NOT NULL AND lower(doi) = lower($1)) OR (pmid IS NOT NULL AND pmid = $2) OR (nct IS NOT NULL AND nct = $3)) ORDER BY archivada_en NULLS FIRST, id LIMIT 1`, [doi || null, pmid || null, nct || null, menos]);
const repetida = (r) => conflict(`Esa referencia ya está en la biblioteca${r.archivada_en ? ' (archivada)' : ''}: «${r.titulo.slice(0, 90)}».`, { code: 'ya_existe', id: r.id });

export async function crearReferencia(db, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'referencias.editar');
  const obra = leerObra(body);
  const ya = await conIds(db, obra);
  if (ya) throw repetida(ya);
  const org = organismoDe(obra.url);
  if (org && !obra.organismo && !obra.editorial) { obra.organismo = org.nombre; obra.jurisdiccion ||= org.jurisdiccion; }
  const id = await insertarRef(db, { ...obra, fuente: 'manual', estado: 'pendiente', fecha_consulta: obra.url ? body.fechaConsulta || bogotaYmd(now) : null, notas: corto(body, 'notas', 'Las notas', 2000), creada_por: actor.id }, now);
  if (!id) throw repetida(await conIds(db, obra));
  await audit(db, { actor, ip, action: 'studio.referencia', entityType: 'studio_referencia', entityId: id, summary: `Referencia «${obra.titulo.slice(0, 120)}» registrada a mano.` });
  return presentar(await cargarRef(db, id));
}

export async function editarReferencia(db, id, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'referencias.editar');
  await exigirAlcance(db, id, studio);
  return db.tx(async (tx) => {
    const r = await cargarRef(tx, id, { bloquear: true });
    if (r.fusionada_en) throw conflict('Esta referencia se unió a otra. Edita la que quedó.', { code: 'fusionada', id: r.fusionada_en });
    const campos = {};
    if (OBRA.some((k) => body[k] !== undefined)) {
      const nueva = leerObra({ ...Object.fromEntries(OBRA.map((k) => [k, r[k]])), ...body });
      const cambia = OBRA.filter((k) => JSON.stringify(nueva[k] ?? null) !== JSON.stringify(k === 'autores' ? r.autores || [] : r[k] ?? null));
      const ya = cambia.some((k) => ['doi', 'pmid', 'nct'].includes(k)) ? await conIds(tx, nueva, id) : null;
      if (ya) throw repetida(ya);
      for (const k of cambia) campos[k] = nueva[k];
      // Lo escrito a mano ya no es lo que confirmó la base. Una retractación no se borra editando.
      if (cambia.length) { Object.assign(campos, { cita_libre: null, fuente: 'manual' }); if (r.estado !== 'retractada') Object.assign(campos, { estado: 'pendiente', verificada_por: null, verificada_en: null }); }
      if (cambia.includes('url') && nueva.url) campos.fecha_consulta = bogotaYmd(now);
    }
    if (body.notas !== undefined) campos.notas = corto(body, 'notas', 'Las notas', 2000);
    if (Object.keys(campos).length) {
      await guardarCampos(tx, id, campos, now);
      const ks = Object.keys(campos);
      await audit(tx, { actor, ip, action: 'studio.referencia', entityType: 'studio_referencia', entityId: id, summary: `Referencia «${r.titulo.slice(0, 120)}» corregida.`, before: Object.fromEntries(ks.map((k) => [k, r[k]])), after: campos });
    }
    return presentar(await cargarRef(tx, id));
  });
}

// ── Buscar e importar ───────────────────────────────────────
export async function buscarFuera(db, fuente, q, red) {
  oneOf(fuente, 'fuente', 'La base', Object.keys(FUENTES));
  const texto = str(q, 'q', 'La búsqueda', { min: 2, max: 300 });
  const encontrados = await buscarEn(fuente, texto, { ...redDe(red), limite: 12 });
  return Promise.all(encontrados.map(async (r) => {
    const ya = await conIds(db, r);
    return {
      fuente, id: FUENTES[fuente].idDe(r), tipo: r.tipo, titulo: r.titulo, anio: r.anio, cita: citaDe(r), url: enlaceDeReferencia(r), resumen: r.resumen,
      accesoAbierto: r.acceso_abierto, retractada: r.retractada, avisos: r.avisos, enBiblioteca: ya && !ya.archivada_en ? ya.id : null,
    };
  }));
}

const deLaFuente = (r) => Object.fromEntries([...OBRA, ...EXTRA].filter((k) => r[k] !== null && r[k] !== undefined).map((k) => [k, r[k]]));
const constancia = (fuente, r, now, mas = {}) => ({ metodo: 'fuente', fuente, id: FUENTES[fuente].idDe(r), en: now.toISOString(), encontrado: { titulo: r.titulo, anio: r.anio }, avisos: r.avisos, ...mas });

export async function importarReferencia(db, { fuente, id }, { studio, actor, ip, now = new Date(), red }) {
  exigir(studio, 'referencias.editar');
  oneOf(fuente, 'fuente', 'La base', Object.keys(FUENTES));
  const r = await FUENTES[fuente].traer(str(id, 'id', 'El identificador', { max: 300 }), redDe(red));
  if (!r) throw notFound(`${FUENTES[fuente].nombre} no tiene esa referencia.`);
  const campos = { ...deLaFuente(r), fuente, estado: r.retractada ? 'retractada' : 'verificada', fecha_consulta: bogotaYmd(now), verificacion: constancia(fuente, r, now, { resultado: r.retractada ? 'retractada' : 'coincide' }), verificada_en: now, verificada_por: null };
  return db.tx(async (tx) => {
    let ya = await conIds(tx, r);
    let nuevo = null;
    if (!ya) { nuevo = await insertarRef(tx, { ...campos, creada_por: actor.id }, now); if (!nuevo) ya = await conIds(tx, r); }
    if (ya) {
      // La tiene con otra ficha: si le faltaba verificar o estaba archivada, queda con los datos de la base.
      if (ya.fusionada_en) return { ...presentar(await cargarRef(tx, ya.fusionada_en)), nueva: false };
      if (ya.archivada_en) await guardarCampos(tx, ya.id, { archivada_en: null }, now);
      if (r.retractada && ya.estado !== 'retractada') await guardarCampos(tx, ya.id, { estado: 'retractada', verificacion: campos.verificacion, verificada_en: now }, now);
      return { ...presentar(await cargarRef(tx, ya.id)), nueva: false };
    }
    await audit(tx, { actor, ip, action: 'studio.referencia', entityType: 'studio_referencia', entityId: nuevo, summary: `Referencia «${r.titulo.slice(0, 120)}» importada de ${FUENTES[fuente].nombre}.`, after: { fuente, id: campos.verificacion.id } });
    return { ...presentar(await cargarRef(tx, nuevo)), nueva: true };
  });
}

// ── Verificar contra la base ────────────────────────────────
async function consultar(r, red) {
  const o = redDe(red);
  const hallado = [];
  if (r.pmid) {
    let x = null; let fuente = 'pubmed';
    try { x = await FUENTES.pubmed.traer(r.pmid, o); } catch (e) {
      if (!(e instanceof FuenteNoDisponible)) throw e;
      fuente = 'europepmc'; x = await FUENTES.europepmc.traer(`MED:${r.pmid}`, o);
    }
    hallado.push({ campo: 'PMID', valor: r.pmid, fuente, r: x });
  }
  if (r.doi) {
    const x = await FUENTES.crossref.traer(r.doi, o);
    hallado.push({ campo: 'DOI', valor: r.doi, fuente: 'crossref', r: x, otraAgencia: x ? false : await existeDoi(r.doi, o) });
  }
  if (r.nct) hallado.push({ campo: 'registro', valor: r.nct, fuente: 'clinicaltrials', r: await FUENTES.clinicaltrials.traer(r.nct, o) });
  return hallado;
}

/**
 * Contrasta con PubMed, Crossref o ClinicalTrials.gov. `aceptar` toma los
 * datos de la base aunque el título escrito aquí sea distinto (lo decide
 * una persona después de ver ambos).
 */
export async function verificarReferencia(db, id, { aceptar = false } = {}, { studio, actor, ip, now = new Date(), red }) {
  exigir(studio, 'referencias.editar');
  const r = await cargarRef(db, id);
  if (r.fusionada_en) throw conflict('Esta referencia se unió a otra. Verifica la que quedó.', { code: 'fusionada', id: r.fusionada_en });
  if (!r.doi && !r.pmid && !r.nct) throw badRequest('No tiene DOI, PMID ni registro de ensayo para contrastarla. Agrégalo, o ábrela y declárala verificada.', { code: 'sin_identificador' });
  if (aceptar) await exigirAlcance(db, id, studio);
  const hallado = await consultar(r, red);
  const con = hallado.filter((h) => h.r);
  let campos; let resultado; let mensaje; let duplicadaDe = null;

  const falta = hallado.find((h) => !h.r && !h.otraAgencia);
  const retractada = con.find((h) => h.r.retractada);
  const principal = con.find((h) => h.campo === 'PMID') || con[0];
  const cruzado = con.length > 1 && con.some((h) => parecido(h.r.titulo, principal.r.titulo) < 0.6 && parecido(principal.r.titulo, h.r.titulo) < 0.6);
  const nuestro = `${r.titulo} ${r.cita_libre || ''}`;
  const igual = principal && parecido(nuestro, principal.r.titulo) >= 0.8 && (!r.anio || !principal.r.anio || Math.abs(r.anio - principal.r.anio) <= 1);

  if (falta) {
    resultado = 'no_encontrada'; mensaje = `Ninguna base tiene ese ${falta.campo} (${falta.valor}).`;
    campos = { estado: r.estado === 'retractada' ? 'retractada' : 'no_encontrada', verificacion: { metodo: 'fuente', fuente: falta.fuente, id: falta.valor, en: now.toISOString(), resultado } };
  } else if (cruzado) {
    resultado = 'no_coincide'; mensaje = 'El PMID y el DOI son de obras distintas. Corrige el que no corresponde.';
    campos = { estado: 'pendiente', verificacion: constancia(principal.fuente, principal.r, now, { resultado, detalle: mensaje }) };
  } else if (!principal) {
    resultado = 'sin_datos'; mensaje = 'El DOI existe, pero lo registró otra agencia y sus datos no se pueden contrastar aquí. Ábrelo y declárala verificada.';
    campos = { verificacion: { metodo: 'fuente', fuente: 'crossref', id: r.doi, en: now.toISOString(), resultado } };
  } else if (!igual && !aceptar) {
    resultado = 'no_coincide'; mensaje = `En ${FUENTES[principal.fuente].nombre} ese ${principal.campo} es otra obra o tiene otros datos: «${principal.r.titulo}»${principal.r.anio ? ` (${principal.r.anio})` : ''}.`;
    campos = { estado: retractada ? 'retractada' : 'pendiente', verificacion: constancia(principal.fuente, principal.r, now, { resultado }) };
  } else {
    resultado = retractada ? 'retractada' : 'coincide';
    mensaje = retractada ? 'Esta publicación fue retractada. No la uses como fuente.' : `Coincide con ${FUENTES[principal.fuente].nombre}.`;
    const datos = deLaFuente(principal.r);
    // El DOI o el PMID que trae la base puede ser de otra ficha de la biblioteca: son la misma obra.
    const otra = await conIds(db, datos, id);
    if (otra) { duplicadaDe = otra.fusionada_en || otra.id; for (const k of ['doi', 'pmid', 'nct']) if (datos[k] && !r[k]) delete datos[k]; }
    if (r.url && principal.campo !== 'registro') delete datos.url;
    campos = { ...datos, fuente: principal.fuente, estado: resultado === 'coincide' ? 'verificada' : 'retractada', fecha_consulta: bogotaYmd(now), verificacion: constancia(principal.fuente, principal.r, now, { resultado, avisos: [...new Set(con.flatMap((h) => h.r.avisos))] }) };
  }
  Object.assign(campos, { verificada_en: ['coincide', 'retractada'].includes(resultado) ? now : null, verificada_por: null });
  if (resultado === 'sin_datos') { delete campos.verificada_en; delete campos.verificada_por; }
  if (r.verificacion?.enlace) campos.verificacion.enlace = r.verificacion.enlace;
  await db.tx(async (tx) => {
    const actual = await cargarRef(tx, id, { bloquear: true });
    if (String(actual.updated_at) !== String(r.updated_at)) throw conflict('Alguien cambió esta referencia mientras se verificaba. Vuelve a intentarlo.');
    await guardarCampos(tx, id, campos, now);
    await audit(tx, { actor, ip, action: 'studio.referencia', entityType: 'studio_referencia', entityId: id, summary: `Referencia «${r.titulo.slice(0, 120)}» contrastada con su base: ${resultado}.`, before: { estado: r.estado, titulo: r.titulo }, after: { estado: campos.estado || r.estado, resultado } });
  });
  return { referencia: presentar(await cargarRef(db, id)), resultado, mensaje, duplicadaDe };
}

/** Una persona la abrió y responde por ella. */
export async function declararVerificada(db, id, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'referencias.verificar');
  await exigirAlcance(db, id, studio);
  const nota = str(body.nota, 'nota', 'Qué comprobaste', { min: 10, max: 1000 });
  return db.tx(async (tx) => {
    const r = await cargarRef(tx, id, { bloquear: true });
    if (r.fusionada_en) throw conflict('Esta referencia se unió a otra.');
    if (r.estado === 'retractada') throw conflict('Está retractada: no se puede declarar verificada.');
    if (r.verificacion?.resultado === 'no_encontrada') throw conflict('Su base no encontró el DOI, PMID o registro. Corrige el dato antes de declararla verificada.');
    if (!enlaceDeReferencia(r) && !r.isbn) throw badRequest('Agrega primero el enlace, el DOI o el ISBN: sin eso nadie más puede comprobarla.', { field: 'url' });
    await guardarCampos(tx, id, { estado: 'verificada', verificada_por: actor.id, verificada_en: now, verificacion: { ...(r.verificacion?.enlace ? { enlace: r.verificacion.enlace } : {}), metodo: 'persona', en: now.toISOString(), nota } }, now);
    await audit(tx, { actor, ip, action: 'studio.referencia', entityType: 'studio_referencia', entityId: id, summary: `Referencia «${r.titulo.slice(0, 120)}» declarada verificada.`, reason: nota });
    return presentar(await cargarRef(tx, id));
  });
}

/** ¿Responde su enlace? No cambia el estado: que la página abra no dice si la cita es correcta. */
export async function comprobarEnlaceDe(db, id, { studio, now = new Date(), red }) {
  exigir(studio, 'referencias.editar');
  const r = await cargarRef(db, id);
  const url = r.url || enlaceDeReferencia(r);
  if (!url) throw badRequest('Esta referencia no tiene enlace.', { field: 'url' });
  const e = await comprobarEnlace(url, { fetch: red?.fetch, resolver: red?.resolver, conTitulo: true });
  const enlace = { ...e, url, en: now.toISOString(), organismo: organismoDe(e.urlFinal || url)?.nombre || null };
  await db.query(`UPDATE aula_studio_referencias SET verificacion = COALESCE(verificacion, '{}'::jsonb) || jsonb_build_object('enlace', $2::jsonb) WHERE id = $1`, [id, JSON.stringify(enlace)]);
  return { enlace, referencia: presentar(await cargarRef(db, id)) };
}

// ── Repetidas ───────────────────────────────────────────────
/** Grupos con el mismo título o el mismo enlace. */
export async function repetidas(db) {
  const filas = await many(db, `${SELECT} WHERE r.archivada_en IS NULL ORDER BY (r.estado = 'verificada') DESC, r.id`);
  const grupos = new Map(); const de = new Map();
  for (const r of filas) {
    const t = claveDeTitulo(r.titulo);
    const claves = [t.length >= 20 ? `t:${t}` : null, r.url ? `u:${r.url.replace(/^https?:\/\/(www\.)?|\/$/g, '').toLowerCase()}` : null].filter(Boolean);
    const g = claves.map((k) => de.get(k)).find(Boolean) || { refs: [] };
    g.refs.push(r); claves.forEach((k) => { if (!de.has(k)) de.set(k, g); }); grupos.set(g, true);
  }
  return [...grupos.keys()].filter((g) => g.refs.length > 1).slice(0, 100).map((g) => g.refs.map(presentar));
}

/** Cambia [@viejo] por [@nuevo] en cualquier parte de un contenido, sin dejar dos veces la misma seguida. */
export function cambiarCitas(datos, mapa) {
  const ids = (l) => [...new Set(l.map((x) => mapa.get(Number(x)) ?? x))];
  const ver = (v, k = '') => {
    if (typeof v === 'string') return v.includes('[@') ? v.replace(MARCA, (t, id) => (mapa.has(Number(id)) ? `[@${mapa.get(Number(id))}]` : t)).replace(/(\[@\d+\])(?:\s*,?\s*\1)+/g, '$1') : v;
    if (Array.isArray(v)) return k === 'bibliografia' && v.every((x) => Number.isInteger(x)) ? ids(v) : v.map((x) => ver(x, k));
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([kk, x]) => [kk, kk === 'refId' && mapa.has(Number(x)) ? mapa.get(Number(x)) : ver(x, kk)]));
    return v;
  };
  return ver(datos);
}

/**
 * Une varias en `queda`. Los borradores que las citaban pasan a citar la que
 * queda; las otras se archivan apuntando a ella, para que una versión vieja
 * restaurada siga mostrando su cita.
 */
export async function fusionar(db, queda, otras, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'referencias.verificar');
  exigirCurso(studio, null); // toca contenidos de todos los cursos
  const pierden = [...new Set((Array.isArray(otras) ? otras : []).map(Number))].filter((x) => Number.isSafeInteger(x) && x > 0 && x !== queda);
  if (!pierden.length || pierden.length > 20) throw badRequest('Elige entre 1 y 20 referencias repetidas.');
  return db.tx(async (tx) => {
    await tx.query('SELECT id FROM aula_studio_referencias WHERE id = ANY($1::bigint[]) ORDER BY id FOR UPDATE', [[queda, ...pierden]]);
    const q = await cargarRef(tx, queda);
    if (q.archivada_en) throw conflict('La referencia que queda está archivada.');
    const filas = [];
    for (const id of pierden) {
      const x = await cargarRef(tx, id);
      if (x.fusionada_en) throw conflict(`La referencia ${id} ya se unió a otra.`);
      for (const [k, n] of [['doi', 'DOI'], ['pmid', 'PMID'], ['nct', 'registro']]) if (q[k] && x[k] && q[k].toLowerCase() !== x[k].toLowerCase()) throw conflict(`No son la misma obra: tienen ${n} distinto.`, { code: 'distintas' });
      if (x.estado === 'retractada' && q.estado !== 'retractada') throw conflict('Una de ellas está retractada. Verifica la que queda antes de unirlas.');
      if (x.estado === 'verificada' && q.estado !== 'verificada') throw conflict('Deja la que ya está verificada y une las otras a ella.', { code: 'deja_la_verificada', id: x.id });
      filas.push(x);
    }
    await tx.query('UPDATE aula_studio_referencias SET doi = NULL, pmid = NULL, nct = NULL, archivada_en = COALESCE(archivada_en, $3), fusionada_en = $2, updated_at = $3 WHERE id = ANY($1::bigint[])', [pierden, queda, now]);
    await tx.query('UPDATE aula_studio_referencias SET fusionada_en = $2 WHERE fusionada_en = ANY($1::bigint[])', [pierden, queda]);
    const completa = {};
    for (const k of [...OBRA, ...EXTRA]) if ((q[k] === null || q[k] === undefined || (k === 'autores' && !q[k].length)) && k !== 'autores') { const v = filas.map((x) => x[k]).find((y) => y !== null && y !== undefined); if (v !== undefined) completa[k] = v; }
    if (Object.keys(completa).length) await guardarCampos(tx, queda, completa, now);

    const mapa = new Map(pierden.map((x) => [x, queda]));
    const contenidos = await many(tx, 'SELECT * FROM aula_studio_contenidos WHERE id IN (SELECT contenido_id FROM aula_studio_contenido_referencias WHERE referencia_id = ANY($1::bigint[])) ORDER BY id FOR UPDATE', [pierden]);
    for (const c of contenidos) {
      const datos = cambiarCitas(c.datos, mapa);
      const huella = huellaDeContenido({ ...c, datos });
      // La obra citada es la misma: una aprobación vigente sigue vigente.
      await tx.query('UPDATE aula_studio_contenidos SET datos = $2, huella = $3, revision = revision + 1, aprobado_huella = CASE WHEN aprobado_huella = $4 THEN $3 ELSE aprobado_huella END WHERE id = $1', [c.id, JSON.stringify(datos), huella, c.huella]);
      await tx.query('DELETE FROM aula_studio_contenido_referencias WHERE contenido_id = $1', [c.id]);
      await tx.query('INSERT INTO aula_studio_contenido_referencias (contenido_id, referencia_id, orden) SELECT $1, x.id, x.orden FROM unnest($2::bigint[]) WITH ORDINALITY AS x(id, orden) JOIN aula_studio_referencias r ON r.id = x.id', [c.id, FORMATOS[c.formato].referenciasCitadas(datos)]);
    }
    for (const p of await many(tx, 'SELECT question_id, referencias FROM aula_studio_preguntas WHERE referencias && $1::bigint[] FOR UPDATE', [pierden])) await tx.query('UPDATE aula_studio_preguntas SET referencias = $2 WHERE question_id = $1', [p.question_id, [...new Set(p.referencias.map((x) => mapa.get(Number(x)) ?? Number(x)))]]);
    for (const p of await many(tx, "SELECT id, datos FROM aula_studio_plantillas WHERE datos::text ~ '\\[@|bibliografia|refId'")) {
      const datos = cambiarCitas(p.datos, mapa);
      if (JSON.stringify(datos) !== JSON.stringify(p.datos)) await tx.query('UPDATE aula_studio_plantillas SET datos = $2 WHERE id = $1', [p.id, JSON.stringify(datos)]);
    }
    await audit(tx, { actor, ip, action: 'studio.referencia', entityType: 'studio_referencia', entityId: queda, summary: `${pierden.length} referencias repetidas unidas a «${q.titulo.slice(0, 120)}».`, after: { unidas: pierden, contenidos: contenidos.map((c) => c.id) } });
    return { ...presentar(await cargarRef(tx, queda)), contenidosActualizados: contenidos.length };
  });
}

export async function archivarReferencia(db, id, archivar, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'referencias.editar');
  return db.tx(async (tx) => {
    const r = await cargarRef(tx, id, { bloquear: true });
    if (r.fusionada_en) throw conflict('Esta referencia se unió a otra y no se puede recuperar por separado.');
    if (archivar && r.usos) throw conflict(`Se cita en ${r.usos} ${r.usos === 1 ? 'lugar' : 'lugares'}. Quita esas citas antes de archivarla.`, { code: 'en_uso' });
    await guardarCampos(tx, id, { archivada_en: archivar ? now : null }, now);
    await audit(tx, { actor, ip, action: 'studio.referencia', entityType: 'studio_referencia', entityId: id, summary: `Referencia «${r.titulo.slice(0, 120)}» ${archivar ? 'archivada' : 'recuperada'}.` });
    return presentar(await cargarRef(tx, id));
  });
}
