/**
 * ============================================================
 *  finanzas.js — Ingresos, gastos, resultado y estadísticas
 *
 *  LOS INGRESOS SE LEEN, NO SE ESCRIBEN. Cada venta ya vive en su tabla:
 *   · certificados  aula_certificate_payments aprobados
 *   · guias         ventas_guias aprobadas (Hotmart)
 *   · servicios     ventas_servicios sin anular
 *   · tienda        orders aprobadas de Mercado Pago, SIN la parte de los
 *                   certificados: esa ya está en la primera línea y
 *                   contarla otra vez inflaría los ingresos.
 *   · otros         finanzas_movimientos de tipo ingreso
 *  Los gastos sí se escriben a mano (finanzas_movimientos).
 *
 *  REGLAS
 *   · Es un control de caja: cada venta cuenta el día en que se aprobó el
 *     pago, por lo que pagó el comprador (el precio ya incluye la comisión).
 *   · Las comisiones de Mercado Pago y PayPal se leen de cada pago, tal
 *     como las informa el medio (orders.comision_medio, desde la migración
 *     294; paypal_ordenes.comision_paypal), y suman solas como gasto en
 *     «Comisiones de pago». Las de Hotmart, y las de pagos anteriores a
 *     esas columnas, se siguen registrando a mano.
 *   · Los totales suman solo pesos colombianos. Lo cobrado o pagado en otra
 *     moneda va aparte, con su moneda: no se inventa una tasa de cambio.
 *   · Un reembolso de Hotmart saca esa venta de los ingresos.
 *   · Los días y los meses son de Colombia (UTC−5).
 *  No reemplaza la contabilidad oficial ni la facturación electrónica.
 * ============================================================
 */
import { many, one } from './aula/db.js';
import { badRequest, bogotaDayStart, bogotaYmd } from './aula/http.js';
import { libro, letra } from './xlsx.js';

export const LINEAS = Object.freeze({
  certificados: 'Certificados', guias: 'Guías', servicios: 'Servicios', tienda: 'Tienda', otros: 'Otros ingresos',
});

export const CATEGORIAS = Object.freeze({
  gasto: Object.freeze({
    comisiones: 'Comisiones de pago',
    afiliados: 'Comisiones de afiliados',
    publicidad: 'Publicidad',
    plataformas: 'Plataformas y software',
    contenido: 'Contenido y producción',
    honorarios: 'Honorarios y nómina',
    impuestos: 'Impuestos',
    legales: 'Legal y contable',
    equipos: 'Equipos y oficina',
    eventos: 'Eventos y viajes',
    devoluciones: 'Devoluciones',
    otros: 'Otros gastos',
  }),
  ingreso: Object.freeze({
    patrocinios: 'Patrocinios y alianzas',
    aportes: 'Aportes',
    reintegros: 'Reintegros',
    otros: 'Otros ingresos',
  }),
});

export const MONEDAS = Object.freeze(['COP', 'USD', 'EUR', 'MXN', 'PEN', 'CLP', 'ARS', 'BRL']);
const MEDIOS = { mercadopago: 'Mercado Pago', paypal: 'PayPal', admin: 'Registrado a mano', hotmart: 'Hotmart', whatsapp: 'WhatsApp' };
const redondo = (n) => Math.round(Number(n || 0) * 100) / 100;
const suma = (filas, f = (x) => x) => redondo(filas.reduce((s, x) => s + Number(f(x) || 0), 0));

/* ── Las ventas, todas juntas ────────────────────────────────── */

