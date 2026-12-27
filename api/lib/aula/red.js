/**
 * La red: seguir a colegas, a quién seguir, el tablero de quien publica
 * (sus estadísticas) y la retención de la comunidad para administración.
 *
 * Todas las cifras salen de lo que pasó de verdad. Un consejo solo
 * aparece si hay datos suficientes para sostenerlo, y lo que se dice de
 * la audiencia se agrupa: ningún grupo de menos de tres personas.
 */
import { many, one } from './db.js';
import { badRequest, bogotaDayStart, bogotaYmd, forbidden, int, notFound } from './http.js';
import { AREAS, esColegaSql, lunesDe, nombrePublico, sumarDias } from './comunidad.js';
import { NOMBRE_AREA, REACCIONES } from './muro.js';
import { notify } from './notify.js';
import { PORTADAS_LISTAS } from './portadas.js';

const DIA = 86_400_000;
export const MINIMO_GRUPO = 3;
const CARRERAS = {
  'farmacia-clinica': 'Farmacia clínica',
  calidad: 'Calidad',
  'asuntos-regulatorios': 'Asuntos regulatorios',
  farmacovigilancia: 'Farmacovigilancia',
};
const AREA_DE_CARRERA = { 'farmacia-clinica': 'farmacia-clinica', calidad: 'calidad', 'asuntos-regulatorios': 'regulatorio', farmacovigilancia: 'farmacia-clinica' };

const pct = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : null);
const iniciales = (n, a) => `${n?.[0] || ''}${a?.[0] || ''}`.toUpperCase() || 'E';

// ─── Actividad (para medir retención) ───────────────────────

