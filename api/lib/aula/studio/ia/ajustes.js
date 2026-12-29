/** Modelo, precios y presupuesto de la IA (aula_studio_ajustes, clave «ia»). La clave de Anthropic nunca se guarda ni se muestra. */
import { audit } from '../../audit.js';
import { many, one } from '../../db.js';
import { badRequest, int, num, oneOf } from '../../http.js';
import { exigir } from '../permisos.js';
import { AGENTES } from './agentes.js';
import { MODELO_POR_DEFECTO, MODELOS, proveedorDe } from './proveedor.js';

const POR_DEFECTO = { modelo: MODELO_POR_DEFECTO, presupuestoMensualUsd: 50, topeTrabajoUsd: 20, concurrencia: 2, precios: {} };
const MES = "date_trunc('month', $1::timestamptz AT TIME ZONE 'America/Bogota') AT TIME ZONE 'America/Bogota'";

export async function leerAjustes(db) {
  const f = await one(db, "SELECT valor FROM aula_studio_ajustes WHERE clave = 'ia'");
  const v = { ...POR_DEFECTO, ...(f?.valor || {}) };
  if (!MODELOS[v.modelo]) v.modelo = MODELO_POR_DEFECTO;
  const precios = Object.fromEntries(Object.entries(MODELOS).map(([id, m]) => [id, { entrada: m.entrada, salida: m.salida, ...(v.precios?.[id] || {}) }]));
  return { ...v, precios };
}
export const gastoDelMes = async (db, now = new Date()) => Number((await one(db, `SELECT COALESCE(sum(costo_usd), 0) AS n FROM aula_studio_ia_consumo WHERE created_at >= ${MES}`, [now])).n);

export async function verAjustes(db, { studio, inyectado, now = new Date() }) {
  exigir(studio, 'ia.ajustes');
  const a = await leerAjustes(db);
  const p = proveedorDe(inyectado);
  const consumo = await many(db, `SELECT to_char(created_at AT TIME ZONE 'America/Bogota', 'YYYY-MM') AS mes, agente, modelo, count(*)::int AS llamadas, sum(tokens_entrada)::bigint AS entrada, sum(tokens_salida)::bigint AS salida, sum(costo_usd) AS usd
    FROM aula_studio_ia_consumo WHERE created_at >= ${MES} - INTERVAL '5 months' GROUP BY 1, 2, 3 ORDER BY 1 DESC, usd DESC`, [now]);
  return {
    ...a, configurada: Boolean(p), proveedor: p?.nombre || null, simulado: Boolean(p?.simulado), encendida: process.env.STUDIO_IA !== 'apagado',
    gastoDelMesUsd: await gastoDelMes(db, now), modelos: Object.entries(MODELOS).map(([id, m]) => ({ id, nombre: m.nombre, nota: m.nota, entrada: m.entrada, salida: m.salida })),
    consumo: consumo.map((x) => ({ ...x, agente: AGENTES[x.agente]?.nombre || x.agente, modelo: MODELOS[x.modelo]?.nombre || x.modelo })),
  };
}

export async function guardarAjustes(db, b, { studio, actor, ip, now = new Date(), inyectado }) {
  exigir(studio, 'ia.ajustes');
  const antes = await leerAjustes(db);
  const n = {
    modelo: oneOf(b.modelo ?? antes.modelo, 'modelo', 'El modelo', Object.keys(MODELOS)),
    presupuestoMensualUsd: num(b.presupuestoMensualUsd ?? antes.presupuestoMensualUsd, 'presupuestoMensualUsd', 'El presupuesto mensual', { min: 0, max: 10000 }),
    topeTrabajoUsd: num(b.topeTrabajoUsd ?? antes.topeTrabajoUsd, 'topeTrabajoUsd', 'El tope por trabajo', { min: 0.01, max: 5000 }),
    concurrencia: int(b.concurrencia ?? antes.concurrencia, 'concurrencia', 'La cantidad de contenidos a la vez', { min: 1, max: 6 }),
    precios: {},
  };
  for (const [id, p] of Object.entries(b.precios ?? antes.precios)) {
    if (!MODELOS[id]) throw badRequest('Ese modelo no está en la lista.', { field: 'precios' });
    n.precios[id] = { entrada: num(p?.entrada, `precios.${id}.entrada`, 'El precio de entrada', { min: 0.01, max: 1000 }), salida: num(p?.salida, `precios.${id}.salida`, 'El precio de salida', { min: 0.01, max: 1000 }) };
  }
  await db.query(`INSERT INTO aula_studio_ajustes (clave, valor, updated_by, updated_at) VALUES ('ia', $1, $2, $3) ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor, updated_by = EXCLUDED.updated_by, updated_at = EXCLUDED.updated_at`, [JSON.stringify(n), actor.id, now]);
  await audit(db, { actor, ip, action: 'studio.ia', entityType: 'studio_ia', summary: 'Configuración de la IA de Studio cambiada.', before: antes, after: n });
  return verAjustes(db, { studio, inyectado, now });
}
