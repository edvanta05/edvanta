/**
 * Perfil del estudiante, su semana, los cursos guardados y el repaso
 * espaciado. Todo sale de lo que la persona hizo de verdad: el avance de
 * «Mi semana» lo cuenta el servidor, no una casilla.
 */
import { many, one } from './db.js';
import {
  badRequest, bogotaDayStart, bogotaYmd, bool, id as idField, int, notFound, oneOf, str,
} from './http.js';
import { esColegaSql, limite, lunesDe, nombrePublico, sinDatosPersonales, sumarDias } from './comunidad.js';
import { notify } from './notify.js';
import { PORTADAS_LISTAS } from './portadas.js';

export const CARRERAS = ['farmacia-clinica', 'calidad', 'asuntos-regulatorios', 'farmacovigilancia'];
const MAX_METAS = 6;

/** Lo que pide una red profesional, con los nombres de aquí (servicio social, prácticas). */
export const TIPOS_EXPERIENCIA = {
  'tiempo-completo': 'Tiempo completo',
  'medio-tiempo': 'Medio tiempo',
  practicas: 'Prácticas',
  'servicio-social': 'Servicio social obligatorio',
  independiente: 'Independiente',
  voluntariado: 'Voluntariado',
};
export const NIVELES_IDIOMA = {
  basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado', nativo: 'Nativo o bilingüe',
};
export const MAXIMOS = { experiencia: 20, educacion: 10, aptitudes: 30, idiomas: 8 };

/** La portada lista guardada, si sigue existiendo y no hay una foto subida. */
const portadaLista = (p) => (!p?.portada_id && PORTADAS_LISTAS.includes(p?.portada_lista) ? p.portada_lista : null);

const fila = (db, userId) => one(db, 'SELECT * FROM aula_perfiles WHERE user_id = $1', [userId]);

const vista = (p, user) => ({
  nombre: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
  titular: p?.titular || '',
  ciudad: p?.ciudad || '',
  sobreMi: p?.sobre_mi || '',
  carreraObjetivo: p?.carrera_objetivo || null,
  visible: Boolean(p?.visible),
  fotoId: p?.foto_id ?? null,
  portadaId: p?.portada_id ?? null,
  portadaLista: portadaLista(p),
  disponible: Boolean(p?.disponible),
  idiomas: Array.isArray(p?.idiomas) ? p.idiomas : [],
});

export async function leerPerfil(db, user) {
  return vista(await fila(db, user.id), user);
}

/** Una foto que la persona subió para su perfil y terminó de llegar. */
async function fotoPropia(db, user, valor, field, etiqueta) {
  if (valor === null || valor === '') return null;
  const fileId = idField(valor, field, etiqueta);
  const f = await one(
    db,
    `SELECT id FROM aula_files WHERE id = $1 AND uploaded_by = $2 AND purpose = 'perfil'
        AND status = 'listo' AND deleted_at IS NULL`,
    [fileId, user.id],
  );
  if (!f) throw badRequest(`No encontramos ${etiqueta}. Vuelve a subirla.`, { field });
  return f.id;
}

function idiomasDe(valor) {
  if (!Array.isArray(valor)) throw badRequest('Los idiomas no tienen un formato válido.', { field: 'idiomas' });
  if (valor.length > MAXIMOS.idiomas) throw badRequest(`Puedes agregar hasta ${MAXIMOS.idiomas} idiomas.`, { field: 'idiomas' });
  const vistos = new Set();
  return valor.map((x) => {
    const idioma = str(x?.idioma, 'idiomas', 'El idioma', { min: 2, max: 40 });
    const nivel = oneOf(x?.nivel, 'idiomas', 'El nivel del idioma', Object.keys(NIVELES_IDIOMA));
    const clave = idioma.toLocaleLowerCase('es');
    if (vistos.has(clave)) throw badRequest(`${idioma} está dos veces.`, { field: 'idiomas' });
    vistos.add(clave);
    return { idioma, nivel };
  });
}