/** Anota que la persona vino hoy (hora de Colombia). Nunca rompe la petición. */
export async function anotarActividad(db, userId, now = new Date()) {
  try {
    await db.query('INSERT INTO aula_comunidad_actividad (user_id, dia) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, bogotaYmd(now)]);
  } catch { /* una métrica no puede tumbar el muro */ }
}

// ─── Seguir ─────────────────────────────────────────────────

export async function seguir(db, user, otroId, activo, now = new Date()) {
  if (otroId === user.id) throw badRequest('No puedes seguirte a ti.');
  const otro = await one(
    db,
    `SELECT u.id, COALESCE(p.visible, FALSE) AS visible FROM aula_users u LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE u.id = $1 AND u.deleted_at IS NULL AND u.status = 'active'`,
    [otroId],
  );
  if (!otro) throw notFound('Esta persona ya no está en la comunidad.');
  if (!activo) {
    await db.query('DELETE FROM aula_seguimientos WHERE seguidor_id = $1 AND seguido_id = $2', [user.id, otroId]);
    return relacion(db, user, otroId);
  }
  // RETURNING en vez de rowCount: así se comporta igual con pg y con PGlite.
  const nuevo = await one(
    db,
    'INSERT INTO aula_seguimientos (seguidor_id, seguido_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING seguido_id',
    [user.id, otroId, now],
  );
  if (nuevo) {
    const yo = await one(
      db,
      `SELECT u.first_name, u.last_name, COALESCE(p.visible, FALSE) AS visible FROM aula_users u
         LEFT JOIN aula_perfiles p ON p.user_id = u.id WHERE u.id = $1`,
      [user.id],
    );
    await notify(db, {
      userId: otroId,
      type: 'red_seguidor',
      title: `${nombrePublico({ nombre: yo.first_name, apellido: yo.last_name, visible: yo.visible })} empezó a seguirte`,
      body: 'Verá tus publicaciones primero en su muro.',
      // El perfil se abre siempre: completo si es visible, básico si no.
      link: `/aula/perfil/${user.id}`,
      // Dejar de seguir y volver a seguir no repite el aviso.
      dedupeKey: `red-seguidor-${user.id}`,
      now,
    });
  }
  return relacion(db, user, otroId);
}

/** Seguidores, seguidos y si quien mira sigue a la persona. */
export async function relacion(db, user, otroId) {
  const r = await one(
    db,
    `SELECT (SELECT count(*)::int FROM aula_seguimientos WHERE seguido_id = $2) AS seguidores,
            (SELECT count(*)::int FROM aula_seguimientos WHERE seguidor_id = $2) AS siguiendo,
            EXISTS (SELECT 1 FROM aula_seguimientos WHERE seguidor_id = $1 AND seguido_id = $2) AS lo_sigo,
            EXISTS (SELECT 1 FROM aula_seguimientos WHERE seguidor_id = $2 AND seguido_id = $1) AS me_sigue,
            (SELECT count(*)::int FROM aula_muro WHERE user_id = $2 AND retirada_at IS NULL) AS publicaciones`,
    [user.id, otroId],
  );
  return { seguidores: r.seguidores, siguiendo: r.siguiendo, loSigo: r.lo_sigo, meSigue: r.me_sigue, publicaciones: r.publicaciones };
}

// ─── A quién seguir ─────────────────────────────────────────

/**
 * Personas a quienes todavía no sigues, por lo que tienen en común
 * contigo. Entran todas las cuentas activas; la foto, solo de quien hizo
 * visible su perfil.
 */
export async function sugerencias(db, user, now = new Date(), { limite = 5 } = {}) {
  const filas = await many(
    db,
    `WITH yo AS (SELECT carrera_objetivo FROM aula_perfiles WHERE user_id = $1),
     cand AS (
       SELECT u.id, u.first_name, u.last_name, u.role, p.titular, p.carrera_objetivo, p.foto_id, COALESCE(p.visible, FALSE) AS visible,
         (SELECT count(*)::int FROM aula_sala_miembros a JOIN aula_sala_miembros b ON b.sala_id = a.sala_id
            JOIN aula_salas s ON s.id = a.sala_id AND s.archivada_at IS NULL
           WHERE a.user_id = $1 AND b.user_id = u.id) AS salas,
         (p.carrera_objetivo IS NOT NULL AND p.carrera_objetivo = (SELECT carrera_objetivo FROM yo)) AS misma_carrera,
         (SELECT count(*)::int FROM aula_seguimientos a JOIN aula_seguimientos b ON b.seguidor_id = a.seguido_id
           WHERE a.seguidor_id = $1 AND b.seguido_id = u.id) AS en_comun,
         ((SELECT count(*) FROM aula_muro_reacciones r JOIN aula_muro m ON m.id = r.muro_id
            WHERE m.user_id = $1 AND r.user_id = u.id AND r.created_at >= $2)
          + (SELECT count(*) FROM aula_muro_respuestas r JOIN aula_muro m ON m.id = r.muro_id
            WHERE m.user_id = $1 AND r.user_id = u.id AND r.created_at >= $2))::int AS conmigo,
         EXISTS (SELECT 1 FROM aula_muro m WHERE m.user_id = u.id AND m.retirada_at IS NULL AND m.created_at >= $3) AS activa
       FROM aula_users u LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE u.id <> $1 AND u.deleted_at IS NULL AND u.status = 'active' AND ${esColegaSql()}
        AND NOT EXISTS (SELECT 1 FROM aula_seguimientos s WHERE s.seguidor_id = $1 AND s.seguido_id = u.id)
      -- Con muchas cuentas, se puntúan primero los perfiles más completos y las cuentas recientes.
      ORDER BY COALESCE(p.visible, FALSE) DESC, (p.titular IS NOT NULL AND p.titular <> '') DESC, u.id DESC
      LIMIT 500
     )
     SELECT * FROM cand`,
    [user.id, new Date(now.getTime() - 60 * DIA), new Date(now.getTime() - 30 * DIA)],
  );
  const puntuadas = filas.map((f) => {
    const partes = [
      ['conmigo', 2 * Math.min(3, f.conmigo)],
      ['salas', 3 * Math.min(3, f.salas)],
      ['en_comun', 1.5 * Math.min(3, f.en_comun)],
      ['carrera', f.misma_carrera ? 2 : 0],
      ['activa', f.activa ? 1 : 0],
      ['docente', f.role === 'docente' ? 0.5 : 0],
    ];
    const puntos = partes.reduce((s, [, v]) => s + v, 0);
    const [clave] = [...partes].sort((a, b) => b[1] - a[1])[0];
    const motivo = puntos === 0 ? 'Activo en la comunidad'
      : clave === 'conmigo' ? 'Interactuó con tus publicaciones'
        : clave === 'salas' ? (f.salas === 1 ? 'Está en una de tus salas' : `${f.salas} salas en común`)
          : clave === 'en_comun' ? (f.en_comun === 1 ? 'Lo sigue alguien que sigues' : `Lo siguen ${f.en_comun} personas que sigues`)
            : clave === 'carrera' ? `También va hacia ${CARRERAS[f.carrera_objetivo]}`
              : clave === 'docente' ? 'Docente de Edvanta' : 'Publicó este mes';
    return { f, puntos, motivo };
  });
  return puntuadas
    .sort((a, b) => b.puntos - a.puntos || Number(b.f.visible) - Number(a.f.visible) || b.f.id - a.f.id)
    .slice(0, limite)
    .map(({ f, motivo }) => ({
      id: f.id,
      nombre: nombrePublico({ nombre: f.first_name, apellido: f.last_name, visible: true }),
      iniciales: iniciales(f.first_name, f.last_name),
      foto: f.visible ? (f.foto_id ?? null) : null,
      titular: f.role === 'docente' ? (f.titular || 'Docente de Edvanta') : (f.titular || ''),
      motivo,
    }));
}

// ─── Colegas: el directorio ─────────────────────────────────

/**
 * Las áreas del directorio (diseño «Red de Químicos Farmacéuticos»). Una
 * persona entra en un área por su carrera objetivo o porque su titular o
 * su experiencia la nombran. Las palabras van sin tildes: se comparan con
 * el texto ya sin tildes.
 */
export const AREAS_COLEGAS = [
  { clave: 'farmacia-clinica', nombre: 'Farmacia clínica', carrera: 'farmacia-clinica', palabras: ['farmacia clinica', 'clinic', 'hospital', 'atencion farmaceutica', 'servicio farmaceutico', 'drogueria', 'farmacia'] },
  { clave: 'calidad', nombre: 'Calidad', carrera: 'calidad', palabras: ['calidad', 'bpm', 'auditor', 'validacion'] },
  { clave: 'asuntos-regulatorios', nombre: 'Asuntos regulatorios', carrera: 'asuntos-regulatorios', palabras: ['regulator', 'registro sanitario', 'invima', 'dossier'] },
  { clave: 'farmacovigilancia', nombre: 'Farmacovigilancia', carrera: 'farmacovigilancia', palabras: ['farmacovigilancia', 'tecnovigilancia', 'seguridad del paciente'] },
  { clave: 'produccion', nombre: 'Producción', palabras: ['produccion', 'manufactura', 'planta', 'esteril', 'envasado'] },
  { clave: 'investigacion', nombre: 'Investigación', palabras: ['investigacion', 'investigador', 'formulacion', 'desarrollo de producto', 'i+d', 'laboratorio'] },
  { clave: 'docencia', nombre: 'Docencia', docente: true, palabras: ['docente', 'docencia', 'profesor', 'catedra'] },
  { clave: 'carrera-y-empleo', nombre: 'Carrera y empleo', palabras: ['estudiante', 'egresad', 'practicas', 'practicante', 'recien graduad', 'busco empleo'] },
];
const POR_PAGINA_COLEGAS = 24;

// Sin tildes y en minúscula dentro de la base (no tiene unaccent): primero
// se cambian las letras con tilde, mayúsculas incluidas, y luego lower().
const CON_TILDE = 'ÁÀÄÂÉÈËÊÍÌÏÎÓÒÖÔÚÙÜÛÑÇáàäâéèëêíìïîóòöôúùüûñç';
const SIN_TILDE = 'AAAAEEEEIIIIOOOOUUUUNCaaaaeeeeiiiioooouuuunc';
const plano = (expr) => `lower(translate(${expr}, '${CON_TILDE}', '${SIN_TILDE}'))`;
const comoPatron = (t) => `%${t.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

/** La condición SQL de un área sobre la tabla «b» de colegas(). */
function condicionDeArea(area, params) {
  const partes = [];
  if (area.carrera) { params.push(area.carrera); partes.push(`b.carrera_objetivo = $${params.length}`); }
  if (area.docente) partes.push(`b.role = 'docente'`);
  params.push(area.palabras.map(comoPatron));
  partes.push(`b.texto LIKE ANY($${params.length}::text[])`);
  return `(${partes.join(' OR ')})`;
}

/**
 * Colegas: todas las personas con cuenta activa en el aula, en
 * «Descubrir» (todas) o «Siguiendo» (a quienes sigues), por área y por
 * nombre, área o ciudad. Nunca la persona que mira.
 *   consulta: { ver: 'descubrir'|'siguiendo', area, q, pagina }
 *
 * Nombre, titular y ciudad salen para todas. La foto, la portada subida y
 * la trayectoria (que también sirve para encontrar a alguien por área)
 * solo de quien hizo visible su perfil: eso lo decide cada persona.
 * Se filtra, cuenta y pagina en la base, sin tildes.
 */
export async function colegas(db, user, consulta = {}) {
  const ver = consulta.ver === 'siguiendo' ? 'siguiendo' : 'descubrir';
  const area = AREAS_COLEGAS.find((a) => a.clave === consulta.area) || null;
  if (consulta.area && !area) throw badRequest('Esa área no existe.', { field: 'area' });
  const q = sinTildes(String(consulta.q || '')).slice(0, 80);
  const pagina = Math.max(1, Math.min(500, Number.parseInt(consulta.pagina, 10) || 1));

  const base = `WITH b AS (
       SELECT u.id, u.first_name, u.last_name, u.role, p.titular, p.ciudad, p.carrera_objetivo,
              COALESCE(p.visible, FALSE) AS visible, p.foto_id, p.portada_id, p.portada_lista, p.disponible,
              ${plano(`concat_ws(' ', u.first_name, u.last_name, p.ciudad)`)} AS quien,
              ${plano(`concat_ws(' ',
                CASE WHEN u.role = 'docente' AND COALESCE(p.titular, '') = '' THEN 'Docente de Edvanta' ELSE p.titular END,
                CASE WHEN p.visible THEN (SELECT string_agg(e.cargo || ' ' || e.organizacion, ' ') FROM aula_perfil_experiencia e WHERE e.user_id = u.id) END,
                (SELECT c.n FROM unnest($2::text[], $3::text[]) AS c(k, n) WHERE c.k = p.carrera_objetivo))`)} AS texto,
              EXISTS (SELECT 1 FROM aula_seguimientos s WHERE s.seguidor_id = $1 AND s.seguido_id = u.id) AS lo_sigo
         FROM aula_users u LEFT JOIN aula_perfiles p ON p.user_id = u.id
        WHERE u.id <> $1 AND u.deleted_at IS NULL AND u.status = 'active' AND ${esColegaSql()}
     )`;

  // Lo que filtran la pestaña y la búsqueda; el área va aparte, para contar cada una.
  // Cada consulta lleva solo los parámetros que usa.
  const palabras = q.split(/\s+/).filter(Boolean).slice(0, 8);
  const armar = () => {
    const params = [user.id, Object.keys(CARRERAS), Object.values(CARRERAS)];
    const filtros = [];
    if (ver === 'siguiendo') filtros.push('b.lo_sigo');
    if (palabras.length) {
      params.push(palabras.map(comoPatron));
      filtros.push(`(b.quien || ' ' || b.texto) LIKE ALL($${params.length}::text[])`);
    }
    const deArea = area ? condicionDeArea(area, params) : 'TRUE';
    return { params, filtros, deArea };
  };

  const r = armar();
  const conteosSql = AREAS_COLEGAS.map((a) => `count(*) FILTER (WHERE ${condicionDeArea(a, r.params)})::int AS "${a.clave}"`);
  const resumen = await one(
    db,
    `${base}
     SELECT count(*) FILTER (WHERE ${r.deArea})::int AS total, ${conteosSql.join(', ')},
            (SELECT count(*)::int FROM b WHERE b.lo_sigo) AS siguiendo
       FROM b ${r.filtros.length ? `WHERE ${r.filtros.join(' AND ')}` : ''}`,
    r.params,
  );
  const paginas = Math.max(1, Math.ceil(resumen.total / POR_PAGINA_COLEGAS));

  // Primero lo que tienes en común y los perfiles completos; luego los más seguidos.
  const f = armar();
  const filas = await many(
    db,
    `${base}
     SELECT b.*,
            (CASE WHEN b.carrera_objetivo IS NOT NULL AND b.carrera_objetivo = (SELECT carrera_objetivo FROM aula_perfiles WHERE user_id = $1) THEN 2 ELSE 0 END
             + CASE WHEN b.visible AND b.foto_id IS NOT NULL THEN 1 ELSE 0 END
             + CASE WHEN b.visible THEN 0.5 ELSE 0 END
             + CASE WHEN COALESCE(b.titular, '') <> '' THEN 0.5 ELSE 0 END
             + log(1 + COALESCE(s.n, 0))) AS puntos
       FROM b
       LEFT JOIN (SELECT seguido_id, count(*) AS n FROM aula_seguimientos GROUP BY seguido_id) s ON s.seguido_id = b.id
      WHERE ${[...f.filtros, f.deArea].join(' AND ')}
      ORDER BY puntos DESC, b.id DESC
      LIMIT ${POR_PAGINA_COLEGAS} OFFSET ${(pagina - 1) * POR_PAGINA_COLEGAS}`,
    f.params,
  );

  return {
    ver,
    area: area?.clave || null,
    q: consulta.q ? String(consulta.q).slice(0, 80) : '',
    total: resumen.total,
    pagina,
    paginas,
    siguiendo: resumen.siguiendo,
    areas: AREAS_COLEGAS.map((a) => ({ clave: a.clave, nombre: a.nombre, total: resumen[a.clave] })),
    items: filas.map((f) => ({
      id: Number(f.id),
      nombre: nombrePublico({ nombre: f.first_name, apellido: f.last_name, visible: true }),
      iniciales: iniciales(f.first_name, f.last_name),
      foto: f.visible ? (f.foto_id ?? null) : null,
      portadaId: f.visible ? (f.portada_id ?? null) : null,
      portadaLista: (!f.visible || !f.portada_id) && PORTADAS_LISTAS.includes(f.portada_lista) ? f.portada_lista : null,
      titular: f.role === 'docente' ? (f.titular || 'Docente de Edvanta') : (f.titular || ''),
      ciudad: f.ciudad || '',
      disponible: Boolean(f.visible && f.disponible),
      perfilCompleto: f.visible,
      loSigo: f.lo_sigo,
    })),
  };
}

// ─── Lo que impulsa a publicar ──────────────────────────────

/** Una idea por área y semana: se repite cada ocho semanas. */
export const TEMAS = {
  general: [
    '¿Qué aprendiste esta semana que te gustaría haber sabido antes?',
    'Comparte una foto de tu lugar de estudio o de trabajo y cuéntanos qué te funciona.',
    '¿Qué consejo le darías a quien empieza la carrera?',
    'Cuenta un logro reciente, por pequeño que sea.',
    '¿Qué libro, guía o curso le recomiendas a un colega y por qué?',
    '¿Qué error te enseñó más este año?',
    'Comparte el PDF de un resumen que hiciste y que le puede servir a otro.',
    '¿Qué habilidad estás practicando este mes?',
  ],
  'farmacia-clinica': [
    '¿Cuál es la interacción que más ves en la práctica y cómo la manejas?',
    'Comparte un caso sin datos del paciente: ¿qué hubieras hecho distinto?',
    '¿Cómo explicas la adherencia a un paciente que no ve la mejoría?',
    '¿Qué herramienta usas para la conciliación de medicamentos?',
    'Un ajuste por función renal que te costó entender: explícalo en tres líneas.',
    '¿Qué pregunta te hacen más los pacientes en el mostrador?',
    'Comparte una tabla o esquema (PDF o foto) que uses para estudiar.',
    '¿Qué signo de alarma le enseñas siempre a reconocer a un paciente?',
  ],
  calidad: [
    '¿Cuál fue la no conformidad más común en tu última auditoría?',
    'Explica en una foto o un diagrama cómo organizas tus registros.',
    '¿Cómo haces el análisis de causa raíz en tu equipo?',
    '¿Qué indicador de calidad te parece más útil y por qué?',
    'Comparte una plantilla en PDF que te ahorre tiempo.',
    '¿Qué cambió en tu proceso con la última actualización de la norma?',
    '¿Cómo preparas al equipo para una visita de inspección?',
    'Un CAPA que funcionó: ¿qué lo hizo diferente?',
  ],
  regulatorio: [
    '¿Qué requerimiento del INVIMA te costó más responder?',
    'Comparte una lista de chequeo para armar un dossier.',
    '¿Qué cambio normativo reciente afecta tu trabajo?',
    '¿Cómo organizas los tiempos de un trámite de registro?',
    'Explica en tres líneas la diferencia entre dos trámites que se confunden.',
    '¿Qué fuente oficial consultas primero y por qué?',
    'Comparte el esquema (PDF o foto) de un expediente bien armado.',
    '¿Qué error se repite en las solicitudes que revisas?',
  ],
  empleabilidad: [
    '¿Qué te preguntaron en tu última entrevista?',
    'Comparte un consejo para la hoja de vida de un químico farmacéutico.',
    '¿Qué competencia te pidieron que no esperabas?',
    '¿Cómo te preparaste para cambiar de área?',
    'Una vacante que viste esta semana: ¿qué te llamó la atención?',
    '¿Qué certificación te abrió puertas?',
    '¿Cómo cuentas tu experiencia en prácticas en una entrevista?',
    '¿Qué le dirías a quien busca su primer empleo?',
  ],
  'habilidades-blandas': [
    '¿Cómo das una mala noticia a tu equipo?',
    'Cuenta una conversación difícil con un paciente o un cliente y qué aprendiste.',
    '¿Qué haces para organizar tu semana?',
    '¿Cómo te preparas para presentar frente a un grupo?',
    '¿Qué retroalimentación te cambió la forma de trabajar?',
    '¿Cómo manejas un desacuerdo con alguien de otra área?',
    '¿Qué hábito te ayuda a no saturarte?',
    '¿Qué le enseñarías a un practicante el primer día?',
  ],
};

export function temaDeLaSemana(area, now = new Date()) {
  const lista = TEMAS[area] || TEMAS.general;
  const semana = Math.floor(new Date(`${lunesDe(now)}T12:00:00Z`).getTime() / (7 * DIA));
  return { area, areaNombre: NOMBRE_AREA[area] || 'General', texto: lista[semana % lista.length] };
}

/** Semanas seguidas (lunes a domingo, Colombia) con al menos una publicación. */
export async function rachaDe(db, userId, now = new Date()) {
  const filas = await many(
    db,
    `SELECT DISTINCT (date_trunc('week', (created_at AT TIME ZONE 'America/Bogota')))::date AS semana
       FROM aula_muro WHERE user_id = $1 AND retirada_at IS NULL AND created_at >= $2`,
    [userId, new Date(now.getTime() - 400 * DIA)],
  );
  const semanas = new Set(filas.map((f) => String(f.semana).slice(0, 10)));
  const esta = lunesDe(now);
  let cursor = semanas.has(esta) ? esta : sumarDias(esta, -7);
  let n = 0;
  while (semanas.has(cursor)) { n += 1; cursor = sumarDias(cursor, -7); }
  return { semanas: n, estaSemana: semanas.has(esta) };
}

/** Preguntas abiertas que un colega espera, primero las de tus áreas y las que nadie ha respondido. */
export async function preguntasAbiertas(db, user, now = new Date(), { areas = [], limite = 3 } = {}) {
  const filas = await many(
    db,
    `SELECT m.id, m.area, m.cuerpo, m.created_at,
            (SELECT count(*)::int FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.retirada_at IS NULL) AS respuestas
       FROM aula_muro m JOIN aula_users u ON u.id = m.user_id AND u.deleted_at IS NULL
      WHERE m.tipo = 'pregunta' AND m.resuelta_por IS NULL AND m.retirada_at IS NULL
        AND m.user_id <> $1 AND m.created_at >= $2
        AND NOT EXISTS (SELECT 1 FROM aula_muro_ocultas o WHERE o.user_id = $1 AND o.muro_id = m.id)
        AND NOT EXISTS (SELECT 1 FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.user_id = $1)
      ORDER BY m.id DESC LIMIT 60`,
    [user.id, new Date(now.getTime() - 14 * DIA)],
  );
  return filas
    .map((f) => ({ f, puntos: (f.respuestas === 0 ? 2 : 1 / (1 + f.respuestas)) + (areas.includes(f.area) ? 1.5 : 0) }))
    .sort((a, b) => b.puntos - a.puntos || b.f.id - a.f.id)
    .slice(0, limite)
    .map(({ f }) => ({
      id: f.id, area: f.area, areaNombre: NOMBRE_AREA[f.area], cuerpo: f.cuerpo.slice(0, 160), respuestas: f.respuestas, creadaEl: f.created_at,
    }));
}

/** Salas para ti: las tuyas con movimiento y las de tus áreas a las que aún no entras. */
export async function salasParaTi(db, user, now = new Date(), { areas = [], limite = 3 } = {}) {
  const filas = await many(
    db,
    `SELECT s.id, s.nombre, s.area, s.imagen,
            EXISTS (SELECT 1 FROM aula_sala_miembros mi WHERE mi.sala_id = s.id AND mi.user_id = $1) AS soy,
            (SELECT count(*)::int FROM aula_sala_miembros mi WHERE mi.sala_id = s.id) AS integrantes,
            (SELECT count(*)::int FROM aula_sala_mensajes x WHERE x.sala_id = s.id AND x.retirado_at IS NULL AND x.created_at >= $2) AS mensajes7
       FROM aula_salas s WHERE s.archivada_at IS NULL LIMIT 200`,
    [user.id, new Date(now.getTime() - 7 * DIA)],
  );
  return filas
    .map((s) => ({ s, puntos: (s.soy ? 2 : 0) + (areas.includes(s.area) ? 2 : 0) + Math.min(2, s.mensajes7 / 10) + Math.min(1, s.integrantes / 10) }))
    .sort((a, b) => b.puntos - a.puntos || a.s.id - b.s.id)
    .slice(0, limite)
    .map(({ s }) => ({
      id: s.id, nombre: s.nombre, area: s.area, areaNombre: AREAS[s.area], imagen: s.imagen, soyMiembro: s.soy, integrantes: s.integrantes, mensajes7: s.mensajes7,
    }));
}

/** Áreas de interés de una persona: su carrera objetivo y sus salas. */
async function areasDe(db, userId) {
  const filas = await many(
    db,
    `SELECT DISTINCT s.area FROM aula_sala_miembros mi JOIN aula_salas s ON s.id = mi.sala_id WHERE mi.user_id = $1
     UNION SELECT m.area FROM aula_muro m WHERE m.user_id = $1 AND m.area <> 'general'
     UNION SELECT (CASE carrera_objetivo WHEN 'calidad' THEN 'calidad' WHEN 'asuntos-regulatorios' THEN 'regulatorio'
                    WHEN 'farmacia-clinica' THEN 'farmacia-clinica' WHEN 'farmacovigilancia' THEN 'farmacia-clinica' END)
             FROM aula_perfiles WHERE user_id = $1 AND carrera_objetivo IS NOT NULL`,
    [userId],
  );
  return filas.map((f) => f.area).filter(Boolean);
}

/** Todo lo que acompaña al muro, en una sola consulta desde la pantalla. */
export async function inicio(db, user, now = new Date()) {
  const desde7 = new Date(now.getTime() - 7 * DIA);
  const [yo, areas, racha] = await Promise.all([
    one(
      db,
      `SELECT u.first_name, u.last_name, p.titular, p.carrera_objetivo, COALESCE(p.visible, FALSE) AS visible, p.foto_id, p.portada_id, p.portada_lista,
              (SELECT count(*)::int FROM aula_seguimientos WHERE seguido_id = u.id) AS seguidores,
              (SELECT count(*)::int FROM aula_seguimientos WHERE seguidor_id = u.id) AS siguiendo,
              (SELECT count(*)::int FROM aula_muro WHERE user_id = u.id AND retirada_at IS NULL) AS publicaciones,
              (SELECT count(DISTINCT v.user_id)::int FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
                WHERE m.user_id = u.id AND v.ultima_at >= $2) AS alcance7,
              ((SELECT count(*) FROM aula_muro_reacciones r JOIN aula_muro m ON m.id = r.muro_id
                 WHERE m.user_id = u.id AND r.user_id <> u.id AND r.created_at >= $2)
               + (SELECT count(*) FROM aula_muro_respuestas r JOIN aula_muro m ON m.id = r.muro_id
                 WHERE m.user_id = u.id AND r.user_id <> u.id AND r.retirada_at IS NULL AND r.created_at >= $2))::int AS interacciones7,
              (SELECT max(created_at) FROM aula_muro WHERE user_id = u.id AND retirada_at IS NULL) AS ultima,
              (SELECT count(*)::int FROM aula_perfil_vistas WHERE perfil_id = u.id AND dia >= $3::date) AS visitas7,
              (SELECT COALESCE(sum(d.n), 0)::int FROM aula_muro_impresiones_dia d JOIN aula_muro m ON m.id = d.muro_id
                WHERE m.user_id = u.id AND d.dia >= $3::date) AS impresiones7
         FROM aula_users u LEFT JOIN aula_perfiles p ON p.user_id = u.id WHERE u.id = $1`,
      [user.id, desde7, sumarDias(bogotaYmd(now), -6)],
    ),
    areasDe(db, user.id),
    rachaDe(db, user.id, now),
  ]);
  const [sugeridas, preguntas, salas] = await Promise.all([
    sugerencias(db, user, now, { limite: 4 }),
    preguntasAbiertas(db, user, now, { areas }),
    salasParaTi(db, user, now, { areas }),
  ]);
  const areaTema = AREA_DE_CARRERA[yo.carrera_objetivo] || areas[0] || 'general';
  return {
    yo: {
      id: user.id,
      nombre: nombrePublico({ nombre: yo.first_name, apellido: yo.last_name, visible: true }),
      iniciales: iniciales(yo.first_name, yo.last_name),
      foto: yo.foto_id ?? null,
      portada: yo.portada_id ?? null,
      portadaLista: !yo.portada_id && PORTADAS_LISTAS.includes(yo.portada_lista) ? yo.portada_lista : null,
      titular: yo.titular || '',
      perfilVisible: yo.visible,
      seguidores: yo.seguidores,
      siguiendo: yo.siguiendo,
      publicaciones: yo.publicaciones,
      alcance7: yo.alcance7,
      interacciones7: yo.interacciones7,
      impresiones7: yo.impresiones7,
      visitas7: yo.visitas7,
      diasSinPublicar: yo.ultima ? Math.floor((now.getTime() - new Date(yo.ultima).getTime()) / DIA) : null,
    },
    racha,
    tema: temaDeLaSemana(areaTema, now),
    sugerencias: sugeridas,
    preguntas,
    salas,
  };
}

// ─── Periodos y audiencia ───────────────────────────────────

/** Los periodos que se pueden elegir, como en cualquier tablero de una red profesional. */
export const PERIODOS = [7, 14, 28, 90, 365];

/** Un periodo que termina hoy (hora de Colombia) y el mismo tramo justo antes. */
export function periodoDe(consulta = {}, now = new Date()) {
  const dias = consulta.dias === undefined || consulta.dias === '' ? 28 : int(consulta.dias, 'dias', 'El periodo', { min: 1, max: 365 });
  if (!PERIODOS.includes(dias)) throw badRequest('El periodo debe ser de 7, 14, 28, 90 o 365 días.');
  const hoy = bogotaYmd(now);
  const primerDia = sumarDias(hoy, -(dias - 1));
  const antesPrimerDia = sumarDias(primerDia, -dias);
  return {
    dias,
    hoy,
    primerDia,
    antesPrimerDia,
    antesUltimoDia: sumarDias(primerDia, -1),
    desde: bogotaDayStart(primerDia),
    antes: bogotaDayStart(antesPrimerDia),
    hasta: new Date(now.getTime() + 1),
  };
}

const MINIMO_AUDIENCIA = MINIMO_GRUPO * 2;
const sinTildes = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

/** Grupos de al menos tres personas; el resto va junto en «otras». */
function agrupar(valores, total, otras) {
  const cuenta = new Map();
  for (const v of valores) {
    if (!v) continue;
    const g = cuenta.get(v.clave) || { clave: v.clave, nombre: v.nombre, n: 0 };
    g.n += 1;
    cuenta.set(v.clave, g);
  }
  const grupos = [...cuenta.values()].filter((g) => g.n >= MINIMO_GRUPO)
    .sort((a, b) => b.n - a.n || a.nombre.localeCompare(b.nombre, 'es')).slice(0, 6);
  const resto = total - grupos.reduce((t, g) => t + g.n, 0);
  if (resto > 0) grupos.push({ clave: 'otras', nombre: otras, n: resto });
  return grupos.map((g) => ({ ...g, pct: pct(g.n, total) }));
}

/**
 * Quiénes son, sin decir quién es nadie: carrera de todas las personas y
 * ciudad solo de quien tiene el perfil visible. Nada con menos de seis
 * personas y ningún grupo con menos de tres.
 * `sqlPersonas` devuelve una columna `user_id`, sin repetidos.
 */
export async function demografia(db, sqlPersonas, params) {
  const filas = await many(
    db,
    `SELECT p.carrera_objetivo AS carrera, CASE WHEN p.visible THEN NULLIF(trim(p.ciudad), '') END AS ciudad
       FROM (${sqlPersonas}) x LEFT JOIN aula_perfiles p ON p.user_id = x.user_id`,
    params,
  );
  const total = filas.length;
  if (total < MINIMO_AUDIENCIA) return { total, minimo: MINIMO_AUDIENCIA, carreras: null, ciudades: null };
  return {
    total,
    minimo: MINIMO_AUDIENCIA,
    carreras: agrupar(filas.map((f) => (CARRERAS[f.carrera] ? { clave: f.carrera, nombre: CARRERAS[f.carrera] } : null)), total, 'Otras o sin definir'),
    ciudades: agrupar(filas.map((f) => (f.ciudad ? { clave: sinTildes(f.ciudad), nombre: f.ciudad } : null)), total, 'Otras o sin ciudad'),
  };
}

// ─── Estadísticas de quien publica ──────────────────────────

const FORMATOS = {
  foto: 'Con fotos', pdf: 'Con PDF', fondo: 'Texto con fondo', texto: 'Solo texto', pregunta: 'Preguntas',
  caso: 'Casos', recurso: 'Recursos', encuesta: 'Encuestas', compartida: 'Compartidas',
};

const FORMATO_SQL = `CASE
  WHEN m.compartida_de IS NOT NULL THEN 'compartida'
  WHEN EXISTS (SELECT 1 FROM aula_muro_adjuntos a WHERE a.muro_id = m.id AND a.clase = 'pdf') THEN 'pdf'
  WHEN EXISTS (SELECT 1 FROM aula_muro_adjuntos a WHERE a.muro_id = m.id AND a.clase = 'imagen') THEN 'foto'
  WHEN m.tipo = 'publicacion' AND m.fondo IS NOT NULL THEN 'fondo'
  WHEN m.tipo = 'publicacion' THEN 'texto'
  ELSE m.tipo END`;

/** Interacciones de otras personas con las publicaciones de `$1` entre `$2` y `$3`. */
const INTERACCIONES = `
  SELECT m.id AS muro_id, r.created_at AS en, 'reaccion' AS que, r.tipo
    FROM aula_muro_reacciones r JOIN aula_muro m ON m.id = r.muro_id
   WHERE m.user_id = $1 AND r.user_id <> $1 AND r.created_at >= $2 AND r.created_at < $3
  UNION ALL
  SELECT m.id, r.created_at, 'respuesta', NULL FROM aula_muro_respuestas r JOIN aula_muro m ON m.id = r.muro_id
   WHERE m.user_id = $1 AND r.user_id <> $1 AND r.retirada_at IS NULL AND r.created_at >= $2 AND r.created_at < $3
  UNION ALL
  SELECT m.id, x.created_at, 'compartida', NULL FROM aula_muro x JOIN aula_muro m ON m.id = x.compartida_de
   WHERE m.user_id = $1 AND x.user_id <> $1 AND x.retirada_at IS NULL AND x.created_at >= $2 AND x.created_at < $3`;

async function resumenEntre(db, userId, desde, hasta) {
  const primerDia = bogotaYmd(desde);
  const ultimoDia = bogotaYmd(new Date(hasta.getTime() - 1));
  const r = await one(
    db,
    `SELECT
       (SELECT count(*)::int FROM aula_muro WHERE user_id = $1 AND retirada_at IS NULL AND created_at >= $2 AND created_at < $3) AS publicaciones,
       (SELECT count(DISTINCT v.user_id)::int FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
         WHERE m.user_id = $1 AND ((v.primera_at >= $2 AND v.primera_at < $3) OR (v.ultima_at >= $2 AND v.ultima_at < $3))) AS alcance,
       (SELECT COALESCE(sum(d.n), 0)::int FROM aula_muro_impresiones_dia d JOIN aula_muro m ON m.id = d.muro_id
         WHERE m.user_id = $1 AND d.dia BETWEEN $4::date AND $5::date) AS impresiones,
       (SELECT COALESCE(sum(v.aperturas), 0)::int FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
         WHERE m.user_id = $1 AND v.primera_at >= $2 AND v.primera_at < $3) AS aperturas,
       i.reacciones, i.comentarios, i.compartidos, i.guardados,
       (SELECT count(*)::int FROM aula_seguimientos WHERE seguido_id = $1 AND created_at >= $2 AND created_at < $3) AS seguidores_nuevos,
       (SELECT count(*)::int FROM aula_perfil_vistas WHERE perfil_id = $1 AND dia BETWEEN $4::date AND $5::date) AS visitas_perfil
     FROM (SELECT count(*) FILTER (WHERE que = 'reaccion' AND tipo <> 'guardado')::int AS reacciones,
                  count(*) FILTER (WHERE que = 'respuesta')::int AS comentarios,
                  count(*) FILTER (WHERE que = 'compartida')::int AS compartidos,
                  count(*) FILTER (WHERE que = 'reaccion' AND tipo = 'guardado')::int AS guardados
             FROM (${INTERACCIONES}) x) i`,
    [userId, desde, hasta, primerDia, ultimoDia],
  );
  const interacciones = r.reacciones + r.comentarios + r.compartidos;
  return {
    publicaciones: r.publicaciones,
    alcance: r.alcance,
    impresiones: r.impresiones,
    aperturas: r.aperturas,
    interacciones,
    reacciones: r.reacciones,
    comentarios: r.comentarios,
    compartidos: r.compartidos,
    guardados: r.guardados,
    tasa: pct(interacciones, r.alcance),
    seguidoresNuevos: r.seguidores_nuevos,
    visitasPerfil: r.visitas_perfil,
  };
}

const HORA = (h) => {
  const t = h % 12 || 12;
  return `${t} ${h < 12 ? 'a. m.' : 'p. m.'}`;
};
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

/**
 * Consejos que salen de los datos de la persona. Cada uno exige un
 * mínimo de publicaciones o de vistas: con menos, se calla.
 */
export function consejosDe({ formatos, horas, dias, racha, diasSinPublicar, resueltas, totalPublicaciones }) {
  const c = [];
  if (!totalPublicaciones) {
    c.push({ clave: 'primera', texto: 'Todavía no has publicado. Empieza con una pregunta corta: es lo que más respuestas recibe.' });
    return c;
  }
  const f = Object.fromEntries(formatos.map((x) => [x.formato, x]));
  const base = f.texto && f.texto.publicaciones >= 2 ? f.texto : null;
  for (const clave of ['foto', 'pdf', 'fondo']) {
    const x = f[clave];
    if (base && x && x.publicaciones >= 2 && base.interaccionesMedia > 0 && x.interaccionesMedia >= base.interaccionesMedia * 1.2) {
      const mas = Math.round((x.interaccionesMedia / base.interaccionesMedia - 1) * 100);
      const que = { foto: 'con fotos', pdf: 'con un PDF', fondo: 'con fondo de color' }[clave];
      c.push({ clave: `formato-${clave}`, texto: `Tus publicaciones ${que} reciben ${mas} % más interacciones que las de solo texto.` });
    }
  }
  if (f.pregunta && f.pregunta.publicaciones >= 2 && f.pregunta.respuestasMedia >= 2) {
    c.push({ clave: 'preguntas', texto: `Tus preguntas abren conversación: reciben ${String(f.pregunta.respuestasMedia).replace('.', ',')} respuestas en promedio.` });
  }
  const totalHoras = horas.reduce((s, h) => s + h.vistas, 0);
  if (totalHoras >= 20) {
    let mejor = 0; let valor = -1;
    for (let h = 0; h < 24; h += 1) {
      const v = horas[h].vistas + horas[(h + 1) % 24].vistas;
      if (v > valor) { valor = v; mejor = h; }
    }
    c.push({ clave: 'hora', texto: `Tus colegas ven más tus publicaciones entre las ${HORA(mejor)} y las ${HORA((mejor + 2) % 24)} (hora de Colombia).` });
    const dia = [...dias].sort((a, b) => b.vistas - a.vistas)[0];
    if (dia.vistas >= 8) c.push({ clave: 'dia', texto: `El ${DIAS[dia.dia]} es el día en que más te leen.` });
  }
  if (racha.semanas >= 2 && !racha.estaSemana) {
    c.push({ clave: 'racha', texto: `Llevas ${racha.semanas} semanas seguidas publicando. Publica esta semana para no perder la racha.` });
  } else if (diasSinPublicar !== null && diasSinPublicar >= 7) {
    c.push({ clave: 'volver', texto: `Llevas ${diasSinPublicar} días sin publicar. Comparte lo que estás estudiando: una foto de tus apuntes también cuenta.` });
  }
  if (resueltas > 0) {
    c.push({ clave: 'resueltas', texto: resueltas === 1 ? 'Una de tus respuestas resolvió la pregunta de un colega.' : `${resueltas} de tus respuestas resolvieron preguntas de colegas.` });
  }
  return c;
}

export async function estadisticasDeCreador(db, user, consulta = {}, now = new Date()) {
  const p = periodoDe(consulta, now);
  const { dias, hoy, primerDia, desde, antes, hasta } = p;
  const hace90 = new Date(now.getTime() - 90 * DIA);
  const hace180 = new Date(now.getTime() - 180 * DIA);

  const [actual, anterior, total, serieVistas, serieImpresiones, serieInter, tipos, mejores, horas, dias7, formatos, racha, ultima, resueltas, audiencia] = await Promise.all([
    resumenEntre(db, user.id, desde, hasta),
    resumenEntre(db, user.id, antes, desde),
    one(
      db,
      `SELECT (SELECT count(*)::int FROM aula_seguimientos WHERE seguido_id = $1) AS seguidores,
              (SELECT count(*)::int FROM aula_muro WHERE user_id = $1 AND retirada_at IS NULL) AS publicaciones`,
      [user.id],
    ),
    many(
      db,
      `SELECT (v.primera_at AT TIME ZONE 'America/Bogota')::date AS dia, count(DISTINCT v.user_id)::int AS n
         FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
        WHERE m.user_id = $1 AND v.primera_at >= $2 AND v.primera_at < $3 GROUP BY 1`,
      [user.id, desde, hasta],
    ),
    many(
      db,
      `SELECT d.dia, sum(d.n)::int AS n FROM aula_muro_impresiones_dia d JOIN aula_muro m ON m.id = d.muro_id
        WHERE m.user_id = $1 AND d.dia BETWEEN $2::date AND $3::date GROUP BY 1`,
      [user.id, primerDia, hoy],
    ),
    many(
      db,
      `SELECT (i.en AT TIME ZONE 'America/Bogota')::date AS dia, count(*)::int AS n
         FROM (${INTERACCIONES}) i WHERE i.que <> 'reaccion' OR i.tipo <> 'guardado' GROUP BY 1`,
      [user.id, desde, hasta],
    ),
    many(db, `SELECT i.tipo, count(*)::int AS n FROM (${INTERACCIONES}) i WHERE i.que = 'reaccion' GROUP BY 1`, [user.id, desde, hasta]),
    many(
      db,
      `SELECT m.id, m.tipo, m.area, m.cuerpo, m.created_at, ${FORMATO_SQL} AS formato,
              (SELECT COALESCE(sum(d.n), 0)::int FROM aula_muro_impresiones_dia d WHERE d.muro_id = m.id AND d.dia BETWEEN $4::date AND $5::date) AS impresiones,
              (SELECT count(*)::int FROM aula_muro_vistas v WHERE v.muro_id = m.id AND ((v.primera_at >= $2 AND v.primera_at < $3) OR (v.ultima_at >= $2 AND v.ultima_at < $3))) AS alcance,
              (SELECT count(*)::int FROM (${INTERACCIONES}) i WHERE i.muro_id = m.id AND (i.que <> 'reaccion' OR i.tipo <> 'guardado')) AS interacciones,
              (SELECT count(*)::int FROM (${INTERACCIONES}) i WHERE i.muro_id = m.id AND i.que = 'reaccion' AND i.tipo <> 'guardado') AS reacciones,
              (SELECT count(*)::int FROM (${INTERACCIONES}) i WHERE i.muro_id = m.id AND i.que = 'respuesta') AS comentarios,
              (SELECT a.file_id FROM aula_muro_adjuntos a WHERE a.muro_id = m.id AND a.clase = 'imagen' ORDER BY a.orden LIMIT 1) AS miniatura
         FROM aula_muro m WHERE m.user_id = $1 AND m.retirada_at IS NULL
        ORDER BY impresiones DESC, interacciones DESC, m.id DESC LIMIT 5`,
      [user.id, desde, hasta, primerDia, hoy],
    ),
    many(
      db,
      `SELECT extract(hour FROM (v.ultima_at AT TIME ZONE 'America/Bogota'))::int AS h, count(*)::int AS n
         FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
        WHERE m.user_id = $1 AND v.ultima_at >= $2 GROUP BY 1`,
      [user.id, hace90],
    ),
    many(
      db,
      `SELECT extract(dow FROM (v.ultima_at AT TIME ZONE 'America/Bogota'))::int AS d, count(*)::int AS n
         FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
        WHERE m.user_id = $1 AND v.ultima_at >= $2 GROUP BY 1`,
      [user.id, hace90],
    ),
    many(
      db,
      `SELECT formato, count(*)::int AS publicaciones,
              round(avg(inter), 1)::float8 AS inter_media, round(avg(resp), 1)::float8 AS resp_media, round(avg(alc), 1)::float8 AS alc_media
         FROM (
           SELECT ${FORMATO_SQL} AS formato,
                  (SELECT count(*) FROM aula_muro_reacciones r WHERE r.muro_id = m.id AND r.tipo <> 'guardado' AND r.user_id <> $1)
                  + (SELECT count(*) FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.retirada_at IS NULL AND r.user_id <> $1)
                  + (SELECT count(*) FROM aula_muro x WHERE x.compartida_de = m.id AND x.retirada_at IS NULL AND x.user_id <> $1) AS inter,
                  (SELECT count(*) FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.retirada_at IS NULL AND r.user_id <> $1) AS resp,
                  (SELECT count(*) FROM aula_muro_vistas v WHERE v.muro_id = m.id) AS alc
             FROM aula_muro m WHERE m.user_id = $1 AND m.retirada_at IS NULL AND m.created_at >= $2
         ) t GROUP BY formato ORDER BY publicaciones DESC`,
      [user.id, hace180],
    ),
    rachaDe(db, user.id, now),
    one(db, 'SELECT max(created_at) AS en FROM aula_muro WHERE user_id = $1 AND retirada_at IS NULL', [user.id]),
    one(
      db,
      `SELECT count(*)::int AS n FROM aula_muro m JOIN aula_muro_respuestas r ON r.id = m.resuelta_por
        WHERE r.user_id = $1 AND m.retirada_at IS NULL`,
      [user.id],
    ),
    demografia(
      db,
      `SELECT DISTINCT v.user_id FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
        WHERE m.user_id = $1 AND ((v.primera_at >= $2 AND v.primera_at < $3) OR (v.ultima_at >= $2 AND v.ultima_at < $3))`,
      [user.id, desde, hasta],
    ),
  ]);

  const porDia = (filas) => new Map(filas.map((f) => [String(f.dia).slice(0, 10), f.n]));
  const vistasDia = porDia(serieVistas);
  const impresionesDia = porDia(serieImpresiones);
  const interDia = porDia(serieInter);
  const serie = Array.from({ length: dias }, (_, i) => {
    const dia = sumarDias(primerDia, i);
    return { dia, impresiones: impresionesDia.get(dia) || 0, alcance: vistasDia.get(dia) || 0, interacciones: interDia.get(dia) || 0 };
  });
  const horas24 = Array.from({ length: 24 }, (_, h) => ({ hora: h, vistas: horas.find((x) => x.h === h)?.n || 0 }));
  const dias7v = Array.from({ length: 7 }, (_, d) => ({ dia: d, vistas: dias7.find((x) => x.d === d)?.n || 0 }));
  const listaFormatos = formatos.map((f) => ({
    formato: f.formato, nombre: FORMATOS[f.formato] || f.formato, publicaciones: f.publicaciones,
    interaccionesMedia: f.inter_media, respuestasMedia: f.resp_media, alcanceMedio: f.alc_media,
  }));
  const diasSinPublicar = ultima?.en ? Math.floor((now.getTime() - new Date(ultima.en).getTime()) / DIA) : null;
  const reacciones = Object.fromEntries(REACCIONES.map((t) => [t, tipos.find((x) => x.tipo === t)?.n || 0]));

  return {
    periodo: { dias, desde: primerDia, hasta: hoy },
    resumen: { ...actual, seguidores: total.seguidores },
    anterior,
    serie,
    reacciones,
    guardados: actual.guardados,
    mejores: mejores.filter((m) => m.impresiones || m.interacciones).map((m) => ({
      id: m.id, tipo: m.tipo, area: m.area, areaNombre: NOMBRE_AREA[m.area], formato: FORMATOS[m.formato] || m.formato,
      cuerpo: (m.cuerpo || '').slice(0, 160), creadaEl: m.created_at, miniatura: m.miniatura,
      impresiones: m.impresiones, alcance: m.alcance, interacciones: m.interacciones, reacciones: m.reacciones, comentarios: m.comentarios,
    })),
    audiencia,
    horas: horas24,
    dias: dias7v,
    formatos: listaFormatos,
    racha,
    resueltas: resueltas.n,
    consejos: consejosDe({
      formatos: listaFormatos, horas: horas24, dias: dias7v, racha, diasSinPublicar, resueltas: resueltas.n, totalPublicaciones: total.publicaciones,
    }),
  };
}

/** Las tres cifras de la semana que se ven en el perfil propio y en el muro. */
export async function resumenDeEstadisticas(db, user, now = new Date()) {
  const desde = sumarDias(bogotaYmd(now), -6);
  const r = await one(
    db,
    `SELECT (SELECT count(*)::int FROM aula_perfil_vistas WHERE perfil_id = $1 AND dia >= $2::date) AS visitas,
            (SELECT COALESCE(sum(d.n), 0)::int FROM aula_muro_impresiones_dia d JOIN aula_muro m ON m.id = d.muro_id
              WHERE m.user_id = $1 AND d.dia >= $2::date) AS impresiones,
            (SELECT count(*)::int FROM aula_seguimientos WHERE seguido_id = $1) AS seguidores,
            (SELECT count(*)::int FROM aula_seguimientos WHERE seguido_id = $1 AND created_at >= $3) AS seguidores_nuevos,
            (SELECT COALESCE(visible, FALSE) FROM aula_perfiles WHERE user_id = $1) AS visible`,
    [user.id, desde, bogotaDayStart(desde)],
  );
  return {
    dias: 7,
    visitasPerfil: r.visitas,
    impresiones: r.impresiones,
    seguidores: r.seguidores,
    seguidoresNuevos: r.seguidores_nuevos,
    perfilVisible: Boolean(r.visible),
  };
}

/** Seguidores: cuántos, cuántos nuevos, quiénes llegaron hace poco y de qué carreras son. */
export async function estadisticasDeSeguidores(db, user, consulta = {}, now = new Date()) {
  const p = periodoDe(consulta, now);
  const [total, nuevos, anteriores, porDia, recientes, audiencia] = await Promise.all([
    one(db, 'SELECT count(*)::int AS n FROM aula_seguimientos WHERE seguido_id = $1', [user.id]),
    one(db, 'SELECT count(*)::int AS n FROM aula_seguimientos WHERE seguido_id = $1 AND created_at >= $2 AND created_at < $3', [user.id, p.desde, p.hasta]),
    one(db, 'SELECT count(*)::int AS n FROM aula_seguimientos WHERE seguido_id = $1 AND created_at >= $2 AND created_at < $3', [user.id, p.antes, p.desde]),
    many(
      db,
      `SELECT (created_at AT TIME ZONE 'America/Bogota')::date AS dia, count(*)::int AS n FROM aula_seguimientos
        WHERE seguido_id = $1 AND created_at >= $2 AND created_at < $3 GROUP BY 1`,
      [user.id, p.desde, p.hasta],
    ),
    // Quien te sigue ya lo supiste por el aviso: aquí está para seguirle también.
    many(
      db,
      `SELECT u.id, u.first_name, u.last_name, u.role, COALESCE(pf.visible, FALSE) AS visible, pf.titular, pf.foto_id, s.created_at,
              EXISTS (SELECT 1 FROM aula_seguimientos y WHERE y.seguidor_id = $1 AND y.seguido_id = u.id) AS lo_sigo
         FROM aula_seguimientos s JOIN aula_users u ON u.id = s.seguidor_id LEFT JOIN aula_perfiles pf ON pf.user_id = u.id
        WHERE s.seguido_id = $1 AND u.deleted_at IS NULL ORDER BY s.created_at DESC LIMIT 20`,
      [user.id],
    ),
    demografia(db, 'SELECT seguidor_id AS user_id FROM aula_seguimientos WHERE seguido_id = $1', [user.id]),
  ]);
  const dias = new Map(porDia.map((f) => [String(f.dia).slice(0, 10), f.n]));
  return {
    periodo: { dias: p.dias, desde: p.primerDia, hasta: p.hoy },
    total: total.n,
    nuevos: nuevos.n,
    anterior: { nuevos: anteriores.n },
    serie: Array.from({ length: p.dias }, (_, i) => {
      const dia = sumarDias(p.primerDia, i);
      return { dia, nuevos: dias.get(dia) || 0 };
    }),
    recientes: recientes.map((f) => ({
      id: f.id,
      nombre: nombrePublico({ nombre: f.first_name, apellido: f.last_name, visible: f.visible }),
      iniciales: iniciales(f.first_name, f.last_name),
      foto: f.visible ? (f.foto_id ?? null) : null,
      titular: f.role === 'docente' ? 'Docente de Edvanta' : f.role === 'admin' ? 'Equipo Edvanta' : (f.visible && f.titular) || '',
      perfilVisible: f.visible,
      desde: f.created_at,
      loSigo: f.lo_sigo,
    })),
    audiencia,
  };
}

const ORIGENES_PERFIL = ['muro', 'publicacion', 'sugerencias', 'seguidores', 'sala', 'enlace', 'colegas'];

/**
 * Anota una visita al perfil: una por persona y por día, con de dónde
 * llegó. No cuenta la propia ni la de administración (moderar no es
 * visitar). Nunca rompe la petición.
 */
export async function anotarVisitaPerfil(db, user, perfilId, consulta = {}, now = new Date()) {
  if (!perfilId || perfilId === user.id || user.role === 'admin') return;
  try {
    let origen = ORIGENES_PERFIL.includes(consulta.origen) ? consulta.origen : 'enlace';
    let muroId = null;
    if (/^\d{1,15}$/.test(String(consulta.desde || ''))) {
      const m = await one(db, 'SELECT id FROM aula_muro WHERE id = $1 AND user_id = $2 AND retirada_at IS NULL', [Number(consulta.desde), perfilId]);
      if (m) { muroId = m.id; origen = 'publicacion'; }
    }
    await db.query(
      `INSERT INTO aula_perfil_vistas (perfil_id, visitante_id, dia, origen, muro_id, primera_at) VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (perfil_id, visitante_id, dia) DO UPDATE SET veces = aula_perfil_vistas.veces + 1`,
      [perfilId, user.id, bogotaYmd(now), origen, muroId, now],
    );
  } catch { /* una métrica no puede tumbar el perfil */ }
}

/** Visitas al perfil: cuántas, de cuántas personas, de dónde llegaron y quiénes son (en grupos). Nunca nombres. */
export async function visitasAlPerfil(db, user, consulta = {}, now = new Date()) {
  const p = periodoDe(consulta, now);
  const rango = [user.id, p.primerDia, p.hoy];
  const [actual, anterior, porDia, origenes, publicaciones, perfil, audiencia] = await Promise.all([
    one(db, 'SELECT count(*)::int AS visitas, count(DISTINCT visitante_id)::int AS personas FROM aula_perfil_vistas WHERE perfil_id = $1 AND dia BETWEEN $2::date AND $3::date', rango),
    one(db, 'SELECT count(*)::int AS visitas, count(DISTINCT visitante_id)::int AS personas FROM aula_perfil_vistas WHERE perfil_id = $1 AND dia BETWEEN $2::date AND $3::date', [user.id, p.antesPrimerDia, p.antesUltimoDia]),
    many(db, 'SELECT dia, count(*)::int AS n FROM aula_perfil_vistas WHERE perfil_id = $1 AND dia BETWEEN $2::date AND $3::date GROUP BY 1', rango),
    many(db, 'SELECT origen, count(*)::int AS n FROM aula_perfil_vistas WHERE perfil_id = $1 AND dia BETWEEN $2::date AND $3::date GROUP BY 1 ORDER BY 2 DESC', rango),
    many(
      db,
      `SELECT m.id, m.cuerpo, ${FORMATO_SQL} AS formato, count(*)::int AS n
         FROM aula_perfil_vistas v JOIN aula_muro m ON m.id = v.muro_id
        WHERE v.perfil_id = $1 AND v.dia BETWEEN $2::date AND $3::date AND m.retirada_at IS NULL
        GROUP BY m.id ORDER BY n DESC, m.id DESC LIMIT 3`,
      rango,
    ),
    one(db, 'SELECT COALESCE(visible, FALSE) AS visible FROM aula_perfiles WHERE user_id = $1', [user.id]),
    demografia(db, 'SELECT DISTINCT visitante_id AS user_id FROM aula_perfil_vistas WHERE perfil_id = $1 AND dia BETWEEN $2::date AND $3::date', rango),
  ]);
  const dias = new Map(porDia.map((f) => [String(f.dia).slice(0, 10), f.n]));
  return {
    periodo: { dias: p.dias, desde: p.primerDia, hasta: p.hoy },
    perfilVisible: Boolean(perfil?.visible),
    visitas: actual.visitas,
    personas: actual.personas,
    anterior,
    serie: Array.from({ length: p.dias }, (_, i) => {
      const dia = sumarDias(p.primerDia, i);
      return { dia, visitas: dias.get(dia) || 0 };
    }),
    origenes: origenes.map((o) => ({ origen: o.origen, n: o.n })),
    publicaciones: publicaciones.map((m) => ({ id: m.id, cuerpo: (m.cuerpo || '').slice(0, 120), formato: FORMATOS[m.formato] || m.formato, visitas: m.n })),
    audiencia,
  };
}

/** Las cifras de una publicación: solo las ve quien la escribió (y administración). */
export async function estadisticasDePublicacion(db, user, muroId, now = new Date()) {
  const m = await one(db, 'SELECT id, user_id, created_at FROM aula_muro WHERE id = $1 AND retirada_at IS NULL', [muroId]);
  if (!m) throw notFound('Esta publicación ya no está disponible.');
  if (m.user_id !== user.id && user.role !== 'admin') throw forbidden('Las estadísticas de una publicación solo las ve quien la escribió.');
  const autor = m.user_id;
  const hoy = bogotaYmd(now);
  const publicada = bogotaYmd(m.created_at);
  // Desde el día en que se publicó, hasta 90 días o hasta hoy.
  const diasSerie = Math.max(1, Math.min(90, Math.round((bogotaDayStart(hoy) - bogotaDayStart(publicada)) / DIA) + 1));
  const primerDia = sumarDias(hoy, -(diasSerie - 1));
  const [cifras, tipos, origen, primeras, porDia, audiencia] = await Promise.all([
    one(
      db,
      `SELECT (SELECT count(*)::int FROM aula_muro_vistas WHERE muro_id = $1) AS alcance,
              (SELECT COALESCE(sum(veces), 0)::int FROM aula_muro_vistas WHERE muro_id = $1) AS impresiones,
              (SELECT COALESCE(sum(aperturas), 0)::int FROM aula_muro_vistas WHERE muro_id = $1) AS aperturas,
              (SELECT count(*)::int FROM aula_muro_vistas WHERE muro_id = $1 AND aperturas > 0) AS abrieron,
              (SELECT count(*)::int FROM aula_muro_respuestas WHERE muro_id = $1 AND retirada_at IS NULL AND user_id <> $2) AS comentarios,
              (SELECT count(*)::int FROM aula_muro WHERE compartida_de = $1 AND retirada_at IS NULL) AS compartidos,
              (SELECT count(*)::int FROM aula_muro_reacciones WHERE muro_id = $1 AND tipo = 'guardado') AS guardados,
              (SELECT count(*)::int FROM aula_perfil_vistas WHERE muro_id = $1) AS visitas_perfil,
              (SELECT count(*)::int FROM aula_seguimientos s JOIN aula_muro_vistas v ON v.user_id = s.seguidor_id AND v.muro_id = $1
                WHERE s.seguido_id = $2 AND s.created_at >= v.primera_at AND s.created_at < v.primera_at + interval '7 days') AS seguidores`,
      [muroId, autor],
    ),
    many(db, `SELECT tipo, count(*)::int AS n FROM aula_muro_reacciones WHERE muro_id = $1 AND tipo <> 'guardado' GROUP BY tipo`, [muroId]),
    many(db, 'SELECT COALESCE(origen, \'enlace\') AS origen, count(*)::int AS n FROM aula_muro_vistas WHERE muro_id = $1 GROUP BY 1', [muroId]),
    one(db, `SELECT count(*)::int AS n FROM aula_muro_vistas WHERE muro_id = $1 AND primera_at < $2`, [muroId, new Date(new Date(m.created_at).getTime() + DIA)]),
    many(db, 'SELECT dia, n FROM aula_muro_impresiones_dia WHERE muro_id = $1 AND dia >= $2::date', [muroId, primerDia]),
    demografia(db, 'SELECT user_id FROM aula_muro_vistas WHERE muro_id = $1', [muroId]),
  ]);
  const reacciones = Object.fromEntries(REACCIONES.map((t) => [t, tipos.find((x) => x.tipo === t)?.n || 0]));
  const totalReacciones = Object.values(reacciones).reduce((s, n) => s + n, 0);
  const interacciones = totalReacciones + cifras.comentarios + cifras.compartidos;
  const dias = new Map(porDia.map((f) => [String(f.dia).slice(0, 10), f.n]));
  return {
    id: muroId,
    publicadaEl: m.created_at,
    alcance: cifras.alcance,
    impresiones: cifras.impresiones,
    aperturas: cifras.aperturas,
    abrieron: cifras.abrieron,
    primeras24h: primeras.n,
    reacciones: { total: totalReacciones, tipos: reacciones },
    comentarios: cifras.comentarios,
    compartidos: cifras.compartidos,
    guardados: cifras.guardados,
    interacciones,
    tasa: pct(interacciones, cifras.alcance),
    visitasPerfil: cifras.visitas_perfil,
    seguidoresGanados: cifras.seguidores,
    origen: Object.fromEntries(origen.map((o) => [o.origen, o.n])),
    serie: Array.from({ length: diasSerie }, (_, i) => {
      const dia = sumarDias(primerDia, i);
      return { dia, impresiones: dias.get(dia) || 0 };
    }),
    // Compatibilidad: la lista de carreras que ya leía la pantalla.
    audiencia: audiencia.carreras,
    demografia: audiencia,
  };
}

// ─── Retención de la comunidad (administración) ─────────────

export async function metricasDeComunidad(db, now = new Date()) {
  const hoy = bogotaYmd(now);
  const lunes = lunesDe(now);
  const semanas = Array.from({ length: 8 }, (_, i) => sumarDias(lunes, -7 * (7 - i)));
  const desde = bogotaDayStart(semanas[0]);
  const [actividad, contenido, cohortes, resumen, primeraRespuesta] = await Promise.all([
    many(
      db,
      `SELECT date_trunc('week', dia::timestamp)::date AS semana, count(DISTINCT user_id)::int AS activos
         FROM aula_comunidad_actividad WHERE dia >= $1::date GROUP BY 1`,
      [semanas[0]],
    ),
    many(
      db,
      `SELECT semana, sum(pubs)::int AS publicaciones, sum(resp)::int AS respuestas, sum(reac)::int AS reacciones,
              count(DISTINCT creador) FILTER (WHERE pubs > 0)::int AS creadores
         FROM (
           SELECT date_trunc('week', created_at AT TIME ZONE 'America/Bogota')::date AS semana, user_id AS creador, 1 AS pubs, 0 AS resp, 0 AS reac
             FROM aula_muro WHERE created_at >= $1 AND retirada_at IS NULL
           UNION ALL
           SELECT date_trunc('week', created_at AT TIME ZONE 'America/Bogota')::date, user_id, 0, 1, 0
             FROM aula_muro_respuestas WHERE created_at >= $1 AND retirada_at IS NULL
           UNION ALL
           SELECT date_trunc('week', created_at AT TIME ZONE 'America/Bogota')::date, user_id, 0, 0, 1
             FROM aula_muro_reacciones WHERE created_at >= $1 AND tipo <> 'guardado'
         ) t GROUP BY semana`,
      [desde],
    ),
    many(
      db,
      `WITH primera AS (
         SELECT user_id, date_trunc('week', min(dia)::timestamp)::date AS cohorte FROM aula_comunidad_actividad GROUP BY user_id
       ), semanas AS (
         SELECT DISTINCT user_id, date_trunc('week', dia::timestamp)::date AS semana FROM aula_comunidad_actividad
       )
       SELECT p.cohorte, ((s.semana - p.cohorte) / 7)::int AS k, count(DISTINCT s.user_id)::int AS n
         FROM primera p JOIN semanas s ON s.user_id = p.user_id
        WHERE p.cohorte >= $1::date AND s.semana >= p.cohorte
        GROUP BY 1, 2`,
      [semanas[2]],
    ),
    one(
      db,
      `SELECT (SELECT count(DISTINCT user_id)::int FROM aula_comunidad_actividad WHERE dia = $1::date) AS hoy,
              (SELECT count(DISTINCT user_id)::int FROM aula_comunidad_actividad WHERE dia > $1::date - 7) AS activos7,
              (SELECT count(DISTINCT user_id)::int FROM aula_comunidad_actividad WHERE dia > $1::date - 28) AS activos28,
              (SELECT count(*)::int FROM aula_comunidad_actividad WHERE dia > $1::date - 28) AS dias_activos28,
              (SELECT count(DISTINCT user_id)::int FROM aula_muro WHERE created_at >= $2 AND retirada_at IS NULL) AS creadores28,
              (SELECT count(*)::int FROM aula_muro m WHERE m.tipo = 'pregunta' AND m.retirada_at IS NULL AND m.created_at < $3
                 AND NOT EXISTS (SELECT 1 FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.retirada_at IS NULL)) AS sin_respuesta`,
      [hoy, new Date(now.getTime() - 28 * DIA), new Date(now.getTime() - DIA)],
    ),
    many(
      db,
      `SELECT extract(epoch FROM (min(r.created_at) - m.created_at))::float8 / 60 AS minutos
         FROM aula_muro m JOIN aula_muro_respuestas r ON r.muro_id = m.id AND r.user_id <> m.user_id AND r.retirada_at IS NULL
        WHERE m.tipo = 'pregunta' AND m.created_at >= $1 GROUP BY m.id, m.created_at`,
      [new Date(now.getTime() - 28 * DIA)],
    ),
  ]);
  const clave = (v) => String(v).slice(0, 10);
  const act = new Map(actividad.map((a) => [clave(a.semana), a.activos]));
  const con = new Map(contenido.map((c) => [clave(c.semana), c]));
  const minutos = primeraRespuesta.map((p) => p.minutos).sort((a, b) => a - b);
  const mediana = minutos.length ? Math.round(minutos[Math.floor((minutos.length - 1) / 2)]) : null;

  const porCohorte = new Map();
  for (const c of cohortes) {
    const k = clave(c.cohorte);
    if (!porCohorte.has(k)) porCohorte.set(k, new Map());
    porCohorte.get(k).set(c.k, c.n);
  }
  const retencion = semanas.slice(2).map((semana) => {
    const fila = porCohorte.get(semana) || new Map();
    const tamano = fila.get(0) || 0;
    // Una semana que todavía no termina (o no ha llegado) no se cuenta.
    const semanasCumplidas = Math.floor((new Date(`${lunes}T12:00:00Z`) - new Date(`${semana}T12:00:00Z`)) / (7 * DIA));
    return {
      semana,
      personas: tamano,
      vuelven: [1, 2, 3, 4].map((k) => (k >= semanasCumplidas || !tamano ? null : pct(fila.get(k) || 0, tamano))),
    };
  });

  return {
    resumen: {
      activosHoy: resumen.hoy,
      activos7: resumen.activos7,
      activos28: resumen.activos28,
      // Promedio de activos por día sobre los activos del mes: qué tan a menudo vuelve la gente.
      pegajosidad: resumen.activos28 ? pct(resumen.dias_activos28 / 28, resumen.activos28) : null,
      creadores28: resumen.creadores28,
      participacion: pct(resumen.creadores28, resumen.activos28),
      preguntasSinRespuesta: resumen.sin_respuesta,
      minutosPrimeraRespuesta: mediana,
    },
    semanas: semanas.map((s) => ({
      semana: s,
      activos: act.get(s) || 0,
      creadores: con.get(s)?.creadores || 0,
      publicaciones: con.get(s)?.publicaciones || 0,
      respuestas: con.get(s)?.respuestas || 0,
      reacciones: con.get(s)?.reacciones || 0,
    })),
    retencion,
  };
}