// Número de un texto de Mercado Pago; si viene mal escrito cuenta 0 y no tumba el tablero.
const NUM = (campo, si) => `CASE WHEN i->>'${campo}' ~ '^[0-9]+([.][0-9]+)?$' THEN (i->>'${campo}')::numeric ELSE ${si} END`;
const SQL_ORDENES = (conComision) => `
  SELECT 'tienda' AS linea, o.id::text AS ref, COALESCE(o.date_approved, o.date_created, o.logged_at) AS fecha,
         COALESCE(x.nombres, 'Compra en la tienda') AS producto,
         lower(o.email) AS correo, NULL AS nombre,
         CASE WHEN x.certs > 0 THEN x.otros ELSE o.transaction_amount END AS valor,
         upper(o.currency_id) AS moneda, 'mercadopago' AS medio, NULL::numeric AS tasa,
         -- La comisión de la orden, en proporción a lo que es de la tienda.
         ${conComision ? `CASE WHEN o.comision_medio IS NULL OR COALESCE(o.transaction_amount, 0) <= 0 THEN NULL
              ELSE round(o.comision_medio * (CASE WHEN x.certs > 0 THEN x.otros ELSE o.transaction_amount END) / o.transaction_amount, 2) END` : 'NULL::numeric'} AS comision
    FROM orders o
   CROSS JOIN LATERAL (
     SELECT count(*) FILTER (WHERE i->>'id' LIKE 'certificado-%')::int AS certs,
            string_agg(COALESCE(i->>'title', i->>'id'), ' + ') FILTER (WHERE COALESCE(i->>'id', '') NOT LIKE 'certificado-%') AS nombres,
            COALESCE(sum(${NUM('unit_price', 0)} * ${NUM('quantity', 1)}) FILTER (WHERE COALESCE(i->>'id', '') NOT LIKE 'certificado-%'), 0) AS otros
       FROM jsonb_array_elements(CASE WHEN jsonb_typeof(o.items) = 'array' THEN o.items ELSE '[]'::jsonb END) i
   ) x
   WHERE o.status = 'approved'
     AND NOT (x.certs > 0 AND x.otros = 0)
     -- Un pago de certificado cuyo aviso llegó sin la lista de productos.
     AND NOT (x.certs = 0 AND x.otros = 0 AND o.external_reference IS NOT NULL AND EXISTS (
       SELECT 1 FROM aula_certificate_payments p WHERE p.external_reference = o.external_reference))`;

// Ebooks y guías pagados con PayPal (lib/paypal-tienda.js), en USD. Los
// cursos de esas órdenes ya están en certificados (source = 'paypal').
const SQL_PAYPAL = `
  SELECT 'tienda' AS linea, 'pp' || o.id::text AS ref, o.completada_el AS fecha,
         COALESCE(x.nombres, 'Compra con PayPal') AS producto, lower(o.correo) AS correo, NULL AS nombre,
         CASE WHEN x.usd = o.total_usd THEN GREATEST(x.usd - o.monto_reembolsado, 0) ELSE x.usd END AS valor,
         'USD' AS moneda, 'paypal' AS medio, o.tasa_cop_usd AS tasa,
         CASE WHEN o.comision_paypal IS NULL OR COALESCE(o.monto_capturado, 0) <= 0 THEN NULL
              ELSE round(o.comision_paypal * x.usd / o.monto_capturado, 2) END AS comision
    FROM paypal_ordenes o
   CROSS JOIN LATERAL (
     SELECT string_agg(i->>'nombre', ' + ') AS nombres,
            COALESCE(sum(CASE WHEN i->>'usd' ~ '^[0-9]+([.][0-9]+)?$' THEN (i->>'usd')::numeric ELSE 0 END), 0) AS usd
       FROM jsonb_array_elements(CASE WHEN jsonb_typeof(o.items) = 'array' THEN o.items ELSE '[]'::jsonb END) i
      WHERE COALESCE(i->>'tipo', '') <> 'curso'
   ) x
   WHERE o.estado IN ('completada', 'reembolso_parcial') AND o.completada_el IS NOT NULL AND x.usd > 0`;

// La comisión del pago que incluyó un curso, en proporción a su valor.
const comisionDeCertificado = (conOrdenes, conPayPal) => {
  const casos = [
    conOrdenes && `WHEN p.source = 'mercadopago' THEN (SELECT round(o.comision_medio * p.amount / o.transaction_amount, 2) FROM orders o
       WHERE o.external_reference = p.external_reference AND o.comision_medio IS NOT NULL AND o.transaction_amount > 0
       ORDER BY (o.status = 'approved') DESC LIMIT 1)`,
    conPayPal && `WHEN p.source = 'paypal' THEN (SELECT round(po.comision_paypal * p.amount / po.monto_capturado, 2) FROM paypal_ordenes po
       WHERE po.referencia = p.external_reference AND po.comision_paypal IS NOT NULL AND po.monto_capturado > 0 LIMIT 1)`,
  ].filter(Boolean);
  return casos.length ? `CASE ${casos.join(' ')} ELSE NULL::numeric END` : 'NULL::numeric';
};

