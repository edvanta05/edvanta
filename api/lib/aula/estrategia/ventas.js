/**
 * Ventas pagadas, series diarias, pronóstico y días fuera de lo normal.
 *
 * Las ventas son las mismas de Finanzas (lib/finanzas.js › leerVentas).
 * Aquí solo cuentan las que alguien pagó: un certificado de cortesía no es
 * una venta. Los dólares de PayPal entran por la TRM guardada en la orden;
 * lo cobrado en otra moneda sin tasa no se suma (se informa cuántas son).
 */
import { leerVentas } from '../../finanzas.js';
import { many, one } from '../db.js';
import { bogotaDayStart, bogotaYmd } from '../http.js';
import { anomalias, media, mediana, pronosticar, suma } from './nucleo.js';

export const DIA = 86400000;
export const sumarDias = (ymd, n) => new Date(Date.parse(`${ymd}T12:00:00Z`) + n * DIA).toISOString().slice(0, 10);
export const diasEntre = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / DIA);
/** 0 = lunes. */
export const diaSemana = (ymd) => (new Date(`${ymd}T12:00:00Z`).getUTCDay() + 6) % 7;

export const valorCop = (v) => (v.moneda === 'COP' ? v.valor : v.equivalenteCop ?? null);

/** Ventas con pago. `cop` es su valor en pesos, o null si no hay tasa. */
export async function ventasPagadas(db, { desde, hasta }) {
  return (await leerVentas(db, { desde, hasta })).filter((v) => Number(v.valor) > 0).map((v) => ({ ...v, cop: valorCop(v) }));
}
export const todasLasVentas = (db, now) => ventasPagadas(db, { desde: new Date('2020-01-01T00:00:00Z'), hasta: new Date(now.getTime() + 1) });

const enSerie = (desde, hasta, porDia) => Array.from({ length: Math.max(0, diasEntre(desde, hasta) + 1) }, (_, i) => porDia.get(sumarDias(desde, i)) || 0);
const agrupar = (filas, clave, valor) => { const m = new Map(); for (const f of filas) m.set(clave(f), (m.get(clave(f)) || 0) + valor(f)); return m; };

const inicioDeMes = (ymd) => `${ymd.slice(0, 7)}-01`;
const mesSiguiente = (ymd) => inicioDeMes(sumarDias(inicioDeMes(ymd), 32));

/** ¿Qué tan bien habría acertado este mismo método en el pasado? Bloques de 30 días. */
function probarElMetodo(ingresos, primerDia) {
  const pruebas = [];
  for (let b = 1; b <= 6; b += 1) {
    const corte = ingresos.length - 30 * b;
    if (corte < 56) break;
    const p = pronosticar(ingresos.slice(0, corte), primerDia, 30, { vueltas: 600, semilla: 100 + b });
    const real = suma(ingresos.slice(corte, corte + 30));
    pruebas.push({ real, previsto: p.total.medio, dentro: real >= p.total.min && real <= p.total.max });
  }
  if (!pruebas.length) return null;
  const real = suma(pruebas.map((p) => p.real));
  return {
    bloques: pruebas.length, dentro: pruebas.filter((p) => p.dentro).length,
    error: real > 0 ? suma(pruebas.map((p) => Math.abs(p.real - p.previsto))) / real : null,
  };
}

