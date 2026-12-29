/**
 * Pruebas A/B entre enlaces de una misma campaña (utm_content).
 *
 * Cada persona o visita cuenta una vez, en la PRIMERA versión que vio. El
 * tamaño de muestra se fija al crear la prueba, con la mejora mínima que
 * vale la pena; hasta llegar ahí el panel no declara ganadora, porque mirar
 * todos los días y parar cuando «se ve bien» da ganadoras falsas.
 */
import { esAccionClave } from '../analitica.js';
import { audit } from '../audit.js';
import { many, one } from '../db.js';
import { badRequest, conflict, id as idField, notFound, num, str } from '../http.js';
import { campanaPorId } from './campanas.js';
import { compararProporciones, muestraPorVersion, probabilidadDeSerMejor, suma, wilson } from './nucleo.js';
import { todasLasVentas } from './ventas.js';

const CLAVE = /^[a-z0-9]+([._-][a-z0-9]+)*$/;
const aExperimento = (e) => ({
  id: Number(e.id), campanaId: Number(e.campana_id), campana: e.campana, clave: e.clave, nombre: e.nombre, hipotesis: e.hipotesis, meta: e.meta,
  versiones: e.versiones, mejoraMinima: Number(e.mejora_minima), estado: e.estado, inicio: e.inicio_el, fin: e.fin_el, conclusion: e.conclusion,
});
const SELECT = 'SELECT x.*, m.nombre AS campana, m.clave FROM marketing_experimentos x JOIN marketing_campanas m ON m.id = x.campana_id';

export async function crearExperimento(db, cuerpo = {}, { actor = null, ip = null, now = new Date() } = {}) {
  const c = await campanaPorId(db, cuerpo?.campanaId);
  const nombre = str(cuerpo.nombre, 'nombre', 'El nombre', { min: 3, max: 120 });
  const hipotesis = str(cuerpo.hipotesis, 'hipotesis', 'La hipótesis', { max: 600, optional: true });
  const meta = String(cuerpo.meta || 'accion');
  if (!['accion', 'compra'].includes(meta) && !/^evento:[a-z0-9_.:-]{1,60}$/.test(meta)) throw badRequest('Elige qué cuenta como éxito.', { field: 'meta' });
  const mejora = num(cuerpo.mejoraMinima ?? 0.2, 'mejoraMinima', 'La mejora mínima', { min: 0.02, max: 5 });
  const versiones = (Array.isArray(cuerpo.versiones) ? cuerpo.versiones : []).map((v) => ({ clave: String(v?.clave || '').trim().toLowerCase(), nombre: String(v?.nombre || v?.clave || '').trim().slice(0, 80) }));
  if (versiones.length < 2 || versiones.length > 4) throw badRequest('Una prueba compara entre 2 y 4 versiones.', { field: 'versiones' });
  if (versiones.some((v) => !CLAVE.test(v.clave) || v.clave.length > 80)) throw badRequest('Cada versión usa el utm_content de su enlace: letras, números y guiones.', { field: 'versiones' });
  if (new Set(versiones.map((v) => v.clave)).size !== versiones.length) throw badRequest('Las versiones deben ser distintas.', { field: 'versiones' });
  // Dos pruebas a la vez sobre los mismos enlaces no se pueden separar.
  const activas = await many(db, "SELECT nombre, versiones FROM marketing_experimentos WHERE campana_id = $1 AND estado = 'activo'", [c.id]);
  const choca = activas.find((a) => a.versiones.some((v) => versiones.some((w) => w.clave === v.clave)));
  if (choca) throw conflict(`«${choca.nombre}» ya está probando una de esas versiones.`, { field: 'versiones' });
  const { id } = await one(db, `INSERT INTO marketing_experimentos (campana_id, nombre, hipotesis, meta, versiones, mejora_minima, inicio_el, creado_por)
    VALUES ($1,$2,$3,$4,$5::jsonb,$6,$7,$8) RETURNING id`, [c.id, nombre, hipotesis, meta, JSON.stringify(versiones), mejora, now, actor?.id ?? null]);
  await audit(db, { actor, action: 'estrategia.experimento_crear', entityType: 'marketing_experimento', entityId: Number(id), ip, summary: `Prueba creada: «${nombre}» en «${c.nombre}»`, after: { meta, versiones, mejora } });
  return aExperimento(await one(db, `${SELECT} WHERE x.id = $1`, [id]));
}

export async function terminarExperimento(db, id, cuerpo = {}, { actor = null, ip = null, now = new Date() } = {}) {
  const conclusion = str(cuerpo?.conclusion, 'conclusion', 'La conclusión', { min: 5, max: 1000 });
  const r = await one(db, "UPDATE marketing_experimentos SET estado = 'terminado', fin_el = $2, conclusion = $3 WHERE id = $1 AND estado = 'activo' RETURNING id, nombre", [idField(id), now, conclusion]);
  if (!r) throw notFound('Esta prueba no existe o ya terminó.');
  await audit(db, { actor, action: 'estrategia.experimento_terminar', entityType: 'marketing_experimento', entityId: Number(r.id), ip, summary: `Prueba terminada: «${r.nombre}»`, reason: conclusion });
  return aExperimento(await one(db, `${SELECT} WHERE x.id = $1`, [r.id]));
}

