/**
 * Campañas: plan, enlaces con UTM, inversión y resultados, y a qué canal
 * se le reconoce cada venta.
 *
 * ATRIBUCIÓN
 *  · Una venta se une a las visitas del mismo correo (solo hay correo si la
 *    persona aceptó la analítica) en los días previos a la compra.
 *  · Las visitas directas no se llevan el mérito si hubo otra con origen
 *    conocido, igual que en las herramientas habituales.
 *  · Las ventas sin ninguna visita unida van aparte, en «sin rastro»: no se
 *    reparten entre los canales como si se supiera.
 *
 * INVERSIÓN: es un gasto de Finanzas (categoría publicidad) con el id de la
 * campaña. Se escribe una sola vez y aparece en los dos lados.
 */
import { registrarMovimiento } from '../../finanzas.js';
import { CANALES, esAccionClave } from '../analitica.js';
import { audit } from '../audit.js';
import { many, one } from '../db.js';
import { badRequest, bogotaDayStart, bogotaYmd, calendarDate, conflict, id as idField, int, notFound, num, oneOf, str } from '../http.js';
import { MODELOS, repartir, suma } from './nucleo.js';
import { DIA, sumarDias, todasLasVentas } from './ventas.js';

export const CANALES_DE_CAMPANA = Object.freeze({
  social: 'Redes sociales', pagado: 'Publicidad pagada', email: 'Correo', whatsapp: 'WhatsApp', referido: 'Otros sitios y alianzas',
  afiliado: 'Afiliados', organico: 'Contenido y buscadores', varios: 'Varios canales',
});
export const OBJETIVOS = Object.freeze({ ventas: 'Ventas', contactos: 'Personas nuevas en la base', inscripciones: 'Inscripciones a cursos', visitas: 'Visitas' });
const ESTADOS = ['planeada', 'activa', 'pausada', 'terminada'];

/** «Farmacovigilancia Enero 2027» → farmacovigilancia-enero-2027 */
export const aClave = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/, '');

const numero = (x) => (x == null ? null : Number(x));
const aCampana = (c) => ({
  id: Number(c.id), nombre: c.nombre, clave: c.clave, canal: c.canal, objetivo: c.objetivo, publico: c.publico, oferta: c.oferta, segmentoId: numero(c.segmento_id),
  segmento: c.segmento || null, inicio: c.dia_inicio, fin: c.dia_fin, presupuesto: numero(c.presupuesto), meta: c.meta, estado: c.estado, notas: c.notas,
});
const SELECT = `SELECT m.*, to_char(m.inicio, 'YYYY-MM-DD') AS dia_inicio, to_char(m.fin, 'YYYY-MM-DD') AS dia_fin, s.nombre AS segmento
  FROM marketing_campanas m LEFT JOIN analitica_segmentos s ON s.id = m.segmento_id`;

export async function campanaPorId(db, id) {
  const c = await one(db, `${SELECT} WHERE m.id = $1`, [idField(id)]);
  if (!c) throw notFound('Esta campaña no existe.');
  return aCampana(c);
}