const SQL_VENTAS = (conOrdenes, conPayPal = false, conComision = false) => `
  SELECT 'certificados' AS linea, p.id::text AS ref, p.approved_at AS fecha, c.title AS producto,
         lower(u.email) AS correo, NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') AS nombre,
         p.amount AS valor, upper(p.currency_id) AS moneda, p.source AS medio,
         ${conPayPal ? '(SELECT po.tasa_cop_usd FROM paypal_ordenes po WHERE po.referencia = p.external_reference LIMIT 1)' : 'NULL::numeric'} AS tasa,
         ${comisionDeCertificado(conOrdenes && conComision, conPayPal)} AS comision
    FROM aula_certificate_payments p
    JOIN aula_users u ON u.id = p.user_id
    JOIN aula_courses c ON c.id = p.course_id
   WHERE p.status = 'aprobado'
  UNION ALL
  SELECT 'guias', g.transaccion, g.aprobada_el, COALESCE(g.producto, 'Guía sin nombre'), lower(g.comprador_correo),
         g.comprador_nombre, g.valor, upper(COALESCE(g.moneda, 'COP')), 'hotmart', NULL::numeric, NULL::numeric
    FROM ventas_guias g WHERE g.estado = 'aprobada'
  UNION ALL
  SELECT 'servicios', s.id::text, s.vendida_el, s.servicio, s.correo, s.nombre, s.valor, upper(s.moneda), 'whatsapp', NULL::numeric, NULL::numeric
    FROM ventas_servicios s WHERE s.anulada_el IS NULL
  ${conOrdenes ? `UNION ALL ${SQL_ORDENES(conComision)}` : ''}
  ${conPayPal ? `UNION ALL ${SQL_PAYPAL}` : ''}`;

/** Cada venta de [desde, hasta), de la más antigua a la más nueva. */
export async function leerVentas(db, { desde, hasta }) {
  // La tienda antigua (orders) puede no existir en una base nueva del aula.
  const { hay, paypal, comision } = await one(db, `SELECT to_regclass('public.orders') IS NOT NULL AS hay, to_regclass('public.paypal_ordenes') IS NOT NULL AS paypal,
    EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'orders' AND column_name = 'comision_medio') AS comision`);
  const filas = await many(
    db,
    `SELECT * FROM (${SQL_VENTAS(hay, paypal, comision)}) v WHERE v.fecha >= $1 AND v.fecha < $2 ORDER BY v.fecha, v.linea, v.ref`,
    [desde, hasta],
  );
  return filas.map((f) => {
    const moneda = f.moneda || 'COP';
    // TRM oficial guardada en la orden de PayPal (no se calcula aquí).
    const tasa = moneda === 'USD' && Number(f.tasa) > 0 ? Number(f.tasa) : null;
    // Comisión del medio de pago, tal como la informó (null: no se sabe).
    const comision = f.comision == null ? null : redondo(f.comision);
    return {
      ...f, valor: redondo(f.valor), moneda, fecha: new Date(f.fecha), dia: bogotaYmd(f.fecha), medio: MEDIOS[f.medio] || f.medio,
      tasa, equivalenteCop: tasa ? Math.round(Number(f.valor) * tasa) : null,
      comision, neto: comision == null ? null : redondo(Number(f.valor) - comision),
    };
  });
}

/* ── Movimientos escritos a mano ─────────────────────────────── */

const aMovimiento = (r) => ({
  id: Number(r.id), tipo: r.tipo, fecha: r.dia, categoria: r.categoria,
  categoriaNombre: CATEGORIAS[r.tipo]?.[r.categoria] || r.categoria,
  concepto: r.concepto, tercero: r.tercero, valor: Number(r.valor), moneda: r.moneda, medioPago: r.medio_pago,
  comprobante: r.comprobante, nota: r.nota, anulado: r.anulado_el || null, motivoAnulacion: r.motivo_anulacion || null,
});
const COLUMNAS = "*, to_char(fecha, 'YYYY-MM-DD') AS dia";

export async function leerMovimientos(db, { desde, hasta, tipo = null, conAnulados = false, limite = 5000 }) {
  const filas = await many(
    db,
    `SELECT ${COLUMNAS} FROM finanzas_movimientos
      WHERE fecha >= $1::date AND fecha <= $2::date AND ($3::text IS NULL OR tipo = $3) AND ($4 OR anulado_el IS NULL)
      ORDER BY fecha DESC, id DESC LIMIT $5`,
    [desde, hasta, tipo, conAnulados, limite],
  );
  return filas.map(aMovimiento);
}

