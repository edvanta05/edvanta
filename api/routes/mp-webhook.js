/**
 * POST /api/mp-webhook
 *
 * Confirma pagos con Mercado Pago. Cuando el pago esta aprobado:
 * 1. Actualiza el intento pending_checkout creado por create-preference.
 * 2. Si no existe intento previo, inserta una orden aprobada.
 * 3. Envia el correo de descarga cuando hay enlaces configurados.
 */
import { pool, query } from '../db.js';
import { fromPgPool } from '../lib/aula/db.js';
import { aprobarPagosDeCertificados } from '../lib/aula/checkout.js';
import { fromWithName, sendEmail } from '../lib/correo.js';
import { avisarCertificadosPagados } from '../lib/aula/aviso-pago.js';
import { cartaCorreo, esc, filas, nota, titular } from '../lib/aula/correo-diseno.js';
import { getDownload } from '../lib/descargas.js';
import { ebookALaVenta, enlaceDeDescarga, esEbook, secretoDeDescargas } from '../lib/ebooks.js';
import { firmaDelAviso } from '../lib/mp-preferencia.js';
import { confirmarComision, revertirComision, sinTumbar } from '../lib/afiliados.js';
import { comisionDeMercadoPago } from '../lib/mp-comision.js';

export async function mpWebhookRoute(req, res) {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    let type = url.searchParams.get('type') || url.searchParams.get('topic');
    let paymentId = url.searchParams.get('data.id') || url.searchParams.get('id');

    if (!paymentId) {
      const body = req.body || {};
      type = body.type || body.topic || type;
      paymentId = body.data?.id || body.resource || paymentId;
    }

    // Solo interesan los avisos de pagos. Los demás (merchant_order, etc.) se
    // contestan 200 antes de revisar la firma: no hacen nada y su firma se
    // arma con otro id, así que antes llenaban el registro de 401.
    if (type && type !== 'payment') return res.status(200).send('ok');

    // Firma de Mercado Pago (x-signature, HMAC-SHA256): con MP_WEBHOOK_SECRET
    // configurada, un aviso firmado que no cuadra se rechaza. Los avisos sin
    // firma (formato IPN) siguen, porque el pago se vuelve a pedir a la API.
    const firma = firmaDelAviso({ headers: req.headers || {}, dataId: url.searchParams.get('data.id') });
    if (firma && !firma.valida) {
      console.warn(JSON.stringify({ level: 'warn', msg: 'Aviso de Mercado Pago con firma inválida', motivo: firma.motivo, requestId: req.headers?.['x-request-id'] || null }));
      return res.status(401).send('firma inválida');
    }

    if (!paymentId) return res.status(200).send('ok');

    const pid = Number(paymentId);
    if (!Number.isFinite(pid)) return res.status(200).send('ok');

    const accessToken = process.env.MP_ACCESS_TOKEN;
    if (!accessToken) return res.status(200).send('ok');

    // Mercado Pago espera la respuesta en 22 s: la consulta no puede colgarse.
    const payRes = await fetch(`https://api.mercadopago.com/v1/payments/${pid}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(10000),
    });
    if (!payRes.ok) {
      console.error('[webhook] MP responded', payRes.status);
      return res.status(200).send('ok');
    }

    const payment = await payRes.json();
    // Devolución o contracargo: la comisión del afiliado se anula o se descuenta.
    if (['refunded', 'charged_back'].includes(payment?.status) && payment.external_reference) {
      await sinTumbar('No se revirtió la comisión', () => revertirComision(fromPgPool(pool), { referencia: payment.external_reference, pagoExterno: pid }));
    }
    if (payment?.status !== 'approved') return res.status(200).send('ok');

    // La entrega va al correo escrito en /carrito/pago; el de la cuenta de
    // Mercado Pago puede ser otro.
    const email = payment?.metadata?.correo_de_entrega || payment?.payer?.email || null;
    const ids = payment?.metadata?.product_ids || [];
    const externalReference =
      payment?.external_reference ||
      payment?.metadata?.external_reference ||
      null;
    const preferenceId =
      payment?.preference_id ||
      payment?.order?.id ||
      null;

    // Ebooks: el enlace se firma por pago; sin clave para firmar no hay entrega.
    const puedeFirmar = Boolean(secretoDeDescargas());
    const items = ids.map((id) => {
      if (esEbook(id)) {
        if (!puedeFirmar) console.error('[webhook] Falta EBOOKS_SECRET o JWT_SECRET: no se puede firmar la descarga del ebook', id);
        return { id: String(id), name: ebookALaVenta(id).name, has_download: puedeFirmar, tipo: 'ebook' };
      }
      const d = getDownload(id);
      return {
        id: String(id),
        name: d?.name || String(id),
        has_download: !!(d?.url && d.url !== 'PEGA_AQUI_EL_LINK'),
      };
    });
    // Certificados del aula: que la orden diga qué se compró (antes quedaba
    // sin productos y no se reconocía en /admin/orders).
    const cursosCert = (Array.isArray(payment?.metadata?.certificados) ? payment.metadata.certificados : [])
      .map(Number).filter((n) => Number.isInteger(n) && n > 0);
    if (cursosCert.length) {
      try {
        const { rows } = await query('SELECT id, title FROM aula_courses WHERE id = ANY($1::bigint[])', [cursosCert]);
        const titulo = new Map(rows.map((r) => [Number(r.id), r.title]));
        for (const c of cursosCert) {
          items.push({ id: `certificado-${c}`, name: `Certificado: ${titulo.get(c) || `curso ${c}`}`, has_download: false });
        }
      } catch (e) {
        console.error('[webhook] Nombres de certificados:', e.message);
      }
    }
    const downloadableIds = items.filter((i) => i.has_download).map((i) => i.id);

    try {
      const paymentValues = [
        pid,
        payment.status,
        payment.status_detail || null,
        email,
        payment?.payer?.id || null,
        JSON.stringify(items),
        payment.transaction_amount || null,
        payment.currency_id || 'COP',
        payment?.payment_method_id || null,
        payment?.payment_type_id || null,
        payment.date_approved || null,
        payment.date_created || null,
        preferenceId,
        externalReference,
      ];

      let updated = null;

      if (externalReference) {
        updated = await query(`
          UPDATE orders SET
            payment_id         = $1,
            status             = $2,
            status_detail      = $3,
            email              = COALESCE($4, email),
            payer_id           = $5,
            items              = $6::jsonb,
            transaction_amount = COALESCE($7, transaction_amount),
            currency_id        = $8,
            payment_method     = $9,
            payment_type       = $10,
            date_approved      = COALESCE($11, date_approved),
            date_created       = COALESCE($12, date_created),
            preference_id      = COALESCE($13, preference_id),
            external_reference = COALESCE($14, external_reference),
            updated_at         = NOW()
          WHERE external_reference = $14
        `, paymentValues);
      }

      if (!updated?.rowCount && preferenceId) {
        updated = await query(`
          UPDATE orders SET
            payment_id         = $1,
            status             = $2,
            status_detail      = $3,
            email              = COALESCE($4, email),
            payer_id           = $5,
            items              = $6::jsonb,
            transaction_amount = COALESCE($7, transaction_amount),
            currency_id        = $8,
            payment_method     = $9,
            payment_type       = $10,
            date_approved      = COALESCE($11, date_approved),
            date_created       = COALESCE($12, date_created),
            preference_id      = COALESCE($13, preference_id),
            external_reference = COALESCE($14, external_reference),
            updated_at         = NOW()
          WHERE preference_id = $13
        `, paymentValues);
      }

      if (!updated?.rowCount) {
        await query(`
          INSERT INTO orders (
            payment_id, status, status_detail, email, payer_id,
            items, transaction_amount, currency_id,
            payment_method, payment_type,
            date_approved, date_created,
            preference_id, external_reference, logged_at
          ) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12,$13,$14,NOW())
          ON CONFLICT (payment_id) DO UPDATE SET
            status             = EXCLUDED.status,
            status_detail      = EXCLUDED.status_detail,
            email              = COALESCE(EXCLUDED.email, orders.email),
            items              = EXCLUDED.items,
            transaction_amount = COALESCE(EXCLUDED.transaction_amount, orders.transaction_amount),
            date_approved      = COALESCE(EXCLUDED.date_approved, orders.date_approved),
            preference_id      = COALESCE(EXCLUDED.preference_id, orders.preference_id),
            external_reference = COALESCE(EXCLUDED.external_reference, orders.external_reference),
            updated_at         = NOW()
        `, paymentValues);
      }
    } catch (e) {
      console.error('[webhook] Error guardando orden:', e.message);
    }

    // Contabilidad: lo que Mercado Pago se quedó y lo que llegó neto
    // (lib/mp-comision.js). Aparte, para que una base sin la migración 294
    // no impida guardar la orden.
    try {
      const { comision, neto } = comisionDeMercadoPago(payment);
      if (comision != null || neto != null) {
        await query(
          'UPDATE orders SET comision_medio = COALESCE($2, comision_medio), neto_recibido = COALESCE($3, neto_recibido) WHERE payment_id = $1',
          [pid, comision, neto],
        );
      }
    } catch (e) {
      console.error('[webhook] No se guardó la comisión de Mercado Pago:', e.message);
    }

    // Certificados del aula pagados en esta compra.
    try {
      const aprobados = await aprobarPagosDeCertificados(fromPgPool(pool), {
        externalReference, paymentId: pid, metadata: payment?.metadata || null,
        monto: payment.transaction_amount || null,
      });
      if (aprobados.length) console.log(`[webhook] ${aprobados.length} certificado(s) pagado(s) con el pago ${pid}`);
      // Emite el certificado si el curso ya está completo; si no, avisa que
      // quedó pagado (lib/aula/aviso-pago.js, compartido con PayPal).
      await avisarCertificadosPagados(fromPgPool(pool), aprobados);
    } catch (e) {
      console.error('[webhook] Error aprobando certificados:', e.message);
    }

    // Comisión del afiliado, sobre lo que de verdad se cobró (lib/afiliados.js).
    if (externalReference) {
      await sinTumbar('No se confirmó la comisión', () => confirmarComision(fromPgPool(pool), {
        referencia: externalReference, pagoExterno: pid, cobrado: payment.transaction_amount || null,
        devuelto: payment.transaction_amount_refunded || 0, moneda: payment.currency_id || null, correo: email,
      }));
    }

    // Mercado Pago avisa varias veces el mismo pago: el correo sale una vez.
    let yaEnviado = false;
    if (email && downloadableIds.length > 0) {
      try {
        const { rows } = await query('SELECT email_sent_at FROM orders WHERE payment_id = $1 LIMIT 1', [pid]);
        yaEnviado = Boolean(rows?.[0]?.email_sent_at);
      } catch (e) {
        console.error('[webhook] Revisión del correo ya enviado:', e.message);
      }
    }

    if (email && downloadableIds.length > 0 && !yaEnviado) {
      try {
        // Diseño común de los correos (lib/aula/correo-diseno.js).
        const sitio = String(process.env.SITE_URL || 'https://edvanta.co').replace(/\/+$/, '');
        // El PDF lo entrega la API. En producción el sitio es estático
        // (Amplify) y no atiende /api/*: el enlace va a API_URL, la misma
        // dirección a la que Mercado Pago manda este aviso.
        const api = String(process.env.API_URL || sitio).replace(/\/+$/, '');
        const descargas = downloadableIds
          .map((id) => (esEbook(id)
            ? { name: ebookALaVenta(id).name.replace(/^Ebook: /, ''), url: enlaceDeDescarga({ sitio: api, pago: pid, id }) }
            : getDownload(id)))
          .filter((d) => d?.url);
        const html = cartaCorreo({
          siteUrl: sitio,
          asunto: 'Tus descargas están listas',
          pre: 'Tu pago fue confirmado. Aquí tienes el acceso a tus recursos.',
          hero: {
            tono: 'menta', antes: 'Pago confirmado', titulo: 'Gracias por tu compra',
            texto: 'Aquí tienes el acceso a tus recursos. Guarda este correo para volver a ellos.',
          },
          cuerpo: [
            titular('Tus descargas'),
            filas(descargas.map((d) => ({ titulo: esc(d.name), enlace: { texto: 'Descargar', para: `Descargar ${d.name}`, url: d.url } }))),
            nota(`Pago n.º ${esc(pid)}. Si algún enlace no abre, responde este correo o escríbenos por WhatsApp.`),
          ].join(''),
          campana: 'compra',
          contenido: 'descargas',
          firmado: false,
          motivo: 'Recibes este correo porque compraste en edvanta.co.',
          opciones: {
            whatsapp: { titulo: '¿Algún enlace no abre?', texto: 'Escríbenos por WhatsApp con tu número de pago y te ayudamos.', url: `https://wa.me/573006332244?text=${encodeURIComponent(`Hola, pagué el pedido ${pid} y necesito ayuda con mis descargas.`)}` },
          },
        });

        const sent = await sendEmail({
          to: email,
          subject: 'Tus descargas están listas',
          html,
        });

        if (sent) {
          await query('UPDATE orders SET email_sent_at = NOW() WHERE payment_id = $1', [pid]);
        }
      } catch (e) {
        console.error('[webhook] Error enviando correo:', e.message);
      }
    }

    return res.status(200).send('ok');
  } catch (err) {
    console.error('[webhook] Error inesperado:', err);
    return res.status(200).send('ok');
  }
}
