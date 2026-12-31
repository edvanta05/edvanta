/**
 * ============================================================
 *  correos-equipo.js — Acompañamiento al equipo de una institución
 *
 *  La institución paga la capacitación; Edvanta se encarga de que su gente
 *  la termine. APAGADO hasta que administración lo encienda en el panel
 *  (Correos › Automáticos: «Acompañamiento a equipos de instituciones»), o
 *  con CORREOS_EQUIPO=simular|enviar|apagado en el servidor. Cada
 *  institución puede quedar por fuera con aula_companies.correos_equipo.
 *
 *  A QUIÉN (solo matrículas con assignment_id de personas de una empresa
 *  activa; nunca a quien se dio de baja):
 *   1. equipo-bienvenida    asignado en los últimos 14 días.
 *   2. equipo-fecha-limite  vence en 3 días o menos y no ha terminado
 *                           (una vez por fecha: si la cambian, vuelve a avisar).
 *   3. equipo-sin-empezar   asignado hace 4 a 30 días, sin abrir ninguna clase.
 *   4. equipo-retomar       empezó, no ha terminado y lleva 7 a 30 días sin entrar.
 *   5. empresa-resumen      el lunes, a quien administra (rol «empresa») una
 *                           institución con capacitación asignada. Uno por semana.
 *
 *  Cuidados:
 *   · Una asignación marcada sin_correos (340) no cuenta para los cuatro
 *     primeros: la persona ve el curso en su campus y no recibe mensajes.
 *   · Una persona recibe a lo sumo un correo de estos por día, en ese orden
 *     de prioridad.
 *   · Salen de 8:00 a 20:00 en Bogotá. Cada uno se reserva en
 *     embudo_correos antes de salir: nunca dos veces el mismo.
 *   · Son de servicio: ninguno vende (plantillas-equipo.js).
 * ============================================================
 */
import { many } from './db.js';
import { enviarCorreoEmbudo } from './correos-embudo.js';
import { HORARIO_DE_ENVIO, horaEnBogota, modoDeCampana } from './campana-gestion-calidad.js';
import { lunesDe } from './comunidad.js';
import { resumenDeEmpresas } from './empresarial.js';

const HORA = 60 * 60 * 1000;
const DIA = 24 * HORA;
export const EQUIPO = Object.freeze({
  porVuelta: 120,
  plantillas: ['equipo-bienvenida', 'equipo-fecha-limite', 'equipo-sin-empezar', 'equipo-retomar'],
});

const SLUG = `(SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1)`;

/** Matrículas institucionales vivas de personas que pueden recibir estos correos. */
const BASE = `
  FROM aula_enrollments_v e
  JOIN aula_users u ON u.id = e.user_id AND u.deleted_at IS NULL AND u.status = 'active' AND u.role = 'participant'
  JOIN aula_companies co ON co.id = u.company_id AND co.deleted_at IS NULL AND co.status = 'activa' AND co.correos_equipo
  JOIN aula_courses c ON c.id = e.course_id AND c.status = 'publicado' AND c.deleted_at IS NULL AND c.current_version_id IS NOT NULL
 WHERE e.withdrawn_at IS NULL AND e.assignment_id IS NOT NULL
   AND NOT EXISTS (SELECT 1 FROM aula_assignments sc WHERE sc.id = e.assignment_id AND sc.sin_correos)
   AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = lower(u.email))`;

const COLUMNAS = `lower(u.email) AS correo, u.first_name, c.id AS course_id, c.title, c.duration_minutes,
  e.due_at, e.assigned_at, e.progress_pct, e.lessons_done, e.lessons_required, e.last_access_at,
  co.id AS company_id, co.name AS empresa, ${SLUG} AS slug,
  EXISTS (SELECT 1 FROM aula_field_materials m WHERE m.company_id = co.id AND m.status = 'publicado' AND m.deleted_at IS NULL) AS hay_material`;

const noEnviado = (plantilla, clave) => `NOT EXISTS (SELECT 1 FROM embudo_correos ec
  WHERE ec.correo = lower(u.email) AND ec.plantilla = '${plantilla}' AND ec.clave = ${clave})`;

/** Quién recibe qué en esta vuelta. Devuelve filas con su plantilla y clave. */
export async function audienciaDelEquipo(db, { now = new Date(), tope = EQUIPO.porVuelta } = {}) {
  const consultas = [
    ['equipo-bienvenida', 'c.id::text', `e.assigned_at >= $1 AND e.assigned_at <= $2`, [new Date(now - 14 * DIA), now]],
    ['equipo-fecha-limite', `c.id::text || '-' || to_char(e.due_at AT TIME ZONE 'America/Bogota', 'YYYY-MM-DD')`,
      `e.due_at > $1 AND e.due_at <= $2 AND e.completed_at IS NULL`, [now, new Date(now.getTime() + 3 * DIA)]],
    ['equipo-sin-empezar', 'c.id::text', `e.assigned_at >= $1 AND e.assigned_at <= $2 AND COALESCE(e.lessons_done, 0) = 0
      AND COALESCE(e.progress_pct, 0) = 0 AND e.completed_at IS NULL`, [new Date(now - 30 * DIA), new Date(now - 4 * DIA)]],
    ['equipo-retomar', 'c.id::text', `COALESCE(e.progress_pct, 0) > 0 AND e.completed_at IS NULL
      AND e.last_access_at >= $1 AND e.last_access_at <= $2`, [new Date(now - 30 * DIA), new Date(now - 7 * DIA)]],
  ];
  const elegidos = new Map();
  for (const [plantilla, clave, filtro, params] of consultas) {
    const filas = await many(
      db,
      `SELECT ${COLUMNAS}, ${clave} AS clave ${BASE}
         AND ${filtro}
         AND ${noEnviado(plantilla, clave)}
         AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email)
                          AND ec.plantilla = ANY($3::text[]) AND ec.created_at >= $4)
       ORDER BY e.assigned_at LIMIT $5`,
      [...params, EQUIPO.plantillas, new Date(now - 20 * HORA), tope],
    );
    // Uno por persona en esta vuelta: el primero según la prioridad.
    for (const f of filas) if (!elegidos.has(f.correo) && elegidos.size < tope) elegidos.set(f.correo, { ...f, plantilla });
  }
  return [...elegidos.values()];
}