export async function registrarMovimiento(db, m, actor = null) {
  if (!CATEGORIAS[m.tipo]?.[m.categoria]) throw badRequest('Elige una categoría de la lista.', { field: 'categoria' });
  return aMovimiento(await one(
    db,
    `INSERT INTO finanzas_movimientos (tipo, fecha, categoria, concepto, tercero, valor, moneda, medio_pago, comprobante, nota, registrado_por)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING ${COLUMNAS}`,
    [m.tipo, m.fecha, m.categoria, m.concepto, m.tercero, m.valor, m.moneda, m.medioPago, m.comprobante, m.nota, actor?.id ?? null],
  ));
}

export async function anularMovimiento(db, id, { motivo, actor = null, now = new Date() }) {
  const r = await one(
    db,
    `UPDATE finanzas_movimientos SET anulado_el = $2, anulado_por = $3, motivo_anulacion = $4
      WHERE id = $1 AND anulado_el IS NULL RETURNING ${COLUMNAS}`,
    [id, now, actor?.id ?? null, motivo],
  );
  return r ? aMovimiento(r) : null;
}

/* ── Metas del mes ───────────────────────────────────────────── */

export async function guardarMetaDelMes(db, mes, { ingresos, gastos }, actor = null) {
  await db.query(
    `INSERT INTO finanzas_metas (mes, ingresos_meta, gastos_tope, updated_by) VALUES ($1, $2, $3, $4)
     ON CONFLICT (mes) DO UPDATE SET ingresos_meta = EXCLUDED.ingresos_meta, gastos_tope = EXCLUDED.gastos_tope,
       updated_by = EXCLUDED.updated_by, updated_at = NOW()`,
    [`${mes}-01`, ingresos, gastos, actor?.id ?? null],
  );
  return { mes, ingresos, gastos };
}

/* ── El año, mes por mes ─────────────────────────────────────── */

const dosCifras = (n) => String(n).padStart(2, '0');
const inicioDeMes = (anio, m) => bogotaDayStart(`${anio + Math.floor((m - 1) / 12)}-${dosCifras(((m - 1) % 12) + 1)}-01`);
const vacias = (claves) => Object.fromEntries(claves.map((k) => [k, 0]));

const porMoneda = (filas) => {
  const r = {};
  for (const f of filas) if (f.moneda !== 'COP') r[f.moneda] = redondo((r[f.moneda] || 0) + f.valor);
  return r;
};

/**
 * Estado de resultados de un año. Los meses que aún no llegan van con
 * `futuro: true` para no dibujarlos como si hubieran sido cero.
 */
