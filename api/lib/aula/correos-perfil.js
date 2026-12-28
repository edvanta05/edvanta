/**
 * ============================================================
 *  correos-perfil.js — «Completa tu perfil»: hasta tres correos para que
 *  quien tiene cuenta en el aula suba su foto, cuente su trayectoria y se
 *  deje ver en Colegas.
 *
 *  APAGADO hasta que administración lo encienda en el panel (Correos ›
 *  Automáticos: «Completar el perfil profesional»), o con
 *  CORREOS_PERFIL=simular|enviar|apagado en el servidor.
 *
 *  A QUIÉN. Participantes y docentes con cuenta activa desde hace 2 días o
 *  más a quienes les falta algo de un perfil listo: foto, titular, ciudad,
 *  una experiencia o un estudio, y tenerlo visible. Nunca a quien se dio de
 *  baja, rebotó o se quejó (correos_bajas), ni al equipo de Edvanta ni a
 *  quien administra una empresa.
 *
 *  QUÉ RECIBE. Cada correo trata lo primero que le falta y no se repite:
 *   1. perfil-foto         foto, titular y ciudad: «ponle cara a tu perfil».
 *   2. perfil-trayectoria  experiencia o estudios; sus certificados de
 *                          Edvanta ya salen solos.
 *   3. perfil-visible      el interruptor «Visible para tus colegas».
 *  Lo que dice de la persona (lo que le falta, sus certificados, quién
 *  visitó su perfil, sus mensajes sin leer) sale de la base al enviar; lo
 *  que no hay, no se menciona.
 *
 *  CUIDADOS
 *   · A lo sumo tres correos, con 5 días o más entre uno y otro, y ninguno
 *     el mismo día que otro correo automático del aula.
 *   · Se detiene en cuanto el perfil está listo.
 *   · De 8:00 a 20:00 en Bogotá, POR_HORA por vuelta y POR_DIA por día.
 *   · Cada envío se reserva en embudo_correos: nunca dos veces el mismo.
 *   · FRENO: con 2 quejas por spam, o si rebota el 5 % de al menos 20
 *     envíos, se detiene solo.
 *   · No vende: ningún precio, ningún curso.
 * ============================================================
 */
import { many, one } from './db.js';
import {
  boton, cartaCorreo, conUtm, destacado, enlace, filas, nota, parrafo, pasos, recuadro, saludo,
} from './correo-diseno.js';
import { enlaceDeBaja } from './bajas.js';
import { HORARIO_DE_ENVIO, horaEnBogota, inicioDelDiaEnBogota, modoDeCampana, primerNombre } from './campana-gestion-calidad.js';
import { ROLES_DE_COLEGA } from './comunidad.js';

const HORA = 60 * 60 * 1000;
const DIA = 24 * HORA;

export const PERFIL = Object.freeze({
  id: 'perfil-completo',
  plantillas: ['perfil-foto', 'perfil-trayectoria', 'perfil-visible'],
  diasDeCuenta: 2,
  diasEntreCorreos: 5,
  porHora: 30,
  porDia: 200,
});
export const FRENO_PERFIL = Object.freeze({ quejas: 2, rebotes: 0.05, minimo: 20 });

/** Lo que le falta a un perfil para estar listo, en el orden de los correos. */
export function loQueFalta(f) {
  return {
    foto: !f.foto_id,
    titular: !String(f.titular || '').trim(),
    ciudad: !String(f.ciudad || '').trim(),
    trayectoria: !(f.con_experiencia || f.con_educacion),
    visible: !f.visible,
  };
}

/** El correo que toca: lo primero que falta y todavía no se le ha escrito. */
export function correoQueToca(f, yaEnviados = []) {
  const falta = loQueFalta(f);
  const ya = new Set(yaEnviados);
  if (ya.size >= PERFIL.plantillas.length) return null;
  if ((falta.foto || falta.titular || falta.ciudad) && !ya.has('perfil-foto')) return 'perfil-foto';
  if (falta.trayectoria && !ya.has('perfil-trayectoria')) return 'perfil-trayectoria';
  if (falta.visible && !ya.has('perfil-visible')) return 'perfil-visible';
  return null;
}