export async function guardarCampana(db, cuerpo = {}, { id = null, actor = null, ip = null } = {}) {
  const b = cuerpo || {};
  const nombre = str(b.nombre, 'nombre', 'El nombre', { min: 3, max: 120 });
  const d = {
    canal: oneOf(b.canal, 'canal', 'El canal', Object.keys(CANALES_DE_CAMPANA)),
    objetivo: oneOf(b.objetivo, 'objetivo', 'El objetivo', Object.keys(OBJETIVOS)),
    publico: str(b.publico, 'publico', 'El público', { max: 300, optional: true }),
    oferta: str(b.oferta, 'oferta', 'La oferta', { max: 300, optional: true }),
    segmento: b.segmentoId ? idField(b.segmentoId, 'segmentoId', 'El segmento') : null,
    inicio: calendarDate(b.inicio, 'inicio', 'La fecha de inicio'),
    fin: calendarDate(b.fin, 'fin', 'La fecha final', { optional: true }),
    presupuesto: num(b.presupuesto, 'presupuesto', 'El presupuesto', { min: 0, max: 1e10, optional: true }),
    meta: int(b.meta, 'meta', 'La meta', { min: 1, max: 1e7, optional: true }),
    estado: oneOf(b.estado ?? 'planeada', 'estado', 'El estado', ESTADOS),
    notas: str(b.notas, 'notas', 'Las notas', { max: 2000, optional: true }),
  };
  if (d.fin && d.fin < d.inicio) throw badRequest('La fecha final va después del inicio.', { field: 'fin' });
  if (d.segmento && !await one(db, 'SELECT 1 FROM analitica_segmentos WHERE id = $1', [d.segmento])) throw badRequest('Ese segmento ya no existe.', { field: 'segmentoId' });
  const valores = [nombre, d.canal, d.objetivo, d.publico, d.oferta, d.segmento, d.inicio, d.fin, d.presupuesto, d.meta, d.estado, d.notas];
  let fila;
  if (id) {
    // La clave no cambia: ya hay enlaces publicados con ella.
    fila = await one(db, `UPDATE marketing_campanas SET nombre=$1, canal=$2, objetivo=$3, publico=$4, oferta=$5, segmento_id=$6, inicio=$7, fin=$8, presupuesto=$9,
      meta=$10, estado=$11, notas=$12, updated_at=NOW() WHERE id=$13 RETURNING id`, [...valores, idField(id)]);
    if (!fila) throw notFound('Esta campaña no existe.');
  } else {
    const clave = aClave(b.clave || nombre);
    if (clave.length < 3) throw badRequest('La clave necesita al menos 3 letras o números.', { field: 'clave' });
    fila = await one(db, `INSERT INTO marketing_campanas (nombre, canal, objetivo, publico, oferta, segmento_id, inicio, fin, presupuesto, meta, estado, notas, clave, creada_por)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) ON CONFLICT (clave) DO NOTHING RETURNING id`, [...valores, clave, actor?.id ?? null]);
    if (!fila) throw conflict(`Ya hay una campaña con la clave «${clave}». Usa otra para no mezclar resultados.`, { field: 'clave' });
  }
  const c = await campanaPorId(db, fila.id);
  await audit(db, { actor, action: id ? 'estrategia.campana_editar' : 'estrategia.campana_crear', entityType: 'marketing_campana', entityId: c.id, ip, summary: `Campaña ${id ? 'editada' : 'creada'}: «${c.nombre}» (${c.clave})`, after: c });
  return c;
}

export async function registrarInversion(db, id, cuerpo = {}, { actor = null, ip = null, now = new Date() } = {}) {
  const c = await campanaPorId(db, id);
  const fecha = calendarDate(cuerpo?.fecha, 'fecha', 'La fecha');
  if (fecha > bogotaYmd(now)) throw badRequest('La fecha no puede ser futura: registra el gasto cuando ocurra.', { field: 'fecha' });
  if (fecha < '2020-01-01') throw badRequest('Revisa el año de la fecha.', { field: 'fecha' });
  const valor = num(cuerpo?.valor, 'valor', 'El valor', { min: 1, max: 1e10 });
  const tercero = str(cuerpo?.tercero, 'tercero', 'A quién se pagó', { max: 160, optional: true });
  return db.tx(async (t) => {
    const m = await registrarMovimiento(t, {
      tipo: 'gasto', fecha, categoria: 'publicidad', concepto: `Campaña: ${c.nombre}`.slice(0, 200), tercero, valor, moneda: 'COP', medioPago: null, comprobante: null, nota: null,
    }, actor);
    await t.query('UPDATE finanzas_movimientos SET campana_id = $2 WHERE id = $1', [m.id, c.id]);
    await audit(t, { actor, action: 'finanzas.registrar', entityType: 'finanzas_movimiento', entityId: m.id, ip, summary: `Gasto «${m.concepto}» por ${m.valor} COP (${m.fecha}), desde Estrategia comercial` });
    return m;
  });
}

/* ── Enlaces ─────────────────────────────────────────────────── */

const PARTE = /^[a-z0-9]+([._-][a-z0-9]+)*$/;
function parte(v, field, label, opcional = false) {
  const s = str(v, field, label, { max: 80, optional: opcional });
  if (s === null) return null;
  const limpio = s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9._-]+/g, '-').replace(/^[._-]+|[._-]+$/g, '').replace(/([._-])[._-]+/g, '$1');
  if (!PARTE.test(limpio) || limpio.length > 60) throw badRequest(`${label} solo admite letras, números, puntos y guiones (hasta 60).`, { field });
  return limpio;
}

