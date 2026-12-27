/**
 * Programa de afiliados.
 *
 * El panel de la persona (/api/aula/afiliados, con sesión):
 *   GET  /                 { afiliado | null, condiciones }
 *   POST /                 { acepta: true }  se inscribe
 *   GET  /panel?dias=30    clics, inscripciones, ventas, ganancias y saldo (&enlace=ID: solo ese enlace)
 *   GET  /campanas         lo que más le rindió en los últimos 7 días
 *   GET  /referidos        inscripciones por sus enlaces, sin decir quién
 *   GET  /productos        qué puede recomendar y cuánto ganaría
 *   GET  /enlaces          sus enlaces con sus resultados
 *   POST /enlaces          { destino, nombre?, canal? }
 *   PUT  /enlaces/:id      { nombre, canal?, archivado? }
 *   GET  /ganancias        comisiones y pagos recibidos
 *   GET  /ganancias.csv
 *   PUT  /datos-de-pago    { medio, titular, documento, banco?, cuenta }
 *
 * La administración (/api/aula/admin/afiliados):
 *   GET  /                 todas las personas, con lo que se les debe
 *   GET  /:id
 *   POST /:id/estado       { estado, motivo? }
 *   POST /:id/pagos        { moneda, valor, comprobante }
 *   POST /comisiones/:id/anular { motivo }
 */
import express from 'express';
import {
  DIAS_ATRIBUCION, DIAS_VALIDACION, PORCENTAJE, afiliadoDe, anularComision, cambiarEstado, campanasDeLaSemana, comisionesDe, crearEnlace, detalleDeAfiliado, editarEnlace, enlacesDe,
  guardarDatosDePago, inscribirAfiliado, listarAfiliados, pagosDe, panelDe, redondear, referidosDe, registrarPagoAfiliado,
} from '../../lib/afiliados.js';
import { many } from '../../lib/aula/db.js';
import { AulaError, bogotaYmd, bool, id as idField, num, oneOf, route, str } from '../../lib/aula/http.js';
import { ebookALaVenta, ebooksConPdf } from '../../lib/ebooks.js';
import { precioDelCertificado } from '../../lib/precio-certificado.js';
import { actorOf } from './middleware.js';

const CONDICIONES = { porcentaje: PORCENTAJE, diasAtribucion: DIAS_ATRIBUCION, diasValidacion: DIAS_VALIDACION };
const PERIODOS = ['7', '30', '90'];

/** Los cursos y ebooks que hoy se pueden cobrar, con la comisión estimada. */
async function productos(db, now) {
  const cursos = await many(
    db,
    `SELECT c.id, c.title, c.certificate_price, c.area, c.category, c.publico, c.cover_url, c.cover_file_id, c.published_at, ps.slug
       FROM aula_courses c
       JOIN public_slugs ps ON ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current
      WHERE c.kind = 'edvanta' AND c.status = 'publicado' AND c.deleted_at IS NULL AND c.current_version_id IS NOT NULL AND c.certificate_price > 0
      ORDER BY c.title`,
  );
  const gana = (precio) => redondear((precio * PORCENTAJE) / 100, 'COP');
  const deCursos = cursos.map((c) => {
    // El precio de quien compra desde Colombia al inscribirse; el de otros
    // países o fuera del plazo de la oferta es distinto, y la comisión también.
    const { precio } = precioDelCertificado(c, { pais: 'CO', ahora: now });
    return {
      id: `curso-${c.id}`, tipo: 'curso', nombre: c.title, destino: `/${c.slug}`, precio, comision: gana(precio),
      area: c.area, categoria: c.category, publico: c.publico, publicadoEl: c.published_at,
      portada: c.cover_file_id ? `/api/cursos-edvanta/${c.id}/portada` : c.cover_url,
    };
  });
  const deEbooks = [...await ebooksConPdf()].map((id) => {
    const e = ebookALaVenta(id);
    return { id, tipo: 'ebook', nombre: e.name.replace(/^Ebook: /, ''), destino: `/ebooks/${id}`, precio: Number(e.price), comision: gana(Number(e.price)), portada: `/img/ebooks/${id}.webp` };
  }).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  return [...deCursos, ...deEbooks];
}