export async function resumenFinanciero(db, { anio, now = new Date() }) {
  const hoy = bogotaYmd(now);
  const desde = inicioDeMes(anio, 1);
  const hasta = inicioDeMes(anio, 13);
  const [ventas, movimientos, metas, previas] = await Promise.all([
    leerVentas(db, { desde, hasta }),
    leerMovimientos(db, { desde: `${anio}-01-01`, hasta: `${anio}-12-31`, limite: 50000 }),
    many(db, "SELECT to_char(mes, 'YYYY-MM') AS mes, ingresos_meta, gastos_tope FROM finanzas_metas WHERE mes >= $1::date AND mes <= $2::date", [`${anio}-01-01`, `${anio}-12-01`]),
    leerVentas(db, { desde: inicioDeMes(anio - 1, 1), hasta: desde }),
  ]);
  const movPrevios = await leerMovimientos(db, { desde: `${anio - 1}-01-01`, hasta: `${anio - 1}-12-31`, tipo: 'ingreso', limite: 50000 });
  const meta = new Map(metas.map((m) => [m.mes, m]));

  const meses = Array.from({ length: 12 }, (_, i) => {
    const mes = `${anio}-${dosCifras(i + 1)}`;
    const m = meta.get(mes);
    return {
      mes, futuro: mes > hoy.slice(0, 7), ingresos: vacias(Object.keys(LINEAS)), gastos: vacias(Object.keys(CATEGORIAS.gasto)),
      ventas: 0, totalIngresos: 0, totalGastos: 0, resultado: 0, acumulado: 0, comisionesAutomaticas: 0,
      metaIngresos: m?.ingresos_meta == null ? null : Number(m.ingresos_meta), topeGastos: m?.gastos_tope == null ? null : Number(m.gastos_tope),
    };
  });
  const del = (dia) => meses[Number(dia.slice(5, 7)) - 1];
  for (const v of ventas) {
    del(v.dia).ventas += 1;
    if (v.moneda === 'COP') del(v.dia).ingresos[v.linea] = redondo(del(v.dia).ingresos[v.linea] + v.valor);
    // Lo que se quedó Mercado Pago o PayPal: gasto automático del mes.
    if (v.moneda === 'COP' && v.comision > 0) {
      del(v.dia).gastos.comisiones = redondo(del(v.dia).gastos.comisiones + v.comision);
      del(v.dia).comisionesAutomaticas = redondo(del(v.dia).comisionesAutomaticas + v.comision);
    }
  }
  for (const m of movimientos.filter((x) => x.moneda === 'COP')) {
    const grupo = m.tipo === 'gasto' ? del(m.fecha).gastos : del(m.fecha).ingresos;
    const clave = m.tipo === 'gasto' ? (m.categoria in grupo ? m.categoria : 'otros') : 'otros';
    grupo[clave] = redondo(grupo[clave] + m.valor);
  }
  let acumulado = 0;
  for (const m of meses) {
    m.totalIngresos = suma(Object.values(m.ingresos));
    m.totalGastos = suma(Object.values(m.gastos));
    m.resultado = redondo(m.totalIngresos - m.totalGastos);
    acumulado = redondo(acumulado + m.resultado);
    m.acumulado = acumulado;
  }
  const totalDe = (grupo, claves) => Object.fromEntries(claves.map((k) => [k, suma(meses, (m) => m[grupo][k])]));
  const ingresos = suma(meses, (m) => m.totalIngresos);
  const gastos = suma(meses, (m) => m.totalGastos);

  // El año pasado hasta el mismo día, para comparar periodos iguales.
  const corte = String(anio) === hoy.slice(0, 4) ? `${anio - 1}${hoy.slice(4)}` : `${anio - 1}-12-31`;
  const anterior = redondo(suma(previas.filter((v) => v.moneda === 'COP' && v.dia <= corte), (v) => v.valor)
    + suma(movPrevios.filter((m) => m.moneda === 'COP' && m.fecha <= corte), (m) => m.valor));

  return {
    anio, hoy, meses,
    totales: {
      ingresos, gastos, resultado: redondo(ingresos - gastos), margen: ingresos > 0 ? (ingresos - gastos) / ingresos : null,
      ventas: ventas.length, porLinea: totalDe('ingresos', Object.keys(LINEAS)), porCategoria: totalDe('gastos', Object.keys(CATEGORIAS.gasto)),
      ingresosAnioAnterior: anterior,
      // Comisiones de Mercado Pago y PayPal leídas de los pagos (ya están en porCategoria.comisiones).
      comisionesAutomaticas: suma(meses, (m) => m.comisionesAutomaticas),
    },
    otrasMonedas: {
      ingresos: porMoneda([...ventas, ...movimientos.filter((m) => m.tipo === 'ingreso')]),
      gastos: porMoneda([...movimientos.filter((m) => m.tipo === 'gasto'),
        ...ventas.filter((v) => v.comision > 0).map((v) => ({ moneda: v.moneda, valor: v.comision }))]),
    },
    etiquetas: { lineas: LINEAS, categorias: CATEGORIAS, monedas: MONEDAS },
  };
}

/* ── El mes en curso, contra el mismo tramo del mes pasado ───── */