export async function guardarPerfil(db, user, datos = {}, now = new Date()) {
  const previo = vista(await fila(db, user.id), user);
  const trae = (k) => Object.prototype.hasOwnProperty.call(datos, k);
  const texto = (k, etiqueta, max) => (trae(k)
    ? sinDatosPersonales(str(datos[k], k, etiqueta, { max, optional: true }), k) : previo[k] || null);
  const titular = texto('titular', 'El titular', 220);
  const ciudad = texto('ciudad', 'La ciudad', 80);
  const sobreMi = texto('sobreMi', 'La presentación', 2600);
  const carrera = trae('carreraObjetivo')
    ? oneOf(datos.carreraObjetivo, 'carreraObjetivo', 'La carrera objetivo', CARRERAS, { optional: true })
    : previo.carreraObjetivo;
  const visible = trae('visible') ? bool(datos.visible, 'visible', 'La visibilidad') : previo.visible;
  const disponible = trae('disponible') ? bool(datos.disponible, 'disponible', 'La disponibilidad') : previo.disponible;
  const fotoId = trae('fotoId') ? await fotoPropia(db, user, datos.fotoId, 'fotoId', 'la foto de perfil') : previo.fotoId;
  let portadaId = trae('portadaId') ? await fotoPropia(db, user, datos.portadaId, 'portadaId', 'la foto de portada') : previo.portadaId;
  let lista = trae('portadaLista')
    ? oneOf(datos.portadaLista, 'portadaLista', 'La portada', PORTADAS_LISTAS, { optional: true })
    : previo.portadaLista;
  // Una sola portada: la que llega en esta petición reemplaza a la otra.
  if (trae('portadaLista') && lista && !trae('portadaId')) portadaId = null;
  if (trae('portadaId') && portadaId) lista = null;
  const idiomas = trae('idiomas') ? idiomasDe(datos.idiomas) : previo.idiomas;
  const p = await one(
    db,
    `INSERT INTO aula_perfiles (user_id, titular, ciudad, sobre_mi, carrera_objetivo, visible, disponible,
                                foto_id, portada_id, idiomas, portada_lista, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $12, $11, $11)
     ON CONFLICT (user_id) DO UPDATE SET titular = EXCLUDED.titular, ciudad = EXCLUDED.ciudad,
       sobre_mi = EXCLUDED.sobre_mi, carrera_objetivo = EXCLUDED.carrera_objetivo,
       visible = EXCLUDED.visible, disponible = EXCLUDED.disponible, foto_id = EXCLUDED.foto_id,
       portada_id = EXCLUDED.portada_id, idiomas = EXCLUDED.idiomas, portada_lista = EXCLUDED.portada_lista,
       updated_at = EXCLUDED.updated_at
     RETURNING *`,
    [user.id, titular, ciudad, sobreMi, carrera, visible, disponible, fotoId, portadaId, JSON.stringify(idiomas), now, lista],
  );
  return vista(p, user);
}

// ─── Experiencia y educación ────────────────────────────────

/** «AAAA-MM» → primer día del mes. El perfil habla de meses, no de días. */
function mes(valor, field, etiqueta, { optional = false } = {}) {
  if (valor === undefined || valor === null || valor === '') {
    if (optional) return null;
    throw badRequest(`${etiqueta} es obligatoria.`, { field });
  }
  const m = /^(\d{4})-(\d{2})$/.exec(String(valor));
  if (!m || Number(m[2]) < 1 || Number(m[2]) > 12 || Number(m[1]) < 1950) {
    throw badRequest(`${etiqueta} debe tener mes y año.`, { field });
  }
  return `${m[1]}-${m[2]}-01`;
}

function datosDeExperiencia(datos = {}, now = new Date()) {
  const esteMes = `${bogotaYmd(now).slice(0, 7)}-01`;
  const desde = mes(datos.desde, 'desde', 'La fecha de inicio');
  const hasta = mes(datos.hasta, 'hasta', 'La fecha de fin', { optional: true });
  if (desde > esteMes) throw badRequest('La fecha de inicio no puede estar en el futuro.', { field: 'desde' });
  if (hasta && hasta > esteMes) throw badRequest('Si sigues en este cargo, deja vacía la fecha de fin.', { field: 'hasta' });
  if (hasta && hasta < desde) throw badRequest('La fecha de fin no puede ser anterior a la de inicio.', { field: 'hasta' });
  const texto = (k, etiqueta, opciones) => sinDatosPersonales(str(datos[k], k, etiqueta, opciones), k);
  return {
    cargo: texto('cargo', 'El cargo', { min: 2, max: 100 }),
    organizacion: texto('organizacion', 'La organización', { min: 2, max: 100 }),
    tipo: oneOf(datos.tipo || 'tiempo-completo', 'tipo', 'El tipo de empleo', Object.keys(TIPOS_EXPERIENCIA)),
    ciudad: texto('ciudad', 'La ciudad', { max: 80, optional: true }),
    desde,
    hasta,
    descripcion: texto('descripcion', 'La descripción', { max: 2000, optional: true }),
  };
}

