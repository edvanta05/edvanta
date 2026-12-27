/**
 * ============================================================
 *  Rutas de los ebooks (lib/ebooks.js)
 *
 *    GET  /api/ebooks/disponibles        Ids con PDF listo (la página de
 *                                        venta muestra «Comprar» o WhatsApp)
 *    GET  /api/ebooks/descargar?t=…      Descarga con el enlace del correo
 *    GET  /api/admin/ebooks              Estado de cada PDF
 *    PUT  /api/admin/ebooks/:id          Sube o reemplaza un PDF (cuerpo
 *                                        application/pdf)
 *
 *  Las dos rutas de administración aceptan:
 *   - x-admin-token: el ADMIN_TOKEN de siempre, o
 *   - x-ebooks-token con un código del panel del Aula: un administrador lo
 *     genera en /aula/admin (botón «Código para subir ebooks»), dura 6 horas
 *     y queda en la bitácora (lib/ebooks.js, crearCodigoDeSubida), o
 *   - x-ebooks-token con un token de subida que SOLO sirve aquí. Se activa con
 *     EBOOKS_UPLOAD_TOKEN (32 caracteres o más) y EBOOKS_UPLOAD_HASTA (fecha
 *     y hora ISO, p. ej. 2026-12-28T23:59:00-05:00): pasada esa hora deja de
 *     funcionar aunque siga puesto. Ninguna otra ruta lo acepta. Así se
 *     pueden subir los PDF sin entregar el ADMIN_TOKEN, que abre pedidos,
 *     Aula y Contigo Alto Costo.
 *  Cada subida queda en el registro (id, tamaño, huella y quién la hizo).
 * ============================================================
 */
import { timingSafeEqual } from 'node:crypto';
import express from 'express';
import {
  codigoDeSubidaValido, ebookALaVenta, ebooksConPdf, esEbook, guardarPdf, idsDeEbooks, leerDescarga, leerPdf,
  ordenPayPalIncluye, pdfListo, pedidoIncluye, registroDelPdf,
} from '../lib/ebooks.js';

const WHATSAPP = 'https://wa.me/573006332244';
const LARGO_MINIMO_DEL_TOKEN = 32;

const igual = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};

/**
 * Si el token de subida de ebooks sirve ahora. `estado` es lo que muestra
 * /api/health (nunca el valor).
 */
export function estadoDelTokenDeSubida(env = process.env, ahora = Date.now()) {
  const token = String(env.EBOOKS_UPLOAD_TOKEN || '');
  if (!token) return { activo: false, estado: 'missing' };
  if (token.length < LARGO_MINIMO_DEL_TOKEN) return { activo: false, estado: `inactivo: menos de ${LARGO_MINIMO_DEL_TOKEN} caracteres` };
  const hasta = Date.parse(String(env.EBOOKS_UPLOAD_HASTA || ''));
  if (!Number.isFinite(hasta)) return { activo: false, estado: 'inactivo: falta EBOOKS_UPLOAD_HASTA' };
  if (hasta <= ahora) return { activo: false, estado: `vencido el ${new Date(hasta).toISOString()}` };
  return { activo: true, estado: `activo hasta ${new Date(hasta).toISOString()}`, token };
}
const MAX_PDF = 40 * 1024 * 1024;