export async function mesEnCurso(db, { now = new Date() } = {}) {
  const hoy = bogotaYmd(now);
  const [anio, mes, dia] = hoy.split('-').map(Number);
  const inicio = inicioDeMes(anio, mes);
  const [pa, pm] = mes === 1 ? [anio - 1, 12] : [anio, mes - 1];
  const inicioPrevio = inicioDeMes(pa, pm);
  // Hasta el mismo día y la misma hora; si el mes pasado fue más corto, hasta su último día.
  const hastaPrevio = new Date(Math.min(inicio.getTime(), inicioPrevio.getTime() + (now - inicio)));
  const diaPrevio = bogotaYmd(new Date(hastaPrevio.getTime() - 1));
  const cop = (filas) => suma(filas.filter((f) => f.moneda === 'COP'), (f) => f.valor);
  const [v, vp, m, mp, meta] = await Promise.all([
    leerVentas(db, { desde: inicio, hasta: new Date(now.getTime() + 1) }),
    leerVentas(db, { desde: inicioPrevio, hasta: hastaPrevio }),
    leerMovimientos(db, { desde: `${hoy.slice(0, 7)}-01`, hasta: hoy }),
    leerMovimientos(db, { desde: bogotaYmd(inicioPrevio), hasta: diaPrevio }),
    one(db, 'SELECT ingresos_meta, gastos_tope FROM finanzas_metas WHERE mes = $1::date', [`${hoy.slice(0, 7)}-01`]),
  ]);
  const de = (vs, ms) => {
    const ingresos = redondo(cop(vs) + cop(ms.filter((x) => x.tipo === 'ingreso')));
    const gastos = cop(ms.filter((x) => x.tipo === 'gasto'));
    return { ingresos, gastos, resultado: redondo(ingresos - gastos), ventas: vs.length };
  };
  return {
    mes: hoy.slice(0, 7), dia, actual: de(v, m), anterior: de(vp, mp),
    metaIngresos: meta?.ingresos_meta == null ? null : Number(meta.ingresos_meta),
    topeGastos: meta?.gastos_tope == null ? null : Number(meta.gastos_tope),
  };
}

/* ── Estadística ─────────────────────────────────────────────── */

const mediana = (xs) => {
  if (!xs.length) return null;
  const o = [...xs].sort((a, b) => a - b);
  const i = Math.floor(o.length / 2);
  return o.length % 2 ? o[i] : redondo((o[i - 1] + o[i]) / 2);
};

export async function estadisticas(db, { dias = 90, now = new Date() } = {}) {
  const desde = bogotaDayStart(bogotaYmd(new Date(now.getTime() - (dias - 1) * 86400000)));
  const hasta = new Date(now.getTime() + 1);
  const ventas = await leerVentas(db, { desde, hasta });
  const deCop = ventas.filter((v) => v.moneda === 'COP' && v.valor > 0);

  const productos = new Map();
  for (const v of ventas) {
    const k = `${v.linea}|${v.producto}`;
    const p = productos.get(k) || { linea: v.linea, producto: v.producto, ventas: 0, cop: 0 };
    p.ventas += 1;
    if (v.moneda === 'COP') p.cop = redondo(p.cop + v.valor);
    productos.set(k, p);
  }
  // 0 = lunes. La fecha en Colombia, no la del servidor.
  const porDiaSemana = Array(7).fill(0);
  const porHora = Array(24).fill(0);
  for (const v of ventas) {
    const local = new Date(v.fecha.getTime() - 5 * 3600000);
    porDiaSemana[(local.getUTCDay() + 6) % 7] += 1;
    porHora[local.getUTCHours()] += 1;
  }
  const compras = new Map();
  for (const v of ventas) if (v.correo) compras.set(v.correo, (compras.get(v.correo) || 0) + 1);

  const embudo = await one(
    db,
    `WITH nuevas AS (SELECT id FROM aula_users WHERE deleted_at IS NULL AND role = 'participant' AND NOT is_demo AND created_at >= $1 AND created_at < $2)
     SELECT (SELECT count(*)::int FROM nuevas) AS cuentas,
            (SELECT count(DISTINCT e.user_id)::int FROM aula_enrollments e JOIN nuevas n ON n.id = e.user_id) AS inscritas,
            (SELECT count(DISTINCT e.user_id)::int FROM aula_enrollments e JOIN nuevas n ON n.id = e.user_id WHERE e.progress_pct > 0 OR e.completed_at IS NOT NULL) AS empezaron,
            (SELECT count(DISTINCT e.user_id)::int FROM aula_enrollments e JOIN nuevas n ON n.id = e.user_id WHERE e.completed_at IS NOT NULL) AS terminaron,
            (SELECT count(DISTINCT p.user_id)::int FROM aula_certificate_payments p JOIN nuevas n ON n.id = p.user_id WHERE p.status = 'aprobado') AS pagaron`,
    [desde, hasta],
  );
  const notas = await many(db, "SELECT puntuacion, count(*)::int AS n FROM opiniones_curso WHERE estado = 'publicada' GROUP BY 1");
  const totalNotas = suma(notas, (x) => x.n);

  return {
    dias, desde: desde.toISOString(), hasta: now.toISOString(),
    ventas: ventas.length,
    ticketPromedio: deCop.length ? Math.round(suma(deCop, (v) => v.valor) / deCop.length) : null,
    ticketMediano: mediana(deCop.map((v) => v.valor)),
    compradores: compras.size,
    recompran: [...compras.values()].filter((n) => n > 1).length,
    productos: [...productos.values()].sort((a, b) => b.cop - a.cop || b.ventas - a.ventas).slice(0, 12),
    porDiaSemana, porHora, embudo,
    calificaciones: {
      total: totalNotas,
      promedio: totalNotas ? Math.round((suma(notas, (x) => x.n * x.puntuacion) / totalNotas) * 10) / 10 : null,
      porEstrella: [5, 4, 3, 2, 1].map((e) => ({ estrellas: e, n: notas.find((x) => Number(x.puntuacion) === e)?.n || 0 })),
    },
    lineas: LINEAS,
  };
}