function datosDeEducacion(datos = {}, now = new Date()) {
  const anioActual = Number(bogotaYmd(now).slice(0, 4));
  const desde = int(datos.desde, 'desde', 'El año de inicio', { min: 1950, max: anioActual, optional: true });
  // Se puede poner el año en que se espera terminar.
  const hasta = int(datos.hasta, 'hasta', 'El año de fin', { min: 1950, max: anioActual + 10, optional: true });
  if (desde && hasta && hasta < desde) throw badRequest('El año de fin no puede ser anterior al de inicio.', { field: 'hasta' });
  const texto = (k, etiqueta, opciones) => sinDatosPersonales(str(datos[k], k, etiqueta, opciones), k);
  return {
    institucion: texto('institucion', 'La institución', { min: 2, max: 120 }),
    titulo: texto('titulo', 'El título', { max: 120, optional: true }),
    desde,
    hasta,
    descripcion: texto('descripcion', 'La descripción', { max: 1000, optional: true }),
  };
}

const COLUMNAS_EXPERIENCIA = `id, cargo, organizacion, tipo, ciudad, descripcion,
  to_char(desde, 'YYYY-MM') AS desde, to_char(hasta, 'YYYY-MM') AS hasta`;

const experienciaDe = (f) => ({
  id: f.id, cargo: f.cargo, organizacion: f.organizacion, tipo: f.tipo, ciudad: f.ciudad || '',
  desde: f.desde, hasta: f.hasta || null, actual: !f.hasta, descripcion: f.descripcion || '',
});
const educacionDe = (f) => ({
  id: f.id, institucion: f.institucion, titulo: f.titulo || '', desde: f.desde ?? null, hasta: f.hasta ?? null,
  descripcion: f.descripcion || '',
});

/** Lo actual primero y, después, de lo más reciente a lo más antiguo. */
export async function experienciaDeUsuario(db, userId) {
  const filas = await many(
    db,
    `SELECT ${COLUMNAS_EXPERIENCIA} FROM aula_perfil_experiencia WHERE user_id = $1
      ORDER BY (hasta IS NULL) DESC, COALESCE(hasta, desde) DESC, desde DESC, id DESC`,
    [userId],
  );
  return filas.map(experienciaDe);
}

export async function educacionDeUsuario(db, userId) {
  const filas = await many(
    db,
    `SELECT id, institucion, titulo, desde, hasta, descripcion FROM aula_perfil_educacion WHERE user_id = $1
      ORDER BY COALESCE(hasta, desde, 0) DESC, desde DESC NULLS LAST, id DESC`,
    [userId],
  );
  return filas.map(educacionDe);
}

async function cuantos(db, tabla, userId) {
  const { n } = await one(db, `SELECT count(*)::int AS n FROM ${tabla} WHERE user_id = $1`, [userId]);
  return n;
}

export async function agregarExperiencia(db, user, datos, now = new Date()) {
  const d = datosDeExperiencia(datos, now);
  if (await cuantos(db, 'aula_perfil_experiencia', user.id) >= MAXIMOS.experiencia) {
    throw badRequest(`Puedes tener hasta ${MAXIMOS.experiencia} experiencias. Quita una para agregar otra.`);
  }
  const f = await one(
    db,
    `INSERT INTO aula_perfil_experiencia (user_id, cargo, organizacion, tipo, ciudad, desde, hasta, descripcion, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $9) RETURNING ${COLUMNAS_EXPERIENCIA}`,
    [user.id, d.cargo, d.organizacion, d.tipo, d.ciudad, d.desde, d.hasta, d.descripcion, now],
  );
  return experienciaDe(f);
}