export async function pronostico(db, { now = new Date() } = {}) {
  const hoy = bogotaYmd(now);
  const ayer = sumarDias(hoy, -1);
  const mes1 = inicioDeMes(hoy);
  const ventas = await ventasPagadas(db, { desde: bogotaDayStart(sumarDias(hoy, -400)), hasta: new Date(now.getTime() + 1) });
  const enPesos = ventas.filter((v) => v.cop !== null);
  const porDia = agrupar(enPesos, (v) => v.dia, (v) => v.cop);
  const cuantas = agrupar(enPesos, (v) => v.dia, () => 1);
  const meta = await one(db, 'SELECT ingresos_meta FROM finanzas_metas WHERE mes = $1::date', [mes1]);
  const metaIngresos = meta?.ingresos_meta == null ? null : Number(meta.ingresos_meta);

  const primera = enPesos[0]?.dia || null;
  const delMes = enSerie(mes1, hoy, porDia);
  const llevamos = suma(delMes);
  const fin = sumarDias(mesSiguiente(hoy), -1);
  const faltanDias = diasEntre(hoy, fin) + 1; // hoy incluido: todavía se puede vender
  const recientes = enPesos.filter((v) => v.dia >= sumarDias(hoy, -90));
  const ticket = recientes.length ? suma(recientes.map((v) => v.cop)) / recientes.length : null;
  const base = {
    hoy, mes: hoy.slice(0, 7), llevamos, ventasDelMes: enPesos.filter((v) => v.dia >= mes1).length, metaIngresos, faltanDias, ticket,
    otrasMonedas: ventas.length - enPesos.length, primeraVenta: primera,
    historia: primera ? diasEntre(primera, ayer) + 1 : 0,
    faltaParaMeta: metaIngresos === null ? null : Math.max(0, metaIngresos - llevamos),
    ventasParaMeta: metaIngresos === null || !ticket ? null : Math.ceil(Math.max(0, metaIngresos - llevamos) / ticket),
    acumuladoReal: delMes.map(((t) => (x, i) => { t.v += x; return { dia: sumarDias(mes1, i), valor: t.v }; })({ v: 0 })),
  };
  const inicio = primera && primera < sumarDias(hoy, -365) ? sumarDias(hoy, -365) : primera;
  const serie = inicio ? enSerie(inicio, ayer, porDia) : [];
  // Menos de 8 semanas o de 10 ventas: cualquier número sería inventado.
  if (serie.length < 56 || enPesos.length < 10) return { ...base, listo: false, necesita: { dias: 56, ventas: 10, tieneDias: serie.length, tieneVentas: enPesos.length } };

  const sig = mesSiguiente(hoy);
  const dos = mesSiguiente(sig);
  const tres = mesSiguiente(dos);
  const hasta = diasEntre(hoy, tres);
  const p = pronosticar(serie, diaSemana(inicio), hasta, {
    conteo: enSerie(inicio, ayer, cuantas), cortes: [[0, faltanDias], [faltanDias, diasEntre(hoy, dos)], [diasEntre(hoy, dos), hasta]],
  });
  // Hoy ya va corriendo: el mes nunca cierra por debajo de lo que ya se vendió.
  const hastaAyer = llevamos - (porDia.get(hoy) || 0);
  const piso = (x) => Math.max(llevamos, hastaAyer + x);
  const cierre = { medio: piso(p.cortes[0].medio), min: piso(p.cortes[0].min), max: piso(p.cortes[0].max) };
  // Probabilidad de llegar: qué parte de las simulaciones del mes alcanza la meta.
  const delMesSimulado = pronosticar(serie, diaSemana(inicio), faltanDias, { vueltas: 4000 });
  const probabilidad = metaIngresos === null ? null
    : Array.from(delMesSimulado.total.muestras).filter((x) => piso(x) >= metaIngresos).length / delMesSimulado.total.muestras.length;
  return {
    ...base, listo: true, cierre, probabilidad,
    proyeccion: p.acumulado.slice(0, faltanDias).map((x, i) => ({ dia: sumarDias(hoy, i), medio: piso(x.medio), min: piso(x.min), max: piso(x.max) })),
    meses: [{ mes: hoy.slice(0, 7), ...cierre }, { mes: sig.slice(0, 7), ...p.cortes[1] }, { mes: dos.slice(0, 7), ...p.cortes[2] }],
    prueba: probarElMetodo(serie, diaSemana(inicio)),
  };
}

/* ── Días fuera de lo normal ─────────────────────────────────── */

const conteoDiario = async (db, tabla, columna, extra, desde) => new Map((await many(
  db, `SELECT to_char((${columna} AT TIME ZONE 'America/Bogota')::date, 'YYYY-MM-DD') AS dia, count(*)::int AS n FROM ${tabla} WHERE ${columna} >= $1 ${extra} GROUP BY 1`, [bogotaDayStart(desde)],
)).map((r) => [r.dia, r.n]));

/** Cada cifra diaria de las últimas 9 semanas, sin hoy (el día va a medias). */
export async function vigilancia(db, { now = new Date() } = {}) {
  const hoy = bogotaYmd(now);
  const desde = sumarDias(hoy, -63);
  const ayer = sumarDias(hoy, -1);
  const [visitas, contactos, cuentas, inscripciones, ventas] = await Promise.all([
    conteoDiario(db, 'analitica_sesiones', 'inicio_el', '', desde),
    conteoDiario(db, 'crm_contactos', 'primera_vez_el', 'AND NOT equipo', desde),
    conteoDiario(db, 'aula_users', 'created_at', "AND deleted_at IS NULL AND role = 'participant' AND NOT is_demo", desde),
    conteoDiario(db, 'aula_enrollments', 'assigned_at', 'AND assignment_id IS NULL', desde),
    ventasPagadas(db, { desde: bogotaDayStart(desde), hasta: bogotaDayStart(hoy) }).then((v) => agrupar(v, (x) => x.dia, () => 1)),
  ]);
  const series = [['visitas', 'Visitas', visitas], ['contactos', 'Personas nuevas en la base', contactos], ['cuentas', 'Cuentas nuevas', cuentas],
    ['inscripciones', 'Inscripciones a cursos', inscripciones], ['ventas', 'Ventas', ventas]];
  return series.map(([clave, nombre, m]) => {
    // La serie empieza cuando empieza a haber datos: antes no era cero, era que no se medía.
    const primero = [...m.keys()].sort()[0];
    const ini = primero && primero > desde ? primero : desde;
    const valores = primero ? enSerie(ini, ayer, m) : [];
    const semana = valores.slice(-7);
    const previas = valores.slice(-35, -7);
    return {
      clave, nombre, dias: valores.length, semana: suma(semana),
      normal: previas.length >= 14 ? Math.round(media(previas) * 7 * 10) / 10 : null,
      mediana: mediana(valores),
      avisos: anomalias(valores).filter((a) => a.i >= valores.length - 14).map((a) => ({ dia: sumarDias(ini, a.i), valor: a.valor, esperado: a.esperado, sube: a.puntaje > 0 })),
    };
  });
}