async function conteos(db, e, now) {
  const claves = e.versiones.map((v) => v.clave);
  const hasta = e.fin ? new Date(e.fin) : now;
  const base = await many(db, `
    SELECT DISTINCT ON (COALESCE(s.visitante_id, s.id)) COALESCE(s.visitante_id, s.id) AS quien, lower(btrim(s.contenido)) AS version, s.inicio_el AS desde, v.correo
      FROM analitica_sesiones s LEFT JOIN analitica_visitantes v ON v.id = s.visitante_id
     WHERE lower(btrim(s.campana)) = $1 AND lower(btrim(s.contenido)) = ANY($2::text[]) AND s.inicio_el >= $3 AND s.inicio_el <= $4
     ORDER BY COALESCE(s.visitante_id, s.id), s.inicio_el`, [e.clave, claves, e.inicio, hasta]);
  // La última vez que cada quien logró la meta: si fue después de ver la versión, cuenta.
  const logro = new Map();
  const anotar = (quien, t) => { if (!(logro.get(quien) >= t)) logro.set(quien, t); };
  let gente = base;
  if (e.meta === 'compra') {
    // Solo quien aceptó la analítica tiene correo, y sin correo no se sabe si compró.
    gente = base.filter((b) => b.correo);
    for (const v of await todasLasVentas(db, now)) if (v.correo && v.fecha <= hasta) anotar(v.correo, v.fecha.getTime());
  } else if (base.length) {
    const vistos = (await many(db, `SELECT COALESCE(s.visitante_id, s.id) AS quien, v.tipo, max(v.creado_el) AS el FROM analitica_eventos v JOIN analitica_sesiones s ON s.id = v.sesion_id
      WHERE v.creado_el >= $1 AND v.creado_el <= $2 AND v.tipo <> 'pagina' AND COALESCE(s.visitante_id, s.id) = ANY($3::uuid[]) GROUP BY 1, 2`, [e.inicio, hasta, base.map((b) => b.quien)]));
    for (const x of vistos) if (e.meta === 'accion' ? esAccionClave(x.tipo) : x.tipo === e.meta.slice(7)) anotar(x.quien, new Date(x.el).getTime());
  }
  return claves.map((k) => {
    const suyos = gente.filter((b) => b.version === k);
    return { n: suyos.length, x: suyos.filter((b) => logro.get(e.meta === 'compra' ? b.correo : b.quien) >= new Date(b.desde).getTime()).length };
  });
}

export function leer(e, c, now) {
  const [control, ...otras] = c;
  const total = c.reduce((t, v) => t + v.n, 0);
  const dias = Math.max(0, ((e.fin ? new Date(e.fin) : now) - new Date(e.inicio)) / 86400000);
  const base = control.n >= 30 && control.x > 0 ? control.x / control.n : null;
  // Con más de dos versiones, cada comparación exige más (Bonferroni).
  const confianza = 1 - 0.05 / Math.max(1, otras.length);
  const necesaria = base ? muestraPorVersion({ base, mejora: e.mejoraMinima, confianza }) : null;
  const menor = Math.min(...c.map((v) => v.n));
  const porDia = dias >= 1 ? menor / dias : null;
  const prob = total ? probabilidadDeSerMejor(c, { vueltas: 8000 }) : null;
  const versiones = e.versiones.map((v, i) => ({ ...v, ...c[i], intervalo: wilson(c[i].x, c[i].n), probabilidad: prob ? prob[i] : null, contraControl: i ? compararProporciones(control.x, control.n, c[i].x, c[i].n, confianza) : null }));
  // Se decide al completar la muestra. Antes, solo si la diferencia es enorme
  // (p < 0,001, Haybittle–Peto): mirar cada día con el 5 % normal daría falsas ganadoras.
  const evidente = base !== null && menor >= 100 && suma(c.map((v) => v.x)) >= 25
    && versiones.slice(1).every((v) => v.contraControl && v.contraControl.p < 0.001 / otras.length);
  const lista = necesaria !== null && (menor >= necesaria || evidente);
  const conDiferencia = versiones.slice(1).filter((v) => v.contraControl && v.contraControl.p < 1 - confianza);
  const mejor = conDiferencia.filter((v) => v.contraControl.diferencia > 0).sort((a, b) => b.contraControl.tasaB - a.contraControl.tasaB)[0];
  let lectura;
  if (!total) lectura = { estado: 'sin-visitas', texto: 'Todavía no hay visitas con los enlaces de estas versiones.' };
  else if (necesaria === null) lectura = { estado: 'falta', texto: 'Faltan datos de la versión actual para calcular cuántas personas se necesitan (mínimo 30, con al menos un éxito).' };
  else if (!lista) lectura = { estado: 'falta', texto: 'Aún no decidas: falta gente para saber si la diferencia es real o azar.' };
  else if (mejor) lectura = { estado: 'gana', ganadora: mejor.clave, texto: `«${mejor.nombre}» funciona mejor. La diferencia no se explica por azar.` };
  else if (conDiferencia.length === otras.length) lectura = { estado: 'gana', ganadora: versiones[0].clave, texto: `Conserva «${versiones[0].nombre}»: las otras versiones rinden menos.` };
  else lectura = { estado: 'igual', texto: `No hay una diferencia de ${Math.round(e.mejoraMinima * 100)} % o más. Quédate con la que prefieras y prueba un cambio más grande.` };
  return { ...e, versionesMedidas: versiones, necesaria, avance: necesaria ? (lista ? 1 : Math.min(1, menor / necesaria)) : null, dias: Math.floor(dias), diasRestantes: !lista && necesaria && porDia ? Math.ceil((necesaria - menor) / porDia) : null, lectura };
}

export async function listarExperimentos(db, { now = new Date() } = {}) {
  const es = (await many(db, `${SELECT} ORDER BY (x.estado = 'activo') DESC, x.id DESC LIMIT 60`)).map(aExperimento);
  const salida = [];
  for (const e of es) salida.push(leer(e, await conteos(db, e, now), now));
  return salida;
}