/* ── Excel ───────────────────────────────────────────────────── */

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const aDia = (ymd) => new Date(`${ymd}T00:00:00Z`);

/** El libro del año: resultados con fórmulas, ventas una por una, movimientos y cómo leerlo. */
export async function excelDelAnio(db, { anio, now = new Date() }) {
  const r = await resumenFinanciero(db, { anio, now });
  const ventas = await leerVentas(db, { desde: inicioDeMes(anio, 1), hasta: inicioDeMes(anio, 13) });
  const movimientos = await leerMovimientos(db, { desde: `${anio}-01-01`, hasta: `${anio}-12-31`, conAnulados: true, limite: 50000 });

  const ULT = letra(12); // Dic
  const TOT = letra(13);
  const filas = [];
  const n = () => filas.length + 2; // la fila 1 es el encabezado
  const deMeses = (titulo, f) => {
    const i = n();
    const valores = r.meses.map(f);
    filas.push([titulo, ...valores, { f: `SUM(B${i}:${ULT}${i})`, v: suma(valores), negrita: true }]);
  };
  const total = (titulo, a, b, f) => {
    const valores = r.meses.map(f);
    filas.push([{ v: titulo, negrita: true }, ...valores.map((v, j) => ({ f: `SUM(${letra(j + 1)}${a}:${letra(j + 1)}${b})`, v, negrita: true })),
      { f: `SUM(${TOT}${a}:${TOT}${b})`, v: suma(valores), negrita: true }]);
    return n() - 1;
  };
  const a1 = n();
  for (const [k, t] of Object.entries(LINEAS)) deMeses(t, (m) => m.ingresos[k]);
  const fi = total('Total ingresos', a1, n() - 1, (m) => m.totalIngresos);
  filas.push([]);
  const a2 = n();
  for (const [k, t] of Object.entries(CATEGORIAS.gasto)) deMeses(t, (m) => m.gastos[k]);
  const fg = total('Total gastos', a2, n() - 1, (m) => m.totalGastos);
  filas.push([]);
  const fr = n();
  filas.push([{ v: 'Resultado (ingresos − gastos)', negrita: true },
    ...[...r.meses.map((m) => m.resultado), r.totales.resultado].map((v, j) => ({ f: `${letra(j + 1)}${fi}-${letra(j + 1)}${fg}`, v, negrita: true }))]);
  filas.push(['Resultado acumulado', ...r.meses.map((m, j) => ({ f: j ? `${letra(j)}${fr + 1}+${letra(j + 1)}${fr}` : `B${fr}`, v: m.acumulado }))]);
  filas.push(['Margen', ...[...r.meses.map((m) => (m.totalIngresos ? m.resultado / m.totalIngresos : 0)), r.totales.margen || 0]
    .map((v, j) => ({ f: `IF(${letra(j + 1)}${fi}=0,0,${letra(j + 1)}${fr}/${letra(j + 1)}${fi})`, v, formato: 'porcentaje' }))]);
  filas.push(['Número de ventas', ...r.meses.map((m) => ({ v: m.ventas, formato: 'entero' })), { f: `SUM(B${n()}:${ULT}${n()})`, v: r.totales.ventas, formato: 'entero', negrita: true }]);

  return libro([
    {
      nombre: `Resultados ${anio}`, fijas: 1, filas,
      columnas: [{ titulo: `Pesos colombianos · ${anio}`, ancho: 32 }, ...MESES.map((t) => ({ titulo: t, ancho: 13, formato: 'pesos' })), { titulo: 'Total del año', ancho: 16, formato: 'pesos' }],
    },
    {
      nombre: 'Ventas',
      columnas: [
        { titulo: 'Fecha', ancho: 12, formato: 'fecha' }, { titulo: 'Línea', ancho: 14 }, { titulo: 'Producto', ancho: 52 }, { titulo: 'Persona', ancho: 28 },
        { titulo: 'Correo', ancho: 32 }, { titulo: 'Valor', ancho: 14, formato: 'decimal' }, { titulo: 'Moneda', ancho: 9 }, { titulo: 'Medio', ancho: 18 }, { titulo: 'Referencia', ancho: 20 },
        { titulo: 'TRM del pago', ancho: 13, formato: 'decimal' }, { titulo: 'Equivalente en COP', ancho: 18, formato: 'pesos' },
        { titulo: 'Comisión del medio', ancho: 16, formato: 'decimal' }, { titulo: 'Neto', ancho: 14, formato: 'decimal' },
      ],
      filas: ventas.map((v) => [aDia(v.dia), LINEAS[v.linea], v.producto, v.nombre, v.correo, v.valor, v.moneda, v.medio, v.ref, v.tasa, v.equivalenteCop, v.comision, v.neto]),
    },
    {
      nombre: 'Gastos y otros ingresos',
      columnas: [
        { titulo: 'Fecha', ancho: 12, formato: 'fecha' }, { titulo: 'Tipo', ancho: 10 }, { titulo: 'Categoría', ancho: 24 }, { titulo: 'Concepto', ancho: 44 }, { titulo: 'Tercero', ancho: 26 },
        { titulo: 'Valor', ancho: 14, formato: 'decimal' }, { titulo: 'Moneda', ancho: 9 }, { titulo: 'Medio de pago', ancho: 18 }, { titulo: 'Comprobante', ancho: 18 }, { titulo: 'Estado', ancho: 12 }, { titulo: 'Nota', ancho: 40 },
      ],
      filas: [...movimientos].reverse().map((m) => [aDia(m.fecha), m.tipo === 'gasto' ? 'Gasto' : 'Ingreso', m.categoriaNombre, m.concepto, m.tercero, m.valor, m.moneda,
        m.medioPago, m.comprobante, m.anulado ? 'Anulado' : 'Vigente', m.anulado ? `Anulado: ${m.motivoAnulacion || 'sin motivo'}` : m.nota]),
    },
    {
      nombre: 'Cómo leerlo',
      columnas: [{ titulo: 'Notas', ancho: 110 }],
      filas: [
        ['Cada venta cuenta el día en que se aprobó el pago, por el valor que pagó el comprador.'],
        ['El precio que paga el comprador incluye la comisión del medio de pago. Las comisiones de Mercado Pago y PayPal se leen de cada pago y ya suman en «Comisiones de pago»: no las registres a mano. Las de Hotmart, y las de pagos anteriores al 27-dic-2026, sí se registran a mano.'],
        [`Comisiones de Mercado Pago y PayPal leídas de los pagos en ${anio}: ${r.totales.comisionesAutomaticas.toLocaleString('es-CO')} COP. En la hoja «Ventas», «Neto» = valor − comisión (antes de retenciones).`],
        ['La hoja de resultados suma solo pesos colombianos. Las ventas y los gastos en otra moneda están en sus hojas, con su moneda.'],
        ['Las ventas con PayPal traen la TRM oficial del día del pago (Superintendencia Financiera) y su equivalente en pesos, para el contador. Su comisión, en dólares, va en «Gastos en USD que no están sumados».'],
        ...Object.entries(r.otrasMonedas.ingresos).map(([m, v]) => [`Ingresos en ${m} que no están sumados: ${v.toLocaleString('es-CO')}`]),
        ...Object.entries(r.otrasMonedas.gastos).map(([m, v]) => [`Gastos en ${m} que no están sumados: ${v.toLocaleString('es-CO')}`]),
        ['Una venta de guía reembolsada por Hotmart sale de los ingresos. Los movimientos anulados se ven en su hoja, pero no suman.'],
        ['Es un control interno. No reemplaza la contabilidad oficial ni la facturación electrónica.'],
        [`Generado el ${bogotaYmd(now)} (hora de Colombia).`],
      ],
    },
  ]);
}