// Quien estudia con su institución entra por /campus; quien estudia por su cuenta, por /aula
// (docs/aula/PROFESIONALES-E-INSTITUCIONES.md).
const baseDelAula = (f) => (f.company_id ? '/campus' : '/aula');

/**
 * El correo. `d`: { plantilla, nombre, base, falta, certificados, visitas,
 * sinLeer, colegas }. `bajaUrl` es el enlace firmado de ese envío.
 */
export function correoDePerfil(d, { siteUrl = 'https://edvanta.co', bajaUrl } = {}) {
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const n = primerNombre(d.nombre);
  const base = d.base || '/aula';
  const u = (ruta, que) => conUtm(`${sitio}${ruta}`, PERFIL.id, `${d.plantilla}-${que}`);
  const perfil = u(`${base}/perfil`, 'boton');
  const falta = d.falta || {};
  const colegas = d.colegas >= 20 ? `${Number(d.colegas).toLocaleString('es-CO')} colegas` : 'tus colegas';
  const visitas = d.visitas > 0
    ? parrafo(`En los últimos 30 días, ${destacado(d.visitas === 1 ? 'una persona visitó' : `${d.visitas} personas visitaron`)} tu perfil.`)
    : '';
  const mensajes = d.sinLeer > 0
    ? recuadro(`${parrafo(`Tienes ${destacado(d.sinLeer === 1 ? 'una conversación' : `${d.sinLeer} conversaciones`)} sin leer en Mensajes.`, 'margin:0 0 8px;')}${enlace('Leer mis mensajes', u(`${base}/mensajes`, 'mensajes'))}`)
    : '';

  let asunto; let pre; let hero; let cuerpo;
  if (d.plantilla === 'perfil-foto') {
    asunto = `${n ? `${n}, tus` : 'Tus'} colegas ya te pueden encontrar en Edvanta`;
    pre = 'Sube tu foto y escribe tu titular: así te reconocen en Colegas, en el muro y en Mensajes.';
    hero = {
      tono: 'lila', titulo: 'Ponle cara a tu perfil',
      texto: 'Todas las personas con cuenta en el aula aparecen en Colegas: ahí te siguen y te escriben. Con tu foto y tu titular te reconocen.',
      accion: { texto: 'Completar mi perfil', url: perfil },
    };
    const lista = [
      falta.foto && { titulo: 'Tu foto', texto: 'Una foto de frente, con buena luz, en la que se vea tu cara.' },
      falta.titular && { titulo: 'Tu titular', texto: 'Lo que haces o hacia dónde vas. Por ejemplo: «Química farmacéutica, aseguramiento de la calidad».' },
      falta.ciudad && { titulo: 'Tu ciudad', texto: 'Para que te encuentren quienes trabajan cerca.' },
    ].filter(Boolean);
    cuerpo = [
      saludo(n),
      parrafo(`Edvanta ya tiene ${destacado('Colegas')}, el directorio de químicos farmacéuticos del aula. Allí apareces con tu nombre y ${colegas} te pueden seguir y enviarte un mensaje.`),
      visitas,
      parrafo('A tu perfil le falta:'),
      filas(lista),
      mensajes,
      boton('Completar mi perfil', perfil),
      nota('Tu foto la ven tus colegas cuando activas «Visible para tus colegas» en tu perfil. Tú decides.'),
    ].join('');
  } else if (d.plantilla === 'perfil-trayectoria') {
    asunto = `${n ? `${n}, cuenta` : 'Cuenta'} tu trayectoria en cinco minutos`;
    pre = 'Dónde trabajas, qué estudiaste y en qué eres buena o bueno: lo que tus colegas buscan.';
    hero = {
      tono: 'menta', titulo: 'Tu trayectoria, en cinco minutos',
      texto: 'En Colegas se busca por área. Con tu perfil visible, tu experiencia hace que aparezcas cuando alguien busca calidad, regulatorio o farmacia clínica.',
      accion: { texto: 'Agregar mi experiencia', url: perfil },
    };
    cuerpo = [
      saludo(n),
      parrafo('Tu perfil profesional se arma en tres pasos:'),
      pasos([
        { titulo: 'Experiencia', texto: 'El cargo y la organización donde trabajas o trabajaste. También cuentan las prácticas.' },
        { titulo: 'Educación', texto: 'Tu universidad y tu programa, aunque estés estudiando.' },
        { titulo: 'Aptitudes', texto: 'Tres cosas que sabes hacer. Con tu perfil visible, tus colegas pueden validarlas.' },
      ]),
      d.certificados > 0
        ? recuadro(parrafo(`Tus ${d.certificados === 1 ? 'certificado' : `${d.certificados} certificados`} de Edvanta ya ${d.certificados === 1 ? 'aparece' : 'aparecen'} en tu perfil, con su código de verificación.`, 'margin:0;'))
        : '',
      visitas,
      mensajes,
      boton('Agregar mi experiencia', perfil),
    ].join('');
  } else {
    asunto = `${n ? `${n}, ¿te` : '¿Te'} dejas ver en la red de Edvanta?`;
    pre = 'Con tu perfil visible, tus colegas ven tu foto, tu portada y tu trayectoria. Lo decides tú.';
    hero = {
      tono: 'marino', titulo: '¿Te dejas ver?',
      texto: `Hoy apareces en Colegas solo con tu nombre, tu titular y tu ciudad. Con tu perfil visible, ${colegas} ven también tu foto y tu trayectoria.`,
      accion: { texto: 'Revisar mi perfil', url: perfil },
    };
    cuerpo = [
      saludo(n),
      parrafo('En tu perfil hay un interruptor: «Visible para tus colegas».'),
      filas([
        { titulo: 'Visible', texto: 'Ven tu nombre completo, tu foto, tu portada, tu experiencia, tus estudios y tus certificados.' },
        { titulo: 'Oculto', texto: 'Apareces con tu nombre, tu titular y tu ciudad, y te pueden seguir y escribir. Lo demás no se muestra.' },
      ]),
      parrafo('Lo cambias cuando quieras. Tu correo y tu teléfono nunca se muestran.'),
      visitas,
      mensajes,
      boton('Revisar mi perfil', perfil),
    ].join('');
  }

  const whatsapp = `https://wa.me/573006332244?text=${encodeURIComponent('Hola, equipo Edvanta. Necesito ayuda con mi perfil en el aula.')}`;
  const html = cartaCorreo({
    siteUrl: sitio,
    asunto,
    pre,
    hero,
    imagen: d.plantilla === 'perfil-foto'
      ? { src: `${sitio}/img/correos/red-colegas.jpg`, alt: 'Tarjetas de colegas en el directorio del aula de Edvanta, con foto, titular, ciudad y botón Seguir' }
      : null,
    cuerpo,
    campana: PERFIL.id,
    contenido: d.plantilla,
    marketing: true,
    firmado: false,
    bajaUrl,
    motivo: 'Recibes este correo porque tienes una cuenta en el aula de Edvanta.',
    opciones: {
      certificado: null,
      whatsapp: { titulo: '¿Te ayudamos con tu perfil?', texto: 'Escríbenos por WhatsApp al 300 633 2244, en horario hábil.', url: whatsapp },
    },
  });
  const headers = bajaUrl ? { 'List-Unsubscribe': `<${bajaUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } : undefined;
  return { subject: asunto, html, headers };
}

/** Un ejemplo para el panel: el primer correo, con lo que le falta a un perfil nuevo. */
export const ejemploDePerfil = (siteUrl, nombre, bajaUrl) => correoDePerfil({
  plantilla: 'perfil-foto', nombre, base: '/aula', colegas: 0, visitas: 0, sinLeer: 0, certificados: 0,
  falta: { foto: true, titular: true, ciudad: true, trayectoria: true, visible: true },
}, { siteUrl, bajaUrl });

/**
 * Quién recibe qué en esta vuelta: filas con su plantilla. Sin tope de
 * horario: el horario y el ritmo los pone correrCorreosPerfil.
 */
export async function audienciaDePerfil(db, { now = new Date(), tope = PERFIL.porHora } = {}) {
  const filasDb = await many(
    db,
    `SELECT u.id, lower(u.email) AS correo, u.first_name, u.company_id,
            p.foto_id, p.titular, p.ciudad, COALESCE(p.visible, FALSE) AS visible,
            EXISTS (SELECT 1 FROM aula_perfil_experiencia x WHERE x.user_id = u.id) AS con_experiencia,
            EXISTS (SELECT 1 FROM aula_perfil_educacion x WHERE x.user_id = u.id) AS con_educacion,
            COALESCE((SELECT array_agg(ec.plantilla) FROM embudo_correos ec
                       WHERE ec.correo = lower(u.email) AND ec.plantilla = ANY($2::text[]) AND ec.clave = $3), '{}') AS ya
       FROM aula_users u LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE u.role = ANY($4::text[]) AND u.deleted_at IS NULL AND u.status = 'active'
        AND u.created_at <= $1
        AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = lower(u.email))
        -- Listo: foto, titular, ciudad, una experiencia o un estudio, y visible.
        AND NOT (p.foto_id IS NOT NULL AND COALESCE(btrim(p.titular), '') <> '' AND COALESCE(btrim(p.ciudad), '') <> '' AND p.visible
                 AND (EXISTS (SELECT 1 FROM aula_perfil_experiencia x WHERE x.user_id = u.id)
                      OR EXISTS (SELECT 1 FROM aula_perfil_educacion x WHERE x.user_id = u.id)))
        -- Cinco días desde el anterior de esta serie, y ningún otro automático del aula en las últimas 20 horas.
        AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email)
                         AND ec.plantilla = ANY($2::text[]) AND ec.created_at > $5)
        AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email) AND ec.created_at > $6)
      ORDER BY u.created_at DESC, u.id DESC
      LIMIT $7`,
    [
      new Date(now.getTime() - PERFIL.diasDeCuenta * DIA), PERFIL.plantillas, PERFIL.id, ROLES_DE_COLEGA,
      new Date(now.getTime() - PERFIL.diasEntreCorreos * DIA), new Date(now.getTime() - 20 * HORA), tope * 3,
    ],
  );
  const elegidos = [];
  for (const f of filasDb) {
    const plantilla = correoQueToca(f, f.ya);
    if (plantilla) elegidos.push({ ...f, plantilla });
    if (elegidos.length >= tope) break;
  }
  return elegidos;
}

/** Lo que el correo cuenta de cada persona, de la base: certificados, visitas y mensajes sin leer. */
async function datosDeLaPersona(db, f, now) {
  const r = await one(
    db,
    `SELECT
       (SELECT count(*)::int FROM aula_certificates ce JOIN aula_enrollments e ON e.id = ce.enrollment_id
         WHERE e.user_id = $1 AND ce.status = 'emitido') AS certificados,
       (SELECT count(DISTINCT v.visitante_id)::int FROM aula_perfil_vistas v
         WHERE v.perfil_id = $1 AND v.dia >= ($2::timestamptz AT TIME ZONE 'America/Bogota')::date) AS visitas,
       (SELECT count(*)::int FROM aula_conversaciones c
         WHERE (c.user_a = $1 OR c.user_b = $1)
           AND NOT EXISTS (SELECT 1 FROM aula_bloqueos k
                            WHERE k.user_id = $1 AND k.bloqueado_id = CASE WHEN c.user_a = $1 THEN c.user_b ELSE c.user_a END)
           AND EXISTS (SELECT 1 FROM aula_mensajes x
                        WHERE x.conversacion_id = c.id AND x.user_id <> $1 AND x.retirado_at IS NULL
                          AND x.id > CASE WHEN c.user_a = $1 THEN c.leido_a_id ELSE c.leido_b_id END)) AS sin_leer`,
    [f.id, new Date(now.getTime() - 30 * DIA)],
  );
  return { certificados: r.certificados, visitas: r.visitas, sinLeer: r.sin_leer };
}

/** Envíos, rebotes y quejas de la serie, y si toca frenar. */
export async function estadoDePerfil(db, { now = new Date() } = {}) {
  const r = await one(
    db,
    `SELECT count(DISTINCT e.id) FILTER (WHERE e.enviado)::int AS enviados,
            count(DISTINCT e.id) FILTER (WHERE e.enviado AND e.created_at >= $3)::int AS hoy,
            count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'rebote')::int AS rebotes,
            count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'queja')::int AS quejas
       FROM embudo_correos e
       LEFT JOIN crm_correo_eventos ev ON e.resend_id IS NOT NULL AND ev.resend_id = e.resend_id AND ev.tipo IN ('rebote', 'queja')
      WHERE e.plantilla = ANY($1::text[]) AND e.clave = $2`,
    [PERFIL.plantillas, PERFIL.id, inicioDelDiaEnBogota(now)],
  );
  let freno = null;
  if (r.quejas >= FRENO_PERFIL.quejas) freno = 'freno-por-quejas';
  else if (r.enviados >= FRENO_PERFIL.minimo && r.rebotes / r.enviados >= FRENO_PERFIL.rebotes) freno = 'freno-por-rebotes';
  return { ...r, freno };
}

const totalDeColegas = async (db) => (await one(
  db,
  `SELECT count(*)::int AS n FROM aula_users u
    WHERE u.role = ANY($1::text[]) AND u.deleted_at IS NULL AND u.status = 'active'`,
  [ROLES_DE_COLEGA],
)).n;

/** Una vuelta. Devuelve solo números. */
export async function correrCorreosPerfil(db, mailer, { modo: valor = null, now = new Date(), siteUrl = 'https://edvanta.co', secreto = null } = {}) {
  const modo = modoDeCampana(valor);
  if (!modo) return { modo: 'apagada', personas: 0, enviados: 0 };
  const estado = await estadoDePerfil(db, { now });
  const cupo = Math.max(0, Math.min(PERFIL.porHora, PERFIL.porDia - estado.hoy));
  const personas = await audienciaDePerfil(db, { now, tope: modo === 'simular' ? 5000 : Math.max(cupo, 1) });
  const resumen = { modo, personas: personas.length, enviados: 0 };
  if (estado.freno) return { ...resumen, detenida: estado.freno };
  const hora = horaEnBogota(now);
  const enHorario = hora >= HORARIO_DE_ENVIO.desde && hora < HORARIO_DE_ENVIO.hasta;
  if (modo === 'simular' || !mailer || !secreto || !enHorario || !cupo) return resumen;

  const colegas = await totalDeColegas(db);
  for (const p of personas.slice(0, cupo)) {
    const { rows } = await db.query(
      // Con la hora de la vuelta: de ella cuentan los cinco días hasta el siguiente.
      `INSERT INTO embudo_correos (correo, plantilla, clave, created_at) VALUES ($1, $2, $3, $4)
       ON CONFLICT (correo, plantilla, clave) DO NOTHING RETURNING id`,
      [p.correo, p.plantilla, PERFIL.id, now],
    );
    if (!rows.length) continue;
    let enviado = null;
    try {
      const datos = await datosDeLaPersona(db, p, now);
      const m = correoDePerfil(
        { plantilla: p.plantilla, nombre: p.first_name, base: baseDelAula(p), falta: loQueFalta(p), colegas, ...datos },
        { siteUrl, bajaUrl: enlaceDeBaja(siteUrl, rows[0].id, secreto) },
      );
      enviado = await mailer.send({ to: p.correo, ...m });
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'Correos de perfil: no salió un correo', error: e.message }));
    }
    if (!enviado) {
      // Se libera la reserva y se detiene: suele ser el límite de envío.
      await db.query('DELETE FROM embudo_correos WHERE id = $1', [rows[0].id]);
      break;
    }
    await db.query('UPDATE embudo_correos SET enviado = TRUE, resend_id = $2 WHERE id = $1', [rows[0].id, typeof enviado === 'string' ? enviado : null]);
    resumen.enviados += 1;
  }
  return resumen;
}