const ESTADO = { validacion: 'En validación', disponible: 'Disponible', pagada: 'Pagada', anulada: 'Anulada' };
// Una celda que empieza por = + - @ se ejecuta como fórmula en Excel.
const celda = (v) => {
  const s = String(v ?? '');
  return `"${(typeof v === 'string' && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export function afiliadosRouter({ siteUrl }) {
  const router = express.Router();
  const sitio = () => process.env.SITE_URL || siteUrl || 'https://edvanta.co';

  // El programa es del profesional que estudia por su cuenta: el equipo de
  // una institución y quien la administra no lo tienen
  // (docs/aula/PROFESIONALES-E-INSTITUCIONES.md).
  router.use((req, res, next) => {
    const u = req.aula.user;
    if (u.companyId != null || u.role === 'empresa') {
      return next(new AulaError(403, 'afiliados_no_disponible', 'El programa de afiliados es para profesionales que estudian por su cuenta.'));
    }
    return next();
  });

  const afiliado = async (req) => {
    const a = await afiliadoDe(req.aula.db, req.aula.user.id);
    if (!a) throw new AulaError(403, 'sin_afiliacion', 'Primero inscríbete en el programa de afiliados.');
    return a;
  };

  router.get('/', route(async (req, res) => {
    res.json({ afiliado: await afiliadoDe(req.aula.db, req.aula.user.id), condiciones: CONDICIONES });
  }));

  router.post('/', route(async (req, res) => {
    const a = await inscribirAfiliado(req.aula.db, req.aula.user, { acepta: req.body?.acepta }, req.aula.now);
    res.status(201).json({ afiliado: a, condiciones: CONDICIONES });
  }));

  router.get('/panel', route(async (req, res) => {
    const a = await afiliado(req);
    const dias = Number(oneOf(req.query.dias, 'dias', 'El periodo', PERIODOS, { optional: true }) || 30);
    res.json(await panelDe(req.aula.db, a.id, { dias, enlaceId: req.query.enlace ? idField(req.query.enlace, 'enlace', 'El enlace') : null, now: req.aula.now }));
  }));

  router.get('/campanas', route(async (req, res) => {
    const a = await afiliado(req);
    res.json({ campanas: await campanasDeLaSemana(req.aula.db, a.id, req.aula.now) });
  }));

  router.get('/referidos', route(async (req, res) => {
    const a = await afiliado(req);
    res.json(await referidosDe(req.aula.db, a.id));
  }));

  router.get('/productos', route(async (req, res) => {
    await afiliado(req);
    // Sin HOTMART_HOTTOK no llega el aviso de las guías vendidas: el panel no promete esa comisión.
    res.json({ productos: await productos(req.aula.db, req.aula.now), guiasActivas: Boolean(process.env.HOTMART_HOTTOK) });
  }));

  router.get('/enlaces', route(async (req, res) => {
    const a = await afiliado(req);
    res.json({ enlaces: await enlacesDe(req.aula.db, a.id, { siteUrl: sitio() }) });
  }));

  router.post('/enlaces', route(async (req, res) => {
    const a = await afiliado(req);
    const enlace = await crearEnlace(req.aula.db, a, {
      destino: str(req.body?.destino, 'destino', 'La página', { max: 600 }),
      nombre: str(req.body?.nombre, 'nombre', 'El nombre', { max: 160, optional: true }),
      canal: str(req.body?.canal, 'canal', 'El canal', { max: 40, optional: true }),
    }, { siteUrl: sitio(), now: req.aula.now });
    res.status(201).json(enlace);
  }));

  router.put('/enlaces/:id', route(async (req, res) => {
    const a = await afiliado(req);
    res.json(await editarEnlace(req.aula.db, a.id, idField(req.params.id), {
      nombre: str(req.body?.nombre, 'nombre', 'El nombre', { max: 160 }),
      canal: str(req.body?.canal, 'canal', 'El canal', { max: 40, optional: true }),
      archivado: bool(req.body?.archivado, 'archivado', 'Archivado', { optional: true }),
    }, req.aula.now));
  }));

  router.get('/ganancias', route(async (req, res) => {
    const a = await afiliado(req);
    const { db, now } = req.aula;
    const [comisiones, pagos] = await Promise.all([comisionesDe(db, a.id, { now }), pagosDe(db, a.id)]);
    res.json({ comisiones, pagos });
  }));

  router.get('/ganancias.csv', route(async (req, res) => {
    const a = await afiliado(req);
    const filas = await comisionesDe(req.aula.db, a.id, { limite: 10_000, now: req.aula.now });
    const lineas = [
      ['Fecha', 'Productos', 'Enlace', 'Estado', 'Valor de la venta', 'Porcentaje', 'Comisión', 'Moneda', 'Nota'],
      ...filas.map((f) => [bogotaYmd(f.fecha), f.productos.join(' + '), f.enlace, ESTADO[f.estado], f.base, f.porcentaje, f.comision, f.moneda, f.motivo || '']),
    ];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="edvanta-comisiones.csv"');
    res.send(`\uFEFF${lineas.map((l) => l.map(celda).join(';')).join('\r\n')}`);
  }));

  router.put('/datos-de-pago', route(async (req, res) => {
    const a = await afiliado(req);
    const b = req.body || {};
    const medio = oneOf(b.medio, 'medio', 'El medio de pago', ['nequi', 'daviplata', 'cuenta', 'paypal']);
    const datos = {
      medio,
      titular: str(b.titular, 'titular', 'El titular', { min: 3, max: 160 }),
      documento: str(b.documento, 'documento', 'El documento', { min: 4, max: 40 }),
      banco: medio === 'cuenta' ? str(b.banco, 'banco', 'El banco y el tipo de cuenta', { min: 3, max: 80 }) : null,
      cuenta: str(b.cuenta, 'cuenta', medio === 'paypal' ? 'El correo de PayPal' : 'El número', { min: 5, max: 120 }),
    };
    res.json({ afiliado: await guardarDatosDePago(req.aula.db, a.id, datos), condiciones: CONDICIONES });
  }));

  return router;
}

export function adminAfiliadosRouter({ siteUrl }) {
  const router = express.Router();
  const sitio = () => process.env.SITE_URL || siteUrl || 'https://edvanta.co';
  const idDe = (req) => idField(req.params.id);
  const detalle = (req) => detalleDeAfiliado(req.aula.db, idDe(req), { siteUrl: sitio(), now: req.aula.now });

  router.get('/', route(async (req, res) => {
    res.json({ afiliados: await listarAfiliados(req.aula.db, req.aula.now), condiciones: CONDICIONES });
  }));
  router.get('/:id', route(async (req, res) => { res.json(await detalle(req)); }));

  router.post('/comisiones/:id/anular', route(async (req, res) => {
    res.json(await anularComision(req.aula.db, idDe(req), {
      motivo: str(req.body?.motivo, 'motivo', 'El motivo', { min: 5, max: 300 }), actor: actorOf(req), now: req.aula.now,
    }));
  }));

  router.post('/:id/estado', route(async (req, res) => {
    const estado = oneOf(req.body?.estado, 'estado', 'El estado', ['activo', 'suspendido']);
    const motivo = str(req.body?.motivo, 'motivo', 'El motivo', { min: 5, max: 300, optional: estado === 'activo' });
    await cambiarEstado(req.aula.db, idDe(req), { estado, motivo, actor: actorOf(req) });
    res.json(await detalle(req));
  }));

  router.post('/:id/pagos', route(async (req, res) => {
    const pago = await registrarPagoAfiliado(req.aula.db, idDe(req), {
      moneda: oneOf(req.body?.moneda, 'moneda', 'La moneda', ['COP', 'USD']),
      valor: num(req.body?.valor, 'valor', 'El valor', { min: 0.01, max: 1e11 }),
      comprobante: str(req.body?.comprobante, 'comprobante', 'El comprobante', { min: 2, max: 120 }),
      actor: actorOf(req), now: req.aula.now,
    });
    res.status(201).json(pago);
  }));

  return router;
}
