/**
 * ============================================================
 *  campana-instituciones.js — «¿Tu equipo está preparado para una
 *  auditoría?» (diseño 8 del rediseño de correos, dic-2026)
 *
 *  ESTÁ APAGADA. Es un envío automático nuevo: solo corre con la variable
 *  de entorno CAMPANA_INSTITUCIONES en el servidor:
 *   · simular  cuenta destinatarios. No envía nada.
 *   · enviar   envía hasta 20 por hora, de 8:00 a 20:00 en Bogotá.
 *   · sin valor o cualquier otro: no hace nada (así está hoy).
 *
 *  A QUIÉN. A quien pidió información para su institución y marcó «Quiero
 *  recibir novedades» (solicitudes.acepta_novedades), una semana después.
 *  Nunca a quien se dio de baja ni al equipo de Edvanta.
 *
 *  SE DETIENE SI RESPONDE. La respuesta la registra administración: al
 *  pasar cualquiera de sus solicitudes a «en conversación» o «cerrada»,
 *  la persona sale de la lista. Es un solo correo por persona.
 * ============================================================
 */
import { many } from './db.js';
import { boton, cartaCorreo, conUtm, enlace, esc } from './correo-diseno.js';
import { cuatroFormas } from './correos-embudo.js';
import { enlaceDeBaja } from './bajas.js';
import { HORARIO_DE_ENVIO, horaEnBogota, modoDeCampana, primerNombre } from './campana-gestion-calidad.js';

export const CAMPANA_INSTITUCIONES = Object.freeze({
  id: 'instituciones-auditoria', plantilla: 'campana-instituciones', porHora: 20, diasDeEspera: 7,
});

/** El correo. `bajaUrl` es el enlace firmado de ese envío. */
export function correoDeInstituciones({ nombre, institucion } = {}, { siteUrl = 'https://edvanta.co', bajaUrl } = {}) {
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const n = primerNombre(nombre);
  const u = (url, que) => conUtm(url, CAMPANA_INSTITUCIONES.id, que);
  const propuesta = u(`${sitio}/instituciones#solicitar-propuesta`, 'boton');
  const quien = n ? ` Soy ${n}${institucion ? ` de ${institucion}` : ''}.` : '';
  const whatsapp = `https://wa.me/573006332244?text=${encodeURIComponent(`Hola, equipo Edvanta.${quien} Quiero una propuesta de formación para mi equipo.`)}`;
  const asunto = '¿Tu equipo está preparado para una auditoría?';
  const html = cartaCorreo({
    siteUrl: sitio,
    asunto,
    pre: 'Diseñamos el programa según lo que tu equipo necesita resolver.',
    hero: {
      tono: 'ciruela', titulo: asunto,
      texto: `${n ? `${esc(n)}, capacitar` : 'Capacitar'} no es solo registrar asistencia. Diseñamos el programa según lo que tu equipo necesita resolver.`,
      accion: { texto: 'Solicitar una propuesta', url: propuesta },
    },
    imagen: { src: `${sitio}/img/correos/instituciones-equipo.jpg`, alt: 'Tres profesionales de la salud caminan por un edificio luminoso' },
    cuerpo: [
      cuatroFormas(sitio, CAMPANA_INSTITUCIONES.id, 'forma'),
      boton('Solicitar una propuesta', propuesta),
      enlace('Conocer la oferta para instituciones', u(`${sitio}/instituciones`, 'oferta')),
    ].join(''),
    campana: CAMPANA_INSTITUCIONES.id,
    contenido: 'instituciones',
    marketing: true,
    firmado: false,
    bajaUrl,
    motivo: 'Recibes este correo por tu interés en formación para equipos.',
    opciones: {
      certificado: { titulo: 'Certifica a tu equipo', texto: 'Cada colaborador recibe su certificado de aprobación, verificable con código y QR.', accion: 'Ver la oferta', url: `${sitio}/instituciones` },
      whatsapp: { titulo: '¿Prefieres hablarlo?', texto: 'Escríbenos por WhatsApp al 300 633 2244.', url: whatsapp },
    },
  });
  const headers = bajaUrl ? { 'List-Unsubscribe': `<${bajaUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } : undefined;
  return { subject: asunto, html, headers };
}

/** Quién la recibiría hoy: con permiso, sin baja, sin respuesta y sin envío previo. */
export function audienciaDeInstituciones(db, { now = new Date(), tope = CAMPANA_INSTITUCIONES.porHora } = {}) {
  return many(
    db,
    `SELECT DISTINCT ON (lower(s.correo)) lower(s.correo) AS correo, s.nombre, s.institucion
       FROM solicitudes s
      WHERE s.publico = 'institucion' AND s.acepta_novedades AND s.created_at <= $1
        AND NOT EXISTS (SELECT 1 FROM solicitudes r WHERE lower(r.correo) = lower(s.correo) AND r.estado <> 'nueva')
        AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = lower(s.correo))
        AND NOT EXISTS (SELECT 1 FROM aula_users u WHERE lower(u.email) = lower(s.correo) AND u.role IN ('admin', 'redactor'))
        AND NOT EXISTS (SELECT 1 FROM embudo_correos ec
                         WHERE ec.correo = lower(s.correo) AND ec.plantilla = $2 AND ec.clave = $3)
      ORDER BY lower(s.correo), s.created_at DESC
      LIMIT $4`,
    [new Date(now - CAMPANA_INSTITUCIONES.diasDeEspera * 24 * 60 * 60 * 1000), CAMPANA_INSTITUCIONES.plantilla, CAMPANA_INSTITUCIONES.id, tope],
  );
}

/** Una vuelta. Devuelve solo números. */
export async function correrCampanaInstituciones(db, mailer, { modo: valor = null, now = new Date(), siteUrl = 'https://edvanta.co', secreto = null } = {}) {
  const modo = modoDeCampana(valor);
  if (!modo) return { modo: 'apagada', personas: 0, enviados: 0 };
  const personas = await audienciaDeInstituciones(db, { now });
  const hora = horaEnBogota(now);
  const enHorario = hora >= HORARIO_DE_ENVIO.desde && hora < HORARIO_DE_ENVIO.hasta;
  if (modo === 'simular' || !mailer || !secreto || !enHorario) return { modo, personas: personas.length, enviados: 0 };

  let enviados = 0;
  for (const p of personas) {
    const { rows } = await db.query(
      `INSERT INTO embudo_correos (correo, plantilla, clave) VALUES ($1, $2, $3)
       ON CONFLICT (correo, plantilla, clave) DO NOTHING RETURNING id`,
      [p.correo, CAMPANA_INSTITUCIONES.plantilla, CAMPANA_INSTITUCIONES.id],
    );
    if (!rows.length) continue;
    let enviado = null;
    try {
      const m = correoDeInstituciones(p, { siteUrl, bajaUrl: enlaceDeBaja(siteUrl, rows[0].id, secreto) });
      enviado = await mailer.send({ to: p.correo, ...m });
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'Campaña de instituciones: no salió un correo', error: e.message }));
    }
    if (!enviado) {
      // Se libera la reserva y se detiene: suele ser el límite de envío.
      await db.query('DELETE FROM embudo_correos WHERE id = $1', [rows[0].id]);
      break;
    }
    await db.query('UPDATE embudo_correos SET enviado = TRUE, resend_id = $2 WHERE id = $1', [rows[0].id, typeof enviado === 'string' ? enviado : null]);
    enviados += 1;
  }
  return { modo, personas: personas.length, enviados };
}
