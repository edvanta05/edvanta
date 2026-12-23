/**
 * Finanzas (/api/aula/admin/finanzas) — solo administradores.
 *
 *   GET  /?anio=2026                 ingresos, gastos y resultado mes por mes
 *   GET  /mes                        el mes en curso contra el mismo tramo del anterior
 *   GET  /estadisticas?dias=90       productos, ticket, días y horas, embudo, calificaciones
 *   GET  /movimientos?anio=&tipo=    gastos y otros ingresos escritos a mano
 *   POST /movimientos                { tipo, fecha, categoria, concepto, valor, moneda?, … }
 *   POST /movimientos/:id/anular     { motivo }
 *   PUT  /metas/:mes                 { ingresos, gastos }   mes = AAAA-MM
 *   GET  /excel?anio=2026            el libro del año
 */
import express from 'express';
import { audit } from '../../lib/aula/audit.js';
import {
  badRequest, bogotaYmd, calendarDate, id as idField, int, notFound, num, oneOf, route, str,
} from '../../lib/aula/http.js';
import {
  CATEGORIAS, MONEDAS, anularMovimiento, estadisticas, excelDelAnio, guardarMetaDelMes, leerMovimientos, mesEnCurso,
  registrarMovimiento, resumenFinanciero,
} from '../../lib/finanzas.js';
import { actorOf } from './middleware.js';

const TOPE = 100_000_000_000;

export function adminFinanzasRouter() {
  const router = express.Router();
  const anioDe = (req) => (req.query.anio === undefined
    ? Number(bogotaYmd(req.aula.now).slice(0, 4))
    : int(req.query.anio, 'anio', 'El año', { min: 2020, max: 2100 }));

  // Son cifras del negocio: que ningún intermediario las guarde.
  router.use((_req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });

  router.get('/', route(async (req, res) => {
    res.json(await resumenFinanciero(req.aula.db, { anio: anioDe(req), now: req.aula.now }));
  }));

  router.get('/mes', route(async (req, res) => {
    res.json(await mesEnCurso(req.aula.db, { now: req.aula.now }));
  }));

  router.get('/estadisticas', route(async (req, res) => {
    const dias = Math.min(730, Math.max(7, Number.parseInt(req.query.dias, 10) || 90));
    res.json(await estadisticas(req.aula.db, { dias, now: req.aula.now }));
  }));

  router.get('/movimientos', route(async (req, res) => {
    const anio = anioDe(req);
    const tipo = oneOf(req.query.tipo, 'tipo', 'El tipo', ['gasto', 'ingreso'], { optional: true });
    res.json({ items: await leerMovimientos(req.aula.db, { desde: `${anio}-01-01`, hasta: `${anio}-12-31`, tipo, conAnulados: true, limite: 1000 }) });
  }));

  router.post('/movimientos', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    const b = req.body || {};
    const tipo = oneOf(b.tipo, 'tipo', 'El tipo', ['gasto', 'ingreso']);
    const m = {
      tipo,
      fecha: calendarDate(b.fecha, 'fecha', 'La fecha'),
      categoria: oneOf(b.categoria, 'categoria', 'La categoría', Object.keys(CATEGORIAS[tipo])),
      concepto: str(b.concepto, 'concepto', 'El concepto', { min: 2, max: 200 }),
      tercero: str(b.tercero, 'tercero', 'A quién o de quién', { max: 160, optional: true }),
      valor: num(b.valor, 'valor', 'El valor', { min: 0.01, max: TOPE }),
      moneda: oneOf(b.moneda ?? 'COP', 'moneda', 'La moneda', MONEDAS),
      medioPago: str(b.medioPago, 'medioPago', 'El medio de pago', { max: 60, optional: true }),
      comprobante: str(b.comprobante, 'comprobante', 'El comprobante', { max: 120, optional: true }),
      nota: str(b.nota, 'nota', 'La nota', { max: 1000, optional: true }),
    };
    if (m.fecha > bogotaYmd(now)) throw badRequest('La fecha no puede ser futura: registra el movimiento cuando ocurra.', { field: 'fecha' });
    if (m.fecha < '2020-01-01') throw badRequest('Revisa el año de la fecha.', { field: 'fecha' });
    const fila = await registrarMovimiento(db, m, actorOf(req));
    await audit(db, {
      actor: actorOf(req), action: 'finanzas.registrar', entityType: 'finanzas_movimiento', entityId: fila.id,
      summary: `${tipo === 'gasto' ? 'Gasto' : 'Ingreso'} «${fila.concepto}» por ${fila.valor} ${fila.moneda} (${fila.fecha})`, ip,
    });
    res.status(201).json(fila);
  }));

  router.post('/movimientos/:id/anular', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    const id = idField(req.params.id);
    const motivo = str(req.body?.motivo, 'motivo', 'El motivo', { min: 5, max: 300 });
    const fila = await anularMovimiento(db, id, { motivo, actor: actorOf(req), now });
    if (!fila) throw notFound('Ese movimiento no existe o ya estaba anulado.');
    await audit(db, {
      actor: actorOf(req), action: 'finanzas.anular', entityType: 'finanzas_movimiento', entityId: id,
      summary: `Anulado: «${fila.concepto}» por ${fila.valor} ${fila.moneda}`, reason: motivo, ip,
    });
    res.json(fila);
  }));

  router.put('/metas/:mes', route(async (req, res) => {
    const { db, ip } = req.aula;
    const { mes } = req.params;
    if (!/^20[2-9]\d-(0[1-9]|1[0-2])$/.test(mes)) throw badRequest('El mes debe tener el formato AAAA-MM.', { field: 'mes' });
    const meta = await guardarMetaDelMes(db, mes, {
      ingresos: num(req.body?.ingresos, 'ingresos', 'La meta de ingresos', { min: 0, max: TOPE, optional: true }),
      gastos: num(req.body?.gastos, 'gastos', 'El tope de gastos', { min: 0, max: TOPE, optional: true }),
    }, actorOf(req));
    await audit(db, {
      actor: actorOf(req), action: 'finanzas.meta', entityType: 'finanzas_meta',
      summary: `Meta de ${mes}: ingresos ${meta.ingresos ?? 'sin meta'}, gastos ${meta.gastos ?? 'sin tope'}`, ip,
    });
    res.json(meta);
  }));

  router.get('/excel', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    const anio = anioDe(req);
    const archivo = await excelDelAnio(db, { anio, now });
    await audit(db, { actor: actorOf(req), action: 'finanzas.exportar', entityType: 'finanzas', summary: `Finanzas de ${anio} en Excel`, ip });
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="edvanta-finanzas-${anio}.xlsx"`);
    res.send(archivo);
  }));

  return router;
}