export async function editarExperiencia(db, user, expId, datos, now = new Date()) {
  const d = datosDeExperiencia(datos, now);
  const f = await one(
    db,
    `UPDATE aula_perfil_experiencia SET cargo = $3, organizacion = $4, tipo = $5, ciudad = $6, desde = $7,
            hasta = $8, descripcion = $9, updated_at = $10
      WHERE id = $1 AND user_id = $2 RETURNING ${COLUMNAS_EXPERIENCIA}`,
    [expId, user.id, d.cargo, d.organizacion, d.tipo, d.ciudad, d.desde, d.hasta, d.descripcion, now],
  );
  if (!f) throw notFound('No encontramos esa experiencia.');
  return experienciaDe(f);
}

export async function quitarExperiencia(db, user, expId) {
  await db.query('DELETE FROM aula_perfil_experiencia WHERE id = $1 AND user_id = $2', [expId, user.id]);
}

export async function agregarEducacion(db, user, datos, now = new Date()) {
  const d = datosDeEducacion(datos, now);
  if (await cuantos(db, 'aula_perfil_educacion', user.id) >= MAXIMOS.educacion) {
    throw badRequest(`Puedes tener hasta ${MAXIMOS.educacion} estudios. Quita uno para agregar otro.`);
  }
  const f = await one(
    db,
    `INSERT INTO aula_perfil_educacion (user_id, institucion, titulo, desde, hasta, descripcion, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $7) RETURNING id, institucion, titulo, desde, hasta, descripcion`,
    [user.id, d.institucion, d.titulo, d.desde, d.hasta, d.descripcion, now],
  );
  return educacionDe(f);
}

export async function editarEducacion(db, user, eduId, datos, now = new Date()) {
  const d = datosDeEducacion(datos, now);
  const f = await one(
    db,
    `UPDATE aula_perfil_educacion SET institucion = $3, titulo = $4, desde = $5, hasta = $6, descripcion = $7, updated_at = $8
      WHERE id = $1 AND user_id = $2 RETURNING id, institucion, titulo, desde, hasta, descripcion`,
    [eduId, user.id, d.institucion, d.titulo, d.desde, d.hasta, d.descripcion, now],
  );
  if (!f) throw notFound('No encontramos ese estudio.');
  return educacionDe(f);
}

export async function quitarEducacion(db, user, eduId) {
  await db.query('DELETE FROM aula_perfil_educacion WHERE id = $1 AND user_id = $2', [eduId, user.id]);
}

// ─── Aptitudes ──────────────────────────────────────────────

/** Las aptitudes en su orden, con cuántos colegas las validaron y si quien mira es uno. */
export async function aptitudesDe(db, userId, viewerId = null) {
  const filas = await many(
    db,
    `SELECT a.id, a.nombre,
            (SELECT count(*)::int FROM aula_perfil_validaciones v JOIN aula_users u ON u.id = v.user_id AND u.deleted_at IS NULL
              WHERE v.aptitud_id = a.id) AS validaciones,
            EXISTS (SELECT 1 FROM aula_perfil_validaciones v WHERE v.aptitud_id = a.id AND v.user_id = $2) AS yo_valide
       FROM aula_perfil_aptitudes a WHERE a.user_id = $1 ORDER BY a.orden, a.id`,
    [userId, viewerId ?? 0],
  );
  return filas.map((f) => ({ id: f.id, nombre: f.nombre, validaciones: f.validaciones, yoValide: f.yo_valide }));
}

/**
 * Reemplaza la lista entera. Las que siguen conservan sus validaciones
 * (se reconocen por el nombre, sin importar mayúsculas).
 */
export async function guardarAptitudes(db, user, nombres, now = new Date()) {
  if (!Array.isArray(nombres)) throw badRequest('Las aptitudes no tienen un formato válido.', { field: 'aptitudes' });
  if (nombres.length > MAXIMOS.aptitudes) {
    throw badRequest(`Puedes tener hasta ${MAXIMOS.aptitudes} aptitudes.`, { field: 'aptitudes' });
  }
  const limpias = [];
  const vistas = new Set();
  for (const n of nombres) {
    const t = sinDatosPersonales(str(n, 'aptitudes', 'Cada aptitud', { min: 2, max: 60 }), 'aptitudes');
    const clave = t.toLowerCase();
    if (!vistas.has(clave)) { vistas.add(clave); limpias.push(t); }
  }
  await db.tx(async (t) => {
    await t.query(
      'DELETE FROM aula_perfil_aptitudes WHERE user_id = $1 AND NOT (lower(nombre) = ANY($2::text[]))',
      [user.id, limpias.map((x) => x.toLowerCase())],
    );
    for (const [i, nombre] of limpias.entries()) {
      await t.query(
        `INSERT INTO aula_perfil_aptitudes (user_id, nombre, orden, created_at) VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id, (lower(nombre))) DO UPDATE SET nombre = EXCLUDED.nombre, orden = EXCLUDED.orden`,
        [user.id, nombre, i, now],
      );
    }
  });
  return aptitudesDe(db, user.id, user.id);
}