/** Solo páginas de edvanta.co: fuera de ahí la analítica no mide nada. */
export function destinoDe(valor) {
  const v = String(valor || '').trim();
  let u;
  try { u = new URL(v || 'x:', 'https://edvanta.co'); } catch { u = null; }
  if (!v || !u || u.protocol !== 'https:' || !/^(www\.)?edvanta\.co$/.test(u.hostname) || u.username) throw badRequest('Pega una dirección de edvanta.co, por ejemplo /cursos.', { field: 'destino' });
  if (/^\/(admin|studio|aula\/admin|campus\/admin|api)(\/|$)/.test(u.pathname)) throw badRequest('Esa es una página de administración: elige una página pública.', { field: 'destino' });
  // Los utm_ que traiga la dirección se reemplazan; lo demás (un cupón) se conserva.
  for (const k of [...u.searchParams.keys()]) if (k.startsWith('utm_')) u.searchParams.delete(k);
  const destino = u.pathname + u.search;
  if (destino.length > 300) throw badRequest('La dirección es demasiado larga.', { field: 'destino' });
  return destino;
}

export function armarEnlace({ destino, fuente, medio, clave, contenido }) {
  const u = new URL(destino, 'https://edvanta.co');
  u.searchParams.set('utm_source', fuente);
  u.searchParams.set('utm_medium', medio);
  u.searchParams.set('utm_campaign', clave);
  if (contenido) u.searchParams.set('utm_content', contenido);
  return u.toString();
}

export async function crearEnlace(db, campanaId, cuerpo = {}, { actor = null, ip = null } = {}) {
  const c = await campanaPorId(db, campanaId);
  const e = {
    destino: destinoDe(cuerpo?.destino), fuente: parte(cuerpo?.fuente, 'fuente', 'La fuente'), medio: parte(cuerpo?.medio, 'medio', 'El medio'),
    contenido: parte(cuerpo?.contenido, 'contenido', 'La versión', true),
  };
  const fila = await one(db, `INSERT INTO marketing_enlaces (campana_id, destino, fuente, medio, contenido, creado_por) VALUES ($1,$2,$3,$4,$5,$6)
    ON CONFLICT DO NOTHING RETURNING id`, [c.id, e.destino, e.fuente, e.medio, e.contenido, actor?.id ?? null]);
  if (!fila) throw conflict('Ese enlace ya existe en esta campaña.', { field: 'destino' });
  await audit(db, { actor, action: 'estrategia.enlace_crear', entityType: 'marketing_enlace', entityId: Number(fila.id), ip, summary: `Enlace de «${c.nombre}»: ${e.fuente} / ${e.medio}${e.contenido ? ` / ${e.contenido}` : ''}` });
  return { id: Number(fila.id), ...e, url: armarEnlace({ ...e, clave: c.clave }) };
}

export async function borrarEnlace(db, id, { actor = null, ip = null } = {}) {
  const fila = await one(db, 'DELETE FROM marketing_enlaces WHERE id = $1 RETURNING *', [idField(id)]);
  if (!fila) throw notFound('Este enlace no existe.');
  await audit(db, { actor, action: 'estrategia.enlace_borrar', entityType: 'marketing_enlace', entityId: Number(fila.id), ip, summary: `Enlace quitado del panel: ${fila.fuente} / ${fila.medio} → ${fila.destino}` });
  return { borrado: true };
}

/* ── A quién se le reconoce la venta ─────────────────────────── */

const minuscula = (x) => (x ? String(x).trim().toLowerCase() : null);

/** Ventas del periodo con sus visitas previas. ventana: días hacia atrás que cuentan. */
export async function recorridos(db, { desde, hasta, ventana = 30, now = new Date() }) {
  const todas = await todasLasVentas(db, now);
  const primera = new Map();
  for (const v of todas) if (v.correo && !primera.has(v.correo)) primera.set(v.correo, v.ref);
  // Una orden con varios productos del mismo momento es un solo recorrido.
  const ventas = todas.filter((v) => v.fecha >= desde && v.fecha < hasta);
  const correos = [...new Set(ventas.map((v) => v.correo).filter(Boolean))];
  const visitas = correos.length ? await many(db, `
    SELECT v.correo, s.id, s.inicio_el, s.canal, s.campana, s.fuente, s.contenido FROM analitica_sesiones s JOIN analitica_visitantes v ON v.id = s.visitante_id
     WHERE v.correo = ANY($1::text[]) AND s.inicio_el >= $2 AND s.inicio_el < $3 ORDER BY s.inicio_el`, [correos, new Date(desde.getTime() - ventana * DIA), hasta]) : [];
  const de = new Map();
  for (const s of visitas) de.set(s.correo, [...(de.get(s.correo) || []), { ...s, t: new Date(s.inicio_el).getTime(), campana: minuscula(s.campana) }]);
  return ventas.map((v) => {
    const t = v.fecha.getTime();
    const previas = (de.get(v.correo) || []).filter((s) => s.t <= t && s.t >= t - ventana * DIA);
    const conOrigen = previas.filter((s) => s.canal !== 'directo');
    return { venta: v, primera: Boolean(v.correo) && primera.get(v.correo) === v.ref, toques: (conOrigen.length ? conOrigen : previas).map((s) => ({ ...s, dias: (t - s.t) / DIA })) };
  });
}