/** Quien administra cada institución con capacitación asignada, y sus cifras. */
export async function audienciaDeResumen(db, { now = new Date() } = {}) {
  const lunes = lunesDe(now);
  const jefes = await many(
    db,
    `SELECT lower(u.email) AS correo, u.first_name, co.id AS company_id, co.name AS empresa
       FROM aula_users u
       JOIN aula_companies co ON co.id = u.company_id AND co.deleted_at IS NULL AND co.status = 'activa' AND co.correos_equipo
      WHERE u.role = 'empresa' AND u.deleted_at IS NULL AND u.status = 'active'
        AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = lower(u.email))
        AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email)
                         AND ec.plantilla = 'empresa-resumen' AND ec.clave = co.id::text || '-' || $1)
        AND EXISTS (SELECT 1 FROM aula_enrollments e JOIN aula_users p ON p.id = e.user_id
                     WHERE p.company_id = co.id AND p.deleted_at IS NULL AND p.role = 'participant'
                       AND e.withdrawn_at IS NULL AND e.assignment_id IS NOT NULL)
      ORDER BY co.id, u.id`,
    [lunes],
  );
  if (!jefes.length) return [];
  // Las mismas cifras de los paneles (empresarial.js), para que coincidan.
  const cifras = new Map();
  for (const id of new Set(jefes.map((j) => j.company_id))) {
    const [r] = await resumenDeEmpresas(db, { companyId: id });
    cifras.set(id, r || {});
  }
  return jefes.map((j) => ({ ...j, clave: `${j.company_id}-${lunes}`, cifras: cifras.get(j.company_id) }));
}

// El equipo estudia en el campus de su institución, así que sus correos
// llevan allá y no al aula del profesional (docs/aula/PROFESIONALES-E-INSTITUCIONES.md).
const CAMPUS = '/campus';
const urlDelCurso = (siteUrl, f) => `${siteUrl}${CAMPUS}/${f.slug || `curso/${f.course_id}`}`;

/** Los datos del correo para una fila de la audiencia del equipo. */
export const datosDelEquipo = (f, siteUrl) => ({
  nombre: f.first_name,
  correo: f.correo,
  curso: f.title,
  cursoUrl: urlDelCurso(siteUrl, f),
  empresa: f.empresa,
  clases: f.lessons_required || 0,
  hechas: f.lessons_done || 0,
  total: f.lessons_required || 0,
  duracionMin: f.duration_minutes || 0,
  venceEl: f.due_at || null,
  materialesUrl: f.hay_material ? `${siteUrl}${CAMPUS}/materiales` : null,
  siteUrl,
});

export const datosDelResumen = (j, siteUrl) => ({
  nombre: j.first_name,
  empresa: j.empresa,
  panelUrl: `${siteUrl}${CAMPUS}/equipo`,
  personas: j.cifras?.personas || 0,
  avance: j.cifras?.avance || 0,
  completados: j.cifras?.completados || 0,
  inscripciones: j.cifras?.inscripciones || 0,
  sinIniciar: j.cifras?.sin_iniciar || 0,
  atrasados: j.cifras?.atrasados || 0,
  certificados: j.cifras?.certificados || 0,
  siteUrl,
});

/** Una vuelta. Devuelve solo números. */
export async function correrCorreosEquipo(db, mailer, { modo: valor = null, now = new Date(), siteUrl = 'https://edvanta.co' } = {}) {
  const modo = modoDeCampana(valor);
  if (!modo) return { modo: 'apagada', personas: 0, enviados: 0 };
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const equipo = await audienciaDelEquipo(db, { now });
  // El resumen sale el lunes (en Bogotá), en la primera vuelta del horario.
  const esLunes = lunesDe(now) === new Date(now.getTime() - 5 * HORA).toISOString().slice(0, 10);
  const resumen = esLunes ? await audienciaDeResumen(db, { now }) : [];
  const personas = equipo.length + resumen.length;
  const hora = horaEnBogota(now);
  const enHorario = hora >= HORARIO_DE_ENVIO.desde && hora < HORARIO_DE_ENVIO.hasta;
  if (modo === 'simular' || !mailer || !enHorario) return { modo, personas, enviados: 0 };
  let enviados = 0;
  for (const f of equipo) {
    if (await enviarCorreoEmbudo(db, mailer, { correo: f.correo, plantilla: f.plantilla, clave: f.clave, now, datos: datosDelEquipo(f, sitio) })) enviados += 1;
  }
  for (const j of resumen) {
    if (await enviarCorreoEmbudo(db, mailer, { correo: j.correo, plantilla: 'empresa-resumen', clave: j.clave, now, datos: datosDelResumen(j, sitio) })) enviados += 1;
  }
  return { modo, personas, enviados };
}