/** Un colega da fe de una aptitud. Se ve cuántos la validaron, nunca quiénes. */
export async function validarAptitud(db, user, perfilId, aptitudId, activo, now = new Date()) {
  if (perfilId === user.id) throw badRequest('Tus aptitudes las validan tus colegas, no tú.');
  const a = await one(
    db,
    `SELECT a.id, a.nombre FROM aula_perfil_aptitudes a
       JOIN aula_perfiles p ON p.user_id = a.user_id AND p.visible
       JOIN aula_users u ON u.id = a.user_id AND u.deleted_at IS NULL AND u.status = 'active'
      WHERE a.id = $1 AND a.user_id = $2`,
    [aptitudId, perfilId],
  );
  if (!a) throw notFound('Esta aptitud ya no está en el perfil.');
  if (!activo) {
    await db.query('DELETE FROM aula_perfil_validaciones WHERE aptitud_id = $1 AND user_id = $2', [a.id, user.id]);
  } else {
    await limite(db, 'aula_perfil_validaciones', user.id, { max: 60, minutos: 60, now });
    const nueva = await one(
      db,
      `INSERT INTO aula_perfil_validaciones (aptitud_id, user_id, created_at) VALUES ($1, $2, $3)
       ON CONFLICT DO NOTHING RETURNING aptitud_id`,
      [a.id, user.id, now],
    );
    if (nueva) {
      await notify(db, {
        userId: perfilId,
        type: 'red_validacion',
        title: `Un colega validó tu aptitud «${a.nombre}»`,
        body: 'Las validaciones se ven en tu perfil y le dan peso a lo que sabes hacer.',
        link: '/aula/perfil',
        dedupeKey: `red-validacion-${a.id}-${user.id}`,
        now,
      });
    }
  }
  const [hoy] = (await aptitudesDe(db, perfilId, user.id)).filter((x) => x.id === a.id);
  return hoy;
}

/** Competencias en construcción: el área de cada curso y sus evidencias reales. */
async function competencias(db, userId) {
  const filas = await many(
    db,
    `SELECT c.id, c.title, c.category, c.learning_outcomes, e.progress_pct, e.lessons_done, e.lessons_required,
            e.assessments_passed, e.assessments_required, e.activities_approved, e.activities_required
       FROM aula_enrollments_v e JOIN aula_courses c ON c.id = e.course_id
      WHERE e.user_id = $1 AND e.withdrawn_at IS NULL AND c.deleted_at IS NULL AND e.lessons_done > 0
      ORDER BY e.progress_pct DESC, c.id LIMIT 6`,
    [userId],
  );
  return filas.map((f) => ({
    courseId: f.id,
    nombre: f.category || f.title,
    desde: f.title,
    nivel: Math.min(6, Math.max(1, Math.round((Number(f.progress_pct) / 100) * 6))),
    evidencias: [
      `${f.lessons_done} de ${f.lessons_required} clases`,
      f.assessments_required ? `${f.assessments_passed} de ${f.assessments_required} evaluaciones` : null,
      f.activities_required ? `${f.activities_approved} de ${f.activities_required} actividades` : null,
    ].filter(Boolean),
  }));
}

export async function certificadosDe(db, userId) {
  const filas = await many(
    db,
    `SELECT ce.code, ce.course_title, ce.hours, ce.issued_at FROM aula_certificates ce
       JOIN aula_enrollments e ON e.id = ce.enrollment_id
      WHERE e.user_id = $1 AND ce.status = 'emitido' ORDER BY ce.issued_at DESC`,
    [userId],
  );
  return filas.map((c) => ({ codigo: c.code, curso: c.course_title, horas: c.hours, emitidoEl: c.issued_at }));
}