const vacio = () => Object.fromEntries(Object.keys(MODELOS).map((m) => [m, { ventas: 0, valor: 0, clientes: 0 }]));
export function atribuir(caminos, claveDe) {
  const m = new Map();
  for (const { venta, primera, toques } of caminos) {
    for (const modelo of Object.keys(MODELOS)) {
      repartir(modelo, toques.map((x) => x.dias)).forEach((peso, i) => {
        const k = claveDe(toques[i]);
        if (!k || !peso) return;
        if (!m.has(k)) m.set(k, vacio());
        const x = m.get(k)[modelo];
        x.ventas += peso; x.valor += peso * (venta.cop || 0); if (primera) x.clientes += peso;
      });
    }
  }
  return m;
}

/* ── Tablero ─────────────────────────────────────────────────── */

export async function tableroDeCampanas(db, { dias = 90, ventana = 30, now = new Date() } = {}) {
  const hoy = bogotaYmd(now);
  const primerDia = sumarDias(hoy, -(dias - 1));
  const desde = bogotaDayStart(primerDia);
  const hasta = new Date(now.getTime() + 1);
  const [campanas, enlaces, caminos, trafico, gastos, eventos] = await Promise.all([
    many(db, `${SELECT} ORDER BY (m.estado = 'activa') DESC, m.inicio DESC, m.id DESC LIMIT 200`),
    many(db, 'SELECT * FROM marketing_enlaces ORDER BY id DESC LIMIT 1000'),
    recorridos(db, { desde, hasta, ventana, now }),
    many(db, `SELECT lower(btrim(campana)) AS campana, lower(btrim(fuente)) AS fuente, lower(btrim(medio)) AS medio, lower(btrim(contenido)) AS contenido, canal,
        count(*)::int AS visitas, count(DISTINCT COALESCE(visitante_id, id))::int AS visitantes
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 GROUP BY 1, 2, 3, 4, 5`, [desde, hasta]),
    many(db, `SELECT campana_id, moneda, sum(valor)::float AS valor FROM finanzas_movimientos
      WHERE tipo = 'gasto' AND anulado_el IS NULL AND (categoria = 'publicidad' OR campana_id IS NOT NULL) AND fecha >= $1::date AND fecha <= $2::date GROUP BY 1, 2`, [primerDia, hoy]),
    many(db, `SELECT lower(btrim(s.campana)) AS campana, s.canal, e.tipo, count(DISTINCT e.sesion_id)::int AS visitas FROM analitica_eventos e JOIN analitica_sesiones s ON s.id = e.sesion_id
      WHERE e.creado_el >= $1 AND e.creado_el < $2 AND s.inicio_el >= $1 AND e.tipo <> 'pagina' GROUP BY 1, 2, 3`, [desde, hasta]),
  ]);
  // Visitas con alguna acción clave, por canal y campaña (una visita cuenta una vez).
  const claves = [...new Set(eventos.map((e) => e.tipo))].filter(esAccionClave);
  const conAccion = claves.length ? await many(db, `SELECT lower(btrim(s.campana)) AS campana, s.canal, count(DISTINCT s.id)::int AS n FROM analitica_sesiones s
      WHERE s.inicio_el >= $1 AND s.inicio_el < $2 AND EXISTS (SELECT 1 FROM analitica_eventos e WHERE e.sesion_id = s.id AND e.tipo = ANY($3::text[])) GROUP BY 1, 2`, [desde, hasta, claves]) : [];

  const porCampana = atribuir(caminos, (t) => t.campana);
  const porCanal = atribuir(caminos, (t) => t.canal);
  const visitasDe = (filtro) => trafico.filter(filtro).reduce((t, x) => t + x.visitas, 0);
  const accionesDe = (filtro) => conAccion.filter(filtro).reduce((t, x) => t + x.n, 0);
  const inversionDe = (id) => suma(gastos.filter((g) => Number(g.campana_id) === id && g.campana_id !== null && g.moneda === 'COP').map((g) => g.valor));
  const registradas = new Set(campanas.map((c) => c.clave));

  const items = campanas.map((f) => {
    const c = aCampana(f);
    return {
      ...c, inversion: inversionDe(c.id), visitas: visitasDe((t) => t.campana === c.clave), acciones: accionesDe((t) => t.campana === c.clave),
      ventas: porCampana.get(c.clave) || vacio(),
      enlaces: enlaces.filter((e) => Number(e.campana_id) === c.id).map((e) => ({
        id: Number(e.id), destino: e.destino, fuente: e.fuente, medio: e.medio, contenido: e.contenido, url: armarEnlace({ ...e, clave: c.clave }),
        visitas: visitasDe((t) => t.campana === c.clave && t.fuente === e.fuente && t.medio === e.medio && (t.contenido || null) === (e.contenido || null)),
      })),
    };
  });
  const conRastro = caminos.filter((c) => c.toques.length);
  const canales = [...new Set([...trafico.map((t) => t.canal), ...porCanal.keys()])].map((canal) => ({
    canal, nombre: CANALES[canal] || canal, visitas: visitasDe((t) => t.canal === canal), acciones: accionesDe((t) => t.canal === canal), ventas: porCanal.get(canal) || vacio(),
  })).sort((a, b) => b.visitas - a.visitas);
  const nuevas = new Map();
  for (const t of trafico) {
    // Los correos de Edvanta (utm_source=correo) ya se miden en Correos.
    if (t.campana && t.fuente !== 'correo' && !registradas.has(t.campana)) nuevas.set(t.campana, { clave: t.campana, fuente: t.fuente, visitas: (nuevas.get(t.campana)?.visitas || 0) + t.visitas });
  }
  const sinCampana = visitasDe((t) => ['social', 'email', 'pagado'].includes(t.canal) && !t.campana);
  return {
    dias, ventana, modelos: MODELOS, canalesDeCampana: CANALES_DE_CAMPANA, objetivos: OBJETIVOS, items, canales,
    totales: {
      ventas: caminos.length, valor: suma(caminos.map((c) => c.venta.cop || 0)), conRastro: conRastro.length, valorConRastro: suma(conRastro.map((c) => c.venta.cop || 0)),
      inversion: suma(gastos.filter((g) => g.moneda === 'COP').map((g) => g.valor)), inversionSinCampana: suma(gastos.filter((g) => g.campana_id === null && g.moneda === 'COP').map((g) => g.valor)),
      toquesPorVenta: conRastro.length ? suma(conRastro.map((c) => c.toques.length)) / conRastro.length : null,
      otrasMonedas: gastos.some((g) => g.moneda !== 'COP'),
    },
    orden: { sinRegistrar: [...nuevas.values()].sort((a, b) => b.visitas - a.visitas).slice(0, 15), sinCampana, medibles: visitasDe((t) => ['social', 'email', 'pagado'].includes(t.canal)) },
  };
}

