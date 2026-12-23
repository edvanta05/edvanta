/**
 * ============================================================
 *  correo-opiniones.js — «¿Cómo te fue con el curso?»
 *
 *  Pide la calificación a quien estudió. APAGADO hasta que administración
 *  lo encienda en el panel (Correos › Automáticos).
 *
 *  A QUIÉN: a quien terminó un curso de Edvanta hace un día o más (y menos
 *  de 180 días), o va por la mitad y lleva 7 días sin entrar. Nunca a quien
 *  ya opinó, se dio de baja o es del equipo. Un correo por curso y, por
 *  persona, uno cada 30 días como máximo.
 *
 *  Cada estrella abre la ficha del curso con esa nota ya marcada. La nota
 *  no se guarda hasta que la persona la envía con su cuenta: los filtros
 *  de seguridad del correo abren los enlaces solos.
 * ============================================================
 */
import { many } from './db.js';
import { enviarCorreoEmbudo } from './correos-embudo.js';
import { HORARIO_DE_ENVIO, horaEnBogota, modoDeCampana } from './campana-gestion-calidad.js';

const DIA = 24 * 60 * 60 * 1000;
export const OPINION = Object.freeze({ plantilla: 'opinion-curso', porHora: 25 });

export function audienciaDeOpiniones(db, { now = new Date(), tope = OPINION.porHora } = {}) {
  return many(
    db,
    `SELECT * FROM (
       SELECT DISTINCT ON (u.id) lower(u.email) AS correo, u.first_name, c.id AS course_id, c.title,
              e.completed_at, e.progress_pct,
              (SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) AS slug
         FROM aula_enrollments e
         JOIN aula_users u ON u.id = e.user_id AND u.deleted_at IS NULL AND u.status = 'active' AND u.role <> 'admin'
         JOIN aula_courses c ON c.id = e.course_id AND c.kind = 'edvanta' AND c.status = 'publicado' AND c.deleted_at IS NULL
        WHERE e.withdrawn_at IS NULL
          AND ((e.completed_at >= $1 AND e.completed_at <= $2)
               OR (e.completed_at IS NULL AND e.progress_pct >= 50 AND e.last_access_at >= $1 AND e.last_access_at <= $3))
          AND NOT EXISTS (SELECT 1 FROM opiniones_curso o WHERE o.user_id = u.id AND o.aula_course_id = c.id)
          AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = lower(u.email))
          AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email) AND ec.plantilla = $4
                           AND (ec.clave = c.id::text OR ec.created_at >= $5))
        ORDER BY u.id, e.completed_at DESC NULLS LAST, e.progress_pct DESC
     ) x WHERE slug IS NOT NULL
     ORDER BY completed_at DESC NULLS LAST, correo LIMIT $6`,
    [new Date(now - 180 * DIA), new Date(now - DIA), new Date(now - 7 * DIA), OPINION.plantilla, new Date(now - 30 * DIA), tope],
  );
}

/** Los datos del correo para una fila de la audiencia. */
export const datosDeOpinion = (f, siteUrl) => ({
  nombre: f.first_name, curso: f.title, termino: Boolean(f.completed_at), fichaUrl: `${siteUrl}/${f.slug}`, siteUrl,
});

/** Una vuelta. Devuelve solo números. */
export async function correrOpiniones(db, mailer, { modo: valor = null, now = new Date(), siteUrl = 'https://edvanta.co', secreto = null } = {}) {
  const modo = modoDeCampana(valor);
  if (!modo) return { modo: 'apagada', personas: 0, enviados: 0 };
  const personas = await audienciaDeOpiniones(db, { now });
  const hora = horaEnBogota(now);
  const enHorario = hora >= HORARIO_DE_ENVIO.desde && hora < HORARIO_DE_ENVIO.hasta;
  if (modo === 'simular' || !mailer || !secreto || !enHorario) return { modo, personas: personas.length, enviados: 0 };
  let enviados = 0;
  for (const f of personas) {
    const ok = await enviarCorreoEmbudo(db, mailer, {
      correo: f.correo, plantilla: OPINION.plantilla, clave: String(f.course_id), now, datos: datosDeOpinion(f, siteUrl),
    });
    if (ok) enviados += 1;
  }
  return { modo, personas: personas.length, enviados };
}