export async function resumenDePerfil(db, user) {
  const [perfil, comp, certificados, constancias, salas, experiencia, educacion, aptitudes, red] = await Promise.all([
    leerPerfil(db, user),
    competencias(db, user.id),
    certificadosDe(db, user.id),
    many(
      db,
      `SELECT c.codigo, c.tipo, c.en_perfil, c.created_at, p.titulo, p.slug
         FROM aula_constancias c JOIN aula_proyectos p ON p.id = c.proyecto_id
        WHERE c.user_id = $1 ORDER BY c.id DESC`,
      [user.id],
    ),
    many(
      db,
      `SELECT s.id, s.nombre, s.area, s.imagen FROM aula_sala_miembros m JOIN aula_salas s ON s.id = m.sala_id
        WHERE m.user_id = $1 AND s.archivada_at IS NULL ORDER BY m.created_at DESC`,
      [user.id],
    ),
    experienciaDeUsuario(db, user.id),
    educacionDeUsuario(db, user.id),
    aptitudesDe(db, user.id, user.id),
    cifrasDeRed(db, user.id),
  ]);
  return {
    perfil,
    experiencia,
    educacion,
    aptitudes,
    red,
    competencias: comp,
    certificados,
    constancias: constancias.map((c) => ({
      codigo: c.codigo, tipo: c.tipo, enPerfil: c.en_perfil, creadaEl: c.created_at, proyecto: c.titulo, slug: c.slug,
    })),
    salas,
  };
}

export async function cifrasDeRed(db, userId) {
  return one(
    db,
    `SELECT (SELECT count(*)::int FROM aula_seguimientos WHERE seguido_id = $1) AS seguidores,
            (SELECT count(*)::int FROM aula_seguimientos WHERE seguidor_id = $1) AS siguiendo,
            (SELECT count(*)::int FROM aula_muro WHERE user_id = $1 AND retirada_at IS NULL) AS publicaciones`,
    [userId],
  );
}

/**
 * Lo que ve un colega. Toda cuenta activa tiene perfil básico: nombre,
 * titular y ciudad, para seguirla y escribirle. La foto, la portada subida
 * y la trayectoria (sobre mí, experiencia, estudios, certificados,
 * aptitudes, idiomas) solo si la persona hizo visible su perfil.
 */
export async function perfilDeColega(db, userId, viewerId = null) {
  const u = await one(
    db,
    `SELECT u.id, u.first_name, u.last_name, u.role, p.titular, p.ciudad, p.sobre_mi, COALESCE(p.visible, FALSE) AS visible, p.foto_id,
            p.portada_id, p.portada_lista, p.disponible, p.idiomas
       FROM aula_users u LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE u.id = $1 AND u.deleted_at IS NULL AND u.status = 'active' AND ${esColegaSql()}`,
    [userId],
  );
  if (!u) throw notFound('Este perfil no está disponible.');
  if (!u.visible) {
    return {
      id: u.id,
      nombre: nombrePublico({ nombre: u.first_name, apellido: u.last_name, visible: true }),
      iniciales: `${u.first_name?.[0] || ''}${u.last_name?.[0] || ''}`.toUpperCase() || 'E',
      titular: u.role === 'docente' ? (u.titular || 'Docente de Edvanta') : (u.titular || ''),
      ciudad: u.ciudad || '',
      limitado: true,
      sobreMi: '',
      fotoId: null,
      portadaId: null,
      portadaLista: PORTADAS_LISTAS.includes(u.portada_lista) ? u.portada_lista : null,
      disponible: false,
      idiomas: [],
      experiencia: [],
      educacion: [],
      aptitudes: [],
      certificados: [],
      constancias: [],
    };
  }
  const [certificados, constancias, experiencia, educacion, aptitudes] = await Promise.all([
    certificadosDe(db, userId),
    many(
      db,
      `SELECT c.codigo, c.tipo, p.titulo, p.slug FROM aula_constancias c
         JOIN aula_proyectos p ON p.id = c.proyecto_id WHERE c.user_id = $1 AND c.en_perfil ORDER BY c.id DESC`,
      [userId],
    ),
    experienciaDeUsuario(db, userId),
    educacionDeUsuario(db, userId),
    aptitudesDe(db, userId, viewerId),
  ]);
  return {
    id: u.id,
    nombre: nombrePublico({ nombre: u.first_name, apellido: u.last_name, visible: true }),
    iniciales: `${u.first_name?.[0] || ''}${u.last_name?.[0] || ''}`.toUpperCase() || 'E',
    titular: u.role === 'docente' ? (u.titular || 'Docente de Edvanta') : (u.titular || ''),
    ciudad: u.ciudad || '',
    sobreMi: u.sobre_mi || '',
    fotoId: u.foto_id ?? null,
    portadaId: u.portada_id ?? null,
    portadaLista: portadaLista(u),
    disponible: Boolean(u.disponible),
    idiomas: Array.isArray(u.idiomas) ? u.idiomas : [],
    experiencia,
    educacion,
    aptitudes,
    // Sin el código: verificarlo es decisión de quien lo tiene (lo comparte en su hoja de vida).
    certificados: certificados.map(({ curso, horas, emitidoEl }) => ({ curso, horas, emitidoEl })),
    constancias: constancias.map((c) => ({ tipo: c.tipo, proyecto: c.titulo, slug: c.slug })),
    limitado: false,
  };
}

