/**
 * ============================================================
 *  POST /api/create-preference
 *
 *  Crea una preferencia de Mercado Pago. SEGURIDAD: los precios
 *  SIEMPRE se leen del catálogo server-side (lib/catalog.js).
 *  El precio que envíe el navegador es IGNORADO. Si un id no
 *  existe en el catálogo, la preferencia se rechaza.
 * ============================================================
 */
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { randomUUID } from 'node:crypto';
import { pool, query } from '../db.js';
import { fromPgPool } from '../lib/aula/db.js';
import { anotarIntento, sinTumbar } from '../lib/afiliados.js';
import { getServerProduct } from '../lib/catalog.js';
import { CATEGORIA_DIGITAL, crearConMedio, DESCRIPTOR, impuestosMP, itemMP, pagadorMP } from '../lib/mp-preferencia.js';
import { SIN_ENTREGA, tieneEntrega } from '../lib/descargas.js';
import { esEbook, pdfListo } from '../lib/ebooks.js';

export async function createPreferenceRoute(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const accessToken = process.env.MP_ACCESS_TOKEN;
  if (!accessToken) {
    return res.status(503).json({
      error: 'Mercado Pago no está configurado. Falta MP_ACCESS_TOKEN.',
    });
  }

  const requested = Array.isArray(req.body?.items) ? req.body.items : [];
  if (requested.length === 0) {
    return res.status(400).json({ error: 'El carrito está vacío' });
  }

  // Resolver cada item contra el catálogo server-side.
  const items = [];
  const productIds = [];
  for (const raw of requested) {
    const id = raw?.id != null ? String(raw.id) : null;
    const serverProduct = getServerProduct(id);
    if (!serverProduct) {
      return res.status(400).json({
        error: `Producto no disponible: ${id || '(sin id)'}`,
      });
    }
    // Sin archivo que entregar no se cobra: lib/descargas.js para los kits;
    // para los ebooks, su PDF en el almacenamiento privado (lib/ebooks.js).
    const listo = esEbook(serverProduct.id) ? await pdfListo(serverProduct.id) : tieneEntrega(serverProduct.id);
    if (!listo) {
      return res.status(409).json({ code: 'sin_entrega', error: SIN_ENTREGA(serverProduct.name) });
    }
    if (productIds.includes(serverProduct.id)) continue; // un archivo se compra una vez
    items.push(itemMP({
      id: serverProduct.id,
      title: serverProduct.name,
      description: serverProduct.description,
      categoria: CATEGORIA_DIGITAL,
      quantity: 1,
      unit_price: serverProduct.price,
      currency_id: serverProduct.currency_id,
    }));
    productIds.push(serverProduct.id);
  }

  // URL del sitio. Coolify la inyecta automáticamente; fallback al dominio.
  const siteUrl = process.env.SITE_URL || 'https://edvanta.co';
  // En la arquitectura actual, nginx publica /api/* en el mismo dominio.
  // Si API_URL no está definido, usamos SITE_URL para que el webhook apunte a:
  // https://api.edvanta.co/api/mp-webhook
  const apiUrl = process.env.API_URL || siteUrl;
  // El correo que la persona escribió en /carrito/pago: ahí llega la descarga.
  const pagador = pagadorMP({ email: req.body?.payer?.email || req.body?.email, nombre: req.body?.payer?.name });

  try {
    const client = new MercadoPagoConfig({ accessToken });
    const preference = new Preference(client);
    const externalReference = randomUUID();
    const total = items.reduce((s, i) => s + i.unit_price * i.quantity, 0);
    const currencyId = items[0]?.currency_id || 'COP';

    const result = await crearConMedio((body) => preference.create({ body }), {
      items,
      back_urls: {
        success: `${siteUrl}/carrito/resultado?pago=exitoso`,
        failure: `${siteUrl}/carrito/resultado?pago=fallido`,
        pending: `${siteUrl}/carrito/resultado?pago=pendiente`,
      },
      auto_return: 'approved',
      external_reference: externalReference,
      statement_descriptor: DESCRIPTOR,
      // Datos del comprador (si el carrito los manda) e IVA (mp-preferencia.js).
      ...(pagador ? { payer: pagador } : {}),
      ...(impuestosMP() ? { taxes: impuestosMP() } : {}),
      metadata: { product_ids: productIds, external_reference: externalReference, ...(pagador ? { correo_de_entrega: pagador.email } : {}) },
      notification_url: `${apiUrl}/api/mp-webhook`,
    }, req.body?.medio);

    try {
      await query(`
        INSERT INTO orders (
          preference_id, external_reference, status, status_detail,
          items, transaction_amount, currency_id, email, date_created, logged_at
        ) VALUES ($1,$2,$3,$4,$5::jsonb,$6,$7,$8,NOW(),NOW())
        ON CONFLICT (external_reference) DO UPDATE SET
          preference_id       = COALESCE(EXCLUDED.preference_id, orders.preference_id),
          status              = EXCLUDED.status,
          status_detail       = EXCLUDED.status_detail,
          items               = EXCLUDED.items,
          transaction_amount  = EXCLUDED.transaction_amount,
          currency_id         = EXCLUDED.currency_id,
          email               = COALESCE(EXCLUDED.email, orders.email),
          updated_at          = NOW()
      `, [
        result.id || null,
        externalReference,
        'pending_checkout',
        'preference_created',
        JSON.stringify(items),
        total,
        currencyId,
        pagador?.email || null,
      ]);
    } catch (e) {
      console.error('[create-preference] Error guardando intento:', e.message);
    }

    // Si llegó por un enlace de afiliado, la comisión espera la confirmación del pago.
    if (req.body?.visitante) {
      await sinTumbar('No se anotó la comisión', () => anotarIntento(fromPgPool(pool), {
        visitante: req.body.visitante, referencia: externalReference, productos: items, total, moneda: currencyId, correo: pagador?.email || null,
      }));
    }

    return res.json({
      init_point: result.init_point,
      id: result.id,
      external_reference: externalReference,
      total,
      items,
    });
  } catch (err) {
    console.error('[create-preference] Error:', err);
    return res.status(502).json({
      error: 'No se pudo crear el pago. Revisa el Access Token de Mercado Pago.',
    });
  }
}