/** Días (0 = lunes) y franjas de 3 horas en que la gente responde a los correos y compra. */
export async function mejorMomento(db, { now = new Date() } = {}) {
  const desde = new Date(now.getTime() - 180 * DIA);
  const celda = (d, h) => d * 8 + Math.floor(h / 3);
  const tabla = () => Array(56).fill(0);
  const [clics, compras] = [tabla(), tabla()];
  const filas = await many(db, `SELECT DISTINCT correo, date_trunc('hour', ocurrido_el AT TIME ZONE 'America/Bogota') AS h FROM crm_correo_eventos WHERE tipo = 'clic' AND ocurrido_el >= $1 AND ocurrido_el <= $2`, [desde, now]);
  for (const f of filas) { const x = new Date(`${typeof f.h === 'string' ? f.h.replace(' ', 'T').slice(0, 19) : f.h.toISOString().slice(0, 19)}Z`); clics[celda((x.getUTCDay() + 6) % 7, x.getUTCHours())] += 1; }
  const ventas = (await todasLasVentas(db, now)).filter((v) => v.fecha >= desde);
  for (const v of ventas) { const x = new Date(v.fecha.getTime() - 5 * 3600000); compras[celda((x.getUTCDay() + 6) % 7, x.getUTCHours())] += 1; }
  return { dias: 180, clics, compras, totalClics: suma(clics), totalCompras: suma(compras) };
}