export async function ponerConstanciaEnPerfil(db, userId, codigo, enPerfil) {
  const c = await one(
    db,
    'UPDATE aula_constancias SET en_perfil = $3 WHERE codigo = $1 AND user_id = $2 RETURNING codigo, en_perfil',
    [codigo, userId, enPerfil],
  );
  if (!c) throw notFound('No encontramos esa constancia.');
  return { codigo: c.codigo, enPerfil: c.en_perfil };
}

// ─── Mi semana ──────────────────────────────────────────────

export async function semanaDe(db, user, now) {
  const lunes = lunesDe(now);
  const desde = bogotaDayStart(lunes);
  const [auto, metas] = await Promise.all([
    one(
      db,
      `SELECT
         EXISTS (SELECT 1 FROM aula_perfiles WHERE user_id = $1 AND carrera_objetivo IS NOT NULL) AS carrera,
         EXISTS (SELECT 1 FROM aula_lesson_progress lp JOIN aula_enrollments e ON e.id = lp.enrollment_id
                  WHERE e.user_id = $1 AND lp.completed_at >= $2) AS clase,
         EXISTS (SELECT 1 FROM aula_repasos WHERE user_id = $1 AND respondida_at >= $2) AS repaso,
         (EXISTS (SELECT 1 FROM aula_muro WHERE user_id = $1 AND created_at >= $2 AND retirada_at IS NULL)
          OR EXISTS (SELECT 1 FROM aula_muro_respuestas WHERE user_id = $1 AND created_at >= $2 AND retirada_at IS NULL)
          OR EXISTS (SELECT 1 FROM aula_sala_mensajes WHERE user_id = $1 AND created_at >= $2 AND retirado_at IS NULL)) AS aporte`,
      [user.id, desde],
    ),
    many(db, 'SELECT id, texto, hecha_at FROM aula_metas WHERE user_id = $1 AND semana = $2 ORDER BY id', [user.id, lunes]),
  ]);
  // La carrera objetivo es del profesional que estudia por su cuenta: al
  // equipo de una institución lo guía el plan que ella le asignó.
  const items = [
    ...(user.companyId ? [] : [{ id: 'carrera', texto: 'Elegir mi carrera objetivo', hecha: auto.carrera, automatica: true, enlace: '/aula/perfil' }]),
    { id: 'clase', texto: 'Terminar una clase', hecha: auto.clase, automatica: true, enlace: null },
    { id: 'repaso', texto: 'Hacer un repaso de un minuto', hecha: auto.repaso, automatica: true, enlace: '#repaso' },
    { id: 'aporte', texto: 'Preguntar o responder en el muro o en una sala', hecha: auto.aporte, automatica: true, enlace: '/aula/muro' },
    ...metas.map((m) => ({ id: m.id, texto: m.texto, hecha: Boolean(m.hecha_at), automatica: false })),
  ];
  return { semana: lunes, items, hechas: items.filter((i) => i.hecha).length, total: items.length, puedeAgregar: metas.length < MAX_METAS };
}

export async function agregarMeta(db, user, texto, now) {
  const limpio = str(texto, 'texto', 'La meta', { max: 120 });
  const lunes = lunesDe(now);
  const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_metas WHERE user_id = $1 AND semana = $2', [user.id, lunes]);
  if (n >= MAX_METAS) throw badRequest(`Puedes tener hasta ${MAX_METAS} metas propias por semana. Quita una para agregar otra.`);
  await db.query('INSERT INTO aula_metas (user_id, semana, texto, created_at) VALUES ($1, $2, $3, $4)', [user.id, lunes, limpio, now]);
}