function paginaDeAviso(res, estado, titulo, texto) {
  res.status(estado).set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
  res.send(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${titulo} · Edvanta</title>
<body style="font-family:system-ui,sans-serif;max-width:560px;margin:12vh auto;padding:0 20px;color:#1c2a5c;line-height:1.5">
<h1 style="font-size:1.4rem">${titulo}</h1><p>${texto}</p>
<p><a href="${WHATSAPP}?text=${encodeURIComponent('Hola, necesito ayuda con la descarga de mi ebook.')}" style="color:#0b6b6e;font-weight:700">Escríbenos por WhatsApp</a> · <a href="https://edvanta.co/ebooks" style="color:#0b6b6e">Ver los ebooks</a></p></body></html>`);
}

export function crearRutasDeEbooks({ query, adminToken = process.env.ADMIN_TOKEN, env = process.env, ahora = () => Date.now() } = {}) {
  const router = express.Router();

  const paraSubir = (req, res, next) => {
    const admin = req.headers['x-admin-token'];
    if (adminToken && admin && igual(admin, adminToken)) { req.quienSube = 'admin'; return next(); }
    const subida = req.headers['x-ebooks-token'];
    const t = estadoDelTokenDeSubida(env, ahora());
    if (t.activo && subida && igual(subida, t.token)) { req.quienSube = 'token de subida'; return next(); }
    if (subida && codigoDeSubidaValido(subida, ahora())) { req.quienSube = 'código del panel'; return next(); }
    return res.status(401).json({ error: 'No autorizado' });
  };

  router.get('/ebooks/disponibles', async (_req, res) => {
    const ids = [...(await ebooksConPdf())];
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ ids });
  });

  router.get('/ebooks/descargar', async (req, res) => {
    const datos = leerDescarga(req.query.t);
    if (!datos || !esEbook(datos.id)) {
      return paginaDeAviso(res, 403, 'Este enlace no es válido', 'Revisa que hayas copiado el enlace completo del correo de tu compra. Si el problema sigue, escríbenos con tu número de pago.');
    }
    const conPayPal = datos.proveedor === 'paypal';
    let orden = null;
    try {
      // Mercado Pago: orders por el número del pago. PayPal: su orden (lib/paypal-tienda.js).
      const { rows } = conPayPal
        ? await query('SELECT estado, items FROM paypal_ordenes WHERE id = $1 LIMIT 1', [datos.pago])
        : await query('SELECT status, items FROM orders WHERE payment_id = $1 LIMIT 1', [datos.pago]);
      orden = rows[0] || null;
    } catch (e) {
      console.error('[ebooks] Consulta del pedido:', e.message);
      return paginaDeAviso(res, 503, 'No pudimos revisar tu compra', 'Intenta de nuevo en unos minutos.');
    }
    if (!(conPayPal ? ordenPayPalIncluye(orden, datos.id) : pedidoIncluye(orden, datos.id))) {
      return paginaDeAviso(res, 403, 'No encontramos esta compra', 'El pago de este enlace no aparece aprobado. Si acabas de pagar, espera unos minutos y vuelve a abrir el enlace.');
    }
    if (!(await pdfListo(datos.id))) {
      return paginaDeAviso(res, 404, 'Tu ebook se está preparando', 'Ya registramos tu compra. Escríbenos por WhatsApp con tu número de pago y te lo enviamos de inmediato.');
    }
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${datos.id}.pdf"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    });
    const r = await registroDelPdf(datos.id);
    if (r?.size) res.set('Content-Length', String(r.size));
    const flujo = leerPdf(datos.id);
    flujo.on('error', (e) => {
      console.error('[ebooks] Lectura del PDF:', e.message);
      if (!res.headersSent) paginaDeAviso(res, 500, 'No pudimos abrir el archivo', 'Intenta de nuevo en unos minutos.');
      else res.destroy(e);
    });
    flujo.pipe(res);
    console.log(JSON.stringify({ msg: 'descarga de ebook', ebook: datos.id, pago: conPayPal ? `p${datos.pago}` : datos.pago }));
  });

  router.get('/admin/ebooks', paraSubir, async (_req, res) => {
    const ids = idsDeEbooks();
    const estado = [];
    for (let i = 0; i < ids.length; i += 16) {
      const lote = ids.slice(i, i + 16);
      const regs = await Promise.all(lote.map((id) => registroDelPdf(id)));
      lote.forEach((id, j) => estado.push({ id, subido: Boolean(regs[j]), sha256: regs[j]?.sha256 || null, size: regs[j]?.size || null, subidoEl: regs[j]?.subidoEl || null }));
    }
    res.set('Cache-Control', 'no-store');
    res.json({ total: ids.length, subidos: estado.filter((e) => e.subido).length, ebooks: estado });
  });

  router.put('/admin/ebooks/:id', paraSubir, express.raw({ type: 'application/pdf', limit: MAX_PDF }), async (req, res) => {
    const { id } = req.params;
    if (!ebookALaVenta(id)) return res.status(404).json({ error: `«${id}» no es un ebook a la venta` });
    const buf = req.body;
    if (!Buffer.isBuffer(buf) || buf.length < 1024 || buf.subarray(0, 5).toString('latin1') !== '%PDF-') {
      return res.status(400).json({ error: 'El cuerpo debe ser un PDF (Content-Type: application/pdf)' });
    }
    try {
      const registro = await guardarPdf(id, buf);
      console.log(JSON.stringify({ level: 'info', msg: 'PDF de ebook subido', id, size: registro.size, sha256: registro.sha256, por: req.quienSube }));
      return res.json(registro);
    } catch (e) {
      console.error('[ebooks] Guardar PDF:', e.message);
      return res.status(500).json({ error: 'No se pudo guardar el PDF' });
    }
  });

  return router;
}