export async function marcarMeta(db, user, metaId, hecha, now) {
  const r = await one(
    db,
    'UPDATE aula_metas SET hecha_at = $3 WHERE id = $1 AND user_id = $2 RETURNING id',
    [metaId, user.id, hecha ? now : null],
  );
  if (!r) throw notFound('No encontramos esa meta.');
}

export async function quitarMeta(db, user, metaId) {
  await db.query('DELETE FROM aula_metas WHERE id = $1 AND user_id = $2', [metaId, user.id]);
}

// ─── Repaso espaciado ───────────────────────────────────────

/** Días hasta que la pregunta vuelve, según los aciertos seguidos. */
export const diasDeRepaso = (racha) => (racha <= 0 ? 1 : [2, 4, 9, 20, 45][Math.min(racha, 5) - 1]);

export async function estadoDeRepaso(db, user, now) {
  const hoy = bogotaYmd(now);
  const filas = await many(db, 'SELECT pregunta, proxima, respondida_at FROM aula_repasos WHERE user_id = $1', [user.id]);
  return {
    vencidas: filas.filter((f) => f.proxima <= hoy).map((f) => f.pregunta),
    vistas: filas.map((f) => f.pregunta),
    respondidasHoy: filas.filter((f) => bogotaYmd(f.respondida_at) === hoy).length,
  };
}

export async function responderRepaso(db, user, datos, now) {
  const pregunta = str(datos?.pregunta, 'pregunta', 'La pregunta', { max: 160 });
  if (!/^[a-z0-9-]+\/[a-z0-9_-]+$/i.test(pregunta)) throw badRequest('Esa pregunta no es válida.', { field: 'pregunta' });
  const acierto = bool(datos?.acierto, 'acierto', 'El resultado');
  const hoy = bogotaYmd(now);
  const previa = await one(db, 'SELECT racha, respondida_at FROM aula_repasos WHERE user_id = $1 AND pregunta = $2', [user.id, pregunta]);
  if (!previa) {
    const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_repasos WHERE user_id = $1', [user.id]);
    if (n >= 3000) throw badRequest('Ya tienes demasiadas preguntas en repaso.');
  }
  // Repetirla el mismo día no alarga el plazo: la memoria necesita espacio.
  const mismoDia = previa && bogotaYmd(previa.respondida_at) === hoy;
  const racha = !acierto ? 0 : mismoDia ? previa.racha : (previa?.racha || 0) + 1;
  const proxima = sumarDias(hoy, diasDeRepaso(racha));
  await db.query(
    `INSERT INTO aula_repasos (user_id, pregunta, racha, aciertos, respuestas, proxima, respondida_at)
     VALUES ($1, $2, $3, $4, 1, $5, $6)
     ON CONFLICT (user_id, pregunta) DO UPDATE SET racha = EXCLUDED.racha,
       aciertos = aula_repasos.aciertos + EXCLUDED.aciertos, respuestas = aula_repasos.respuestas + 1,
       proxima = EXCLUDED.proxima, respondida_at = EXCLUDED.respondida_at`,
    [user.id, pregunta, racha, acierto ? 1 : 0, proxima, now],
  );
  return { proxima };
}

// ─── Cursos guardados ───────────────────────────────────────

export async function guardarCurso(db, user, courseId, guardar, now) {
  if (!guardar) {
    await db.query('DELETE FROM aula_cursos_guardados WHERE user_id = $1 AND course_id = $2', [user.id, courseId]);
    return;
  }
  const c = await one(
    db,
    `SELECT id FROM aula_courses WHERE id = $1 AND kind = 'edvanta' AND status = 'publicado' AND deleted_at IS NULL`,
    [courseId],
  );
  if (!c) throw notFound('Este curso ya no está disponible.');
  await limite(db, 'aula_cursos_guardados', user.id, { max: 60, minutos: 60, now });
  await db.query('INSERT INTO aula_cursos_guardados (user_id, course_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [user.id, courseId, now]);
}

export async function cursosGuardados(db, user) {
  return (await many(db, 'SELECT course_id FROM aula_cursos_guardados WHERE user_id = $1 ORDER BY created_at DESC', [user.id])).map((f) => f.course_id);
}
