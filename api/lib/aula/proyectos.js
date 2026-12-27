/**
 * Salas de proyectos: equipos que investigan, escriben y publican juntos.
 *
 * El recorrido: propuesto → próxima → convocatoria → borrador → revisión
 * de pares → revisión clínica → publicado. Las reglas viven aquí:
 *
 *  · Firma como autor quien cumple los cuatro criterios del ICMJE y
 *    aceptó el acuerdo. Los demás reciben constancia de participación.
 *  · Una fuente la verifica alguien distinto de quien la agregó.
 *  · Dos pares que no escribieron el documento lo aprueban, y después lo
 *    firma una persona con rol docente o de administración del aula.
 *  · Mientras se revisa, el documento está cerrado.
 */
import { randomInt } from 'node:crypto';
import { many, one } from './db.js';
import {
  badRequest, calendarDate, conflict, forbidden, id as idField, int, notFound, oneOf, plural, str,
} from './http.js';
import { AUTOR, autorDe, limite, sinDatosPersonales, bogotaHace } from './comunidad.js';
import { notify, notifyMany } from './notify.js';

export const TIPOS = {
  'revision-cientifica': 'Revisión científica',
  'casos-y-preguntas': 'Banco de casos clínicos y preguntas',
  monografias: 'Monografías del vademécum',
  guias: 'Guías de la comunidad',
  emprendimientos: 'Mapa de emprendimientos QF',
  empleo: 'Informe de empleo QF',
  'hojas-de-vida': 'Revisión de hojas de vida entre pares',
};

const IMAGEN = {
  'revision-cientifica': '/img/rutas/investigacion-y-desarrollo-960.webp',
  'casos-y-preguntas': '/img/fotos/farmacia-clinica-quimica-farmaceutica-800.webp',
  monografias: '/img/rutas/farmacovigilancia-640.webp',
  guias: '/img/fotos/profesionales-estudiando-con-laptop-800.webp',
  emprendimientos: '/img/carrera/equipo-emprendimiento-farmaceutico.webp',
  empleo: '/img/fotos/empleo-farmaceutico-800.webp',
  'hojas-de-vida': '/img/carrera/perfil-linkedin-farmaceutico.webp',
};

export const SECCIONES = [
  { clave: 'pregunta', titulo: 'Pregunta y objetivo', ayuda: 'Qué quieren responder y para quién.' },
  { clave: 'metodo', titulo: 'Cómo buscamos', ayuda: 'Bases consultadas, fechas y criterios para incluir estudios.' },
  { clave: 'hallazgos', titulo: 'Qué encontramos', ayuda: 'Hallazgos con su fuente, sin interpretarlos todavía.' },
  { clave: 'significado', titulo: 'Qué significa para el QF', ayuda: 'Cómo ayuda en la práctica, sin dosis individuales.' },
  { clave: 'limites', titulo: 'Límites', ayuda: 'Qué no se puede concluir con esta evidencia.' },
  { clave: 'conclusiones', titulo: 'Conclusiones', ayuda: 'La respuesta a la pregunta, en pocas líneas.' },
];
const CLAVES = SECCIONES.map((s) => s.clave);

export const LISTA_DE_REVISION = [
  'La pregunta es clara y se responde',
  'Cada afirmación tiene una fuente primaria',
  'Las conclusiones salen de la evidencia',
  'Los límites están declarados',
  'No hay datos de pacientes ni dosis individuales',
];

export const ACUERDO = 'autoria-2026-12';
export const FUENTES_MINIMAS = 3;
const PARES = 2;
const DOI = /^10\.\d{4,9}\/\S+$/;
const EN_EDICION = ['convocatoria', 'borrador'];
const ESCRIBE = ['lider', 'autor'];
const ETAPA = { convocatoria: 0, borrador: 0, revision_pares: 1, revision_clinica: 2, publicado: 3 };

const LETRAS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
export function codigoDeConstancia() {
  const parte = () => Array.from({ length: 4 }, () => LETRAS[randomInt(LETRAS.length)]).join('');
  return `EDP-${parte()}-${parte()}`;
}

const anotar = (db, proyectoId, userId, texto, now) => db.query(
  'INSERT INTO aula_proyecto_actividad (proyecto_id, user_id, texto, created_at) VALUES ($1, $2, $3, $4)',
  [proyectoId, userId, texto, now],
);

export const slugDe = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'proyecto';

// ─── Lista ──────────────────────────────────────────────────

const vistaCorta = (p, user) => ({
  id: p.id,
  slug: p.slug,
  tipo: p.tipo,
  tipoNombre: TIPOS[p.tipo],
  titulo: p.titulo,
  objetivo: p.objetivo,
  producto: p.producto || '',
  convoca: p.convoca || '',
  imagen: p.imagen || IMAGEN[p.tipo],
  estado: p.estado,
  delConcurso: p.privado,
  minAutores: p.min_autores,
  maxAutores: p.max_autores,
  autores: p.autores,
  esMia: p.propuesto_por === user.id,
  miRol: p.mi_rol || null,
  miInscripcion: p.mi_inscripcion || null,
  meAvisan: Boolean(p.me_avisan),
  publicadoEl: p.publicado_at,
});

const SELECT = `
  SELECT p.*, eq.rol AS mi_rol, ins.estado AS mi_inscripcion,
         EXISTS (SELECT 1 FROM aula_proyecto_avisos a WHERE a.proyecto_id = p.id AND a.user_id = $1) AS me_avisan,
         (SELECT count(*)::int FROM aula_proyecto_equipo e WHERE e.proyecto_id = p.id AND e.rol IN ('lider', 'autor')) AS autores
    FROM aula_proyectos p
    LEFT JOIN aula_proyecto_equipo eq ON eq.proyecto_id = p.id AND eq.user_id = $1
    LEFT JOIN aula_proyecto_inscripciones ins ON ins.proyecto_id = p.id AND ins.user_id = $1`;

export async function listarProyectos(db, user) {
  const filas = await many(
    db,
    `${SELECT}
      WHERE (NOT p.privado OR eq.rol IS NOT NULL)
        AND (p.estado NOT IN ('propuesto', 'rechazado', 'archivado') OR (p.propuesto_por = $1 AND p.estado <> 'archivado'))
      ORDER BY (eq.rol IS NOT NULL) DESC,
               array_position(ARRAY['convocatoria', 'borrador', 'revision_pares', 'revision_clinica', 'proxima', 'publicado', 'propuesto', 'rechazado'], p.estado), p.id
      LIMIT 200`,
    [user.id],
  );
  return filas.map((p) => vistaCorta(p, user));
}

export async function proponer(db, user, datos = {}, now = new Date()) {
  const tipo = oneOf(datos.tipo, 'tipo', 'El tipo de proyecto', Object.keys(TIPOS));
  const titulo = sinDatosPersonales(str(datos.titulo, 'titulo', 'El nombre del proyecto', { min: 5, max: 140 }), 'titulo');
  const objetivo = sinDatosPersonales(str(datos.objetivo, 'objetivo', 'El objetivo', { min: 10, max: 800 }), 'objetivo');
  const { n } = await one(db, `SELECT count(*)::int AS n FROM aula_proyectos WHERE propuesto_por = $1 AND estado = 'propuesto'`, [user.id]);
  if (n >= 5) throw badRequest('Tienes cinco propuestas en espera. Te respondemos esas antes de recibir otra.');
  let slug = slugDe(titulo);
  if (await one(db, 'SELECT 1 FROM aula_proyectos WHERE slug = $1', [slug])) slug = `${slug}-${now.getTime().toString(36).slice(-5)}`;
  const { id } = await one(
    db,
    `INSERT INTO aula_proyectos (slug, tipo, titulo, objetivo, propuesto_por, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $6) RETURNING id`,
    [slug, tipo, titulo, objetivo, user.id, now],
  );
  return { id, slug };
}

export async function retirarPropuesta(db, user, proyectoId, now) {
  const p = await one(
    db,
    `UPDATE aula_proyectos SET estado = 'archivado', updated_at = $3
      WHERE id = $1 AND propuesto_por = $2 AND estado IN ('propuesto', 'rechazado') RETURNING id`,
    [proyectoId, user.id, now],
  );
  if (!p) throw notFound('Esta propuesta ya no se puede retirar.');
}

const proyecto = async (db, proyectoId) => {
  const p = await one(db, `SELECT * FROM aula_proyectos WHERE id = $1 AND estado <> 'archivado'`, [proyectoId]);
  if (!p) throw notFound('No encontramos este proyecto.');
  return p;
};

export async function avisarme(db, user, proyectoId, activo, now) {
  const p = await proyecto(db, proyectoId);
  if (!activo) {
    await db.query('DELETE FROM aula_proyecto_avisos WHERE proyecto_id = $1 AND user_id = $2', [proyectoId, user.id]);
    return;
  }
  if (p.estado !== 'proxima') throw conflict('La convocatoria de este proyecto ya abrió.');
  await db.query('INSERT INTO aula_proyecto_avisos (proyecto_id, user_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [proyectoId, user.id, now]);
}

export async function inscribirse(db, user, proyectoId, datos = {}, now = new Date()) {
  const p = await proyecto(db, proyectoId);
  if (p.estado !== 'convocatoria') throw conflict('Este proyecto no tiene la convocatoria abierta.');
  const interes = oneOf(datos.interes, 'interes', 'El rol', ['autoria', 'revision', 'lider']);
  const area = sinDatosPersonales(str(datos.area, 'area', 'Tu área', { min: 2, max: 120 }), 'area');
  const orcid = str(datos.orcid, 'orcid', 'El ORCID', { max: 40, optional: true });
  if (orcid && !/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(orcid)) {
    throw badRequest('Revisa el ORCID: son 16 dígitos en grupos de cuatro.', { field: 'orcid' });
  }
  if (datos.autoriza !== true) throw badRequest('Necesitamos tu autorización para inscribirte.', { field: 'autoriza' });
  const r = await one(
    db,
    `INSERT INTO aula_proyecto_inscripciones (proyecto_id, user_id, interes, area, orcid, autoriza_at, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $6) ON CONFLICT (proyecto_id, user_id) DO NOTHING RETURNING id`,
    [proyectoId, user.id, interes, area, orcid, now],
  );
  if (!r) throw conflict('Ya te inscribiste en este proyecto. Te avisaremos cuando el equipo quede armado.');
}

// ─── Dentro de la sala ──────────────────────────────────────

/** Equipo del proyecto o administración. Los demás no ven la sala por dentro. */
async function entrar(db, user, proyectoId) {
  const p = await proyecto(db, proyectoId);
  const yo = await one(db, 'SELECT * FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND user_id = $2', [proyectoId, user.id]);
  const admin = user.role === 'admin';
  if (['propuesto', 'proxima', 'rechazado'].includes(p.estado) && !admin) throw notFound('Este proyecto todavía no tiene sala.');
  if (!yo && !admin && p.privado) throw notFound('No encontramos este proyecto.');
  if (!yo && !admin) throw forbidden('Esta sala es del equipo del proyecto. Inscríbete en la convocatoria para participar.');
  return { p, rol: yo?.rol || null, admin, organiza: admin || yo?.rol === 'lider' };
}

/** Quien escribe el documento, mientras está abierto. */
async function editar(db, user, proyectoId) {
  const x = await entrar(db, user, proyectoId);
  if (!ESCRIBE.includes(x.rol) && !x.admin) throw forbidden('Esto lo cambia el equipo de autores.');
  if (!EN_EDICION.includes(x.p.estado)) throw conflict('El documento está cerrado mientras se revisa.');
  return x;
}

async function requisitos(db, p) {
  const [sec, fue, equipo, cambios] = await Promise.all([
    one(db, 'SELECT count(*)::int AS n FROM aula_proyecto_secciones WHERE proyecto_id = $1 AND estado = 2', [p.id]),
    one(db, 'SELECT count(*)::int AS n FROM aula_proyecto_fuentes WHERE proyecto_id = $1 AND verificada_at IS NOT NULL', [p.id]),
    many(db, `SELECT rol, acuerdo_at FROM aula_proyecto_equipo WHERE proyecto_id = $1`, [p.id]),
    one(db, 'SELECT count(*)::int AS n FROM aula_proyecto_tareas WHERE proyecto_id = $1 AND es_cambio AND estado < 2', [p.id]),
  ]);
  const autores = equipo.filter((e) => ESCRIBE.includes(e.rol));
  const lista = [
    { clave: 'secciones', texto: `${sec.n} de ${SECCIONES.length} secciones listas`, ok: sec.n === SECCIONES.length, ir: 'documento' },
    { clave: 'fuentes', texto: `${Math.min(FUENTES_MINIMAS, fue.n)} de ${FUENTES_MINIMAS} fuentes verificadas`, ok: fue.n >= FUENTES_MINIMAS, ir: 'fuentes' },
    { clave: 'autores', texto: `${autores.length} de ${p.min_autores} autores en el equipo`, ok: autores.length >= p.min_autores, ir: 'equipo' },
    { clave: 'acuerdo', texto: 'Todo el equipo aceptó el acuerdo de autoría', ok: autores.length > 0 && autores.every((a) => a.acuerdo_at), ir: 'equipo' },
    { clave: 'pares', texto: 'Hay dos pares para revisar', ok: equipo.filter((e) => e.rol === 'par').length >= PARES, ir: 'equipo' },
    { clave: 'ia', texto: 'Declaramos si usamos IA y revisamos el resultado', ok: p.uso_ia !== null, ir: null },
    { clave: 'pacientes', texto: 'Confirmamos que no hay datos de pacientes ni dosis individuales', ok: Boolean(p.sin_pacientes_at), ir: null },
  ];
  if (p.cambios_de) {
    lista.push({ clave: 'cambios', texto: cambios.n ? 'Falta resolver los cambios pedidos' : 'Cambios pedidos resueltos', ok: !cambios.n, ir: 'tareas' });
  }
  // En el concurso evalúa el jurado: no se asignan pares y las fuentes se cuentan en su página.
  return p.privado ? lista.filter((r) => !['pares', 'fuentes'].includes(r.clave)) : lista;
}

export async function verProyecto(db, user, proyectoId, now = new Date()) {
  const { p, rol, admin, organiza } = await entrar(db, user, proyectoId);
  const corta = vistaCorta(await one(db, `${SELECT} WHERE p.id = $2`, [user.id, proyectoId]), user);
  const [equipo, tareas, secciones, comentarios, fuentes, revisiones, actividad, constancias, ritmo, reqs] = await Promise.all([
    many(
      db,
      `SELECT e.rol, e.aportes, e.acuerdo_at, ${AUTOR()} FROM aula_proyecto_equipo e
         JOIN aula_users u ON u.id = e.user_id LEFT JOIN aula_perfiles p ON p.user_id = u.id
        WHERE e.proyecto_id = $1 ORDER BY array_position(ARRAY['lider', 'autor', 'par', 'clinica'], e.rol), e.created_at`,
      [proyectoId],
    ),
    many(db, 'SELECT * FROM aula_proyecto_tareas WHERE proyecto_id = $1 ORDER BY fecha NULLS LAST, id', [proyectoId]),
    many(db, 'SELECT * FROM aula_proyecto_secciones WHERE proyecto_id = $1', [proyectoId]),
    many(
      db,
      `SELECT c.id, c.clave, c.cuerpo, c.created_at, ${AUTOR()} FROM aula_proyecto_comentarios c
         JOIN aula_users u ON u.id = c.user_id LEFT JOIN aula_perfiles p ON p.user_id = u.id
        WHERE c.proyecto_id = $1 ORDER BY c.id LIMIT 500`,
      [proyectoId],
    ),
    many(db, 'SELECT * FROM aula_proyecto_fuentes WHERE proyecto_id = $1 ORDER BY id', [proyectoId]),
    many(
      db,
      `SELECT r.id, r.tipo, r.decision, r.comentarios, r.created_at, ${AUTOR()} FROM aula_proyecto_revisiones r
         JOIN aula_users u ON u.id = r.user_id LEFT JOIN aula_perfiles p ON p.user_id = u.id
        WHERE r.proyecto_id = $1 AND r.ronda = $2 ORDER BY r.id`,
      [proyectoId, p.ronda],
    ),
    many(
      db,
      `SELECT a.id, a.texto, a.created_at, ${AUTOR()} FROM aula_proyecto_actividad a
         LEFT JOIN aula_users u ON u.id = a.user_id LEFT JOIN aula_perfiles p ON p.user_id = u.id
        WHERE a.proyecto_id = $1 ORDER BY a.id DESC LIMIT 12`,
      [proyectoId],
    ),
    p.estado === 'publicado' ? many(
      db,
      'SELECT codigo, tipo, titular, en_perfil, user_id FROM aula_constancias WHERE proyecto_id = $1 ORDER BY id',
      [proyectoId],
    ) : [],
    one(
      db,
      'SELECT count(*)::int AS n FROM aula_proyecto_tareas WHERE proyecto_id = $1 AND terminada_at >= $2',
      [proyectoId, bogotaHace(now)],
    ),
    requisitos(db, p),
  ]);
  const gente = new Map(equipo.map((e) => [e.autor_id, autorDe(e, user.id)]));
  const quien = (uid) => gente.get(uid)?.nombre || null;
  const listas = secciones.filter((s) => s.estado === 2).length;
  const verificadas = fuentes.filter((f) => f.verificada_at).length;
  const aprobadas = revisiones.filter((r) => r.decision === 'aprobar');
  const paresOk = Math.min(PARES, aprobadas.filter((r) => r.tipo === 'par').length);
  const enPares = p.estado === 'revision_pares';
  const enClinica = p.estado === 'revision_clinica';
  const yaRevise = revisiones.some((r) => r.autor_id === user.id && r.tipo === (enClinica ? 'clinica' : 'par'));
  return {
    ...corta,
    cierre: p.cierre,
    etapa: ETAPA[p.estado] ?? 0,
    conCambios: p.cambios_de,
    puedo: {
      escribir: (ESCRIBE.includes(rol) || admin) && EN_EDICION.includes(p.estado),
      organizar: organiza,
      revisar: ((enPares && rol === 'par') || (enClinica && rol === 'clinica')) && !yaRevise,
      comentar: Boolean(rol) || admin,
    },
    avance: p.estado === 'publicado' ? 100
      : Math.round(100 * (0.5 * (listas / SECCIONES.length) + 0.2 * Math.min(1, verificadas / FUENTES_MINIMAS)
        + (0.3 * (enClinica ? PARES : paresOk)) / (PARES + 1))),
    equipo: equipo.map((e) => ({ ...gente.get(e.autor_id), rol: e.rol, aportes: e.aportes, acepto: Boolean(e.acuerdo_at) })),
    tareas: tareas.map((t) => ({
      id: t.id, texto: t.texto, estado: t.estado, fecha: t.fecha, esCambio: t.es_cambio,
      responsable: t.responsable_id ? { id: t.responsable_id, nombre: quien(t.responsable_id) || 'Ya no está en el equipo', yo: t.responsable_id === user.id } : null,
    })),
    secciones: SECCIONES.map((s) => {
      const f = secciones.find((x) => x.clave === s.clave);
      return {
        ...s,
        texto: f?.texto || '',
        estado: f?.estado || 0,
        version: f?.version || 0,
        editadaPor: f?.updated_by ? quien(f.updated_by) : null,
        editadaEl: f?.updated_at || null,
        comentarios: comentarios.filter((c) => c.clave === s.clave).map((c) => ({ id: c.id, cuerpo: c.cuerpo, creadoEl: c.created_at, autor: autorDe(c, user.id) })),
      };
    }),
    fuentes: fuentes.map((f) => ({
      id: f.id, titulo: f.titulo, doi: f.doi, verificada: Boolean(f.verificada_at),
      agregadaPor: quien(f.agregada_por), verificadaPor: quien(f.verificada_por), laAgregueYo: f.agregada_por === user.id,
    })),
    revisiones: revisiones.map((r) => ({ id: r.id, tipo: r.tipo, decision: r.decision, comentarios: r.comentarios, creadaEl: r.created_at, autor: autorDe(r, user.id) })),
    listaDeRevision: LISTA_DE_REVISION,
    requisitos: reqs,
    usoIa: p.uso_ia,
    sinPacientes: Boolean(p.sin_pacientes_at),
    ritmo: { hechas: ritmo.n, meta: 6 },
    actividad: actividad.map((a) => ({ id: a.id, texto: a.texto, creadaEl: a.created_at, autor: a.autor_id ? autorDe(a, user.id) : null })),
    constancias: constancias.map((c) => ({ codigo: c.codigo, tipo: c.tipo, titular: c.titular, enPerfil: c.en_perfil, mia: c.user_id === user.id })),
  };
}

export async function ajustar(db, user, proyectoId, datos = {}, now = new Date()) {
  const { p, organiza } = await editar(db, user, proyectoId);
  const trae = (k) => Object.prototype.hasOwnProperty.call(datos, k);
  let { cierre, uso_ia: ia, sin_pacientes_at: sin } = p;
  if (trae('cierre')) {
    if (!organiza) throw forbidden('La fecha de cierre la pone quien lidera el equipo.');
    cierre = calendarDate(datos.cierre, 'cierre', 'La fecha de cierre', { optional: true });
  }
  if (trae('usoIa')) {
    ia = datos.usoIa === null ? null : sinDatosPersonales(str(datos.usoIa, 'usoIa', 'La declaración', { max: 500 }), 'usoIa');
  }
  if (trae('sinPacientes')) sin = datos.sinPacientes === true ? now : null;
  await db.query(
    'UPDATE aula_proyectos SET cierre = $2, uso_ia = $3, sin_pacientes_at = $4, updated_at = $5 WHERE id = $1',
    [proyectoId, cierre, ia, sin, now],
  );
}

const enElEquipo = async (db, proyectoId, userId) => {
  const e = await one(db, 'SELECT user_id FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND user_id = $2', [proyectoId, userId]);
  if (!e) throw badRequest('Esa persona no está en el equipo.', { field: 'responsableId' });
};

export async function crearTarea(db, user, proyectoId, datos = {}, now = new Date()) {
  const { p } = await editar(db, user, proyectoId);
  const texto = sinDatosPersonales(str(datos.texto, 'texto', 'La tarea', { min: 2, max: 300 }), 'texto');
  const responsable = datos.responsableId ? idField(datos.responsableId, 'responsableId', 'El responsable') : null;
  if (responsable) await enElEquipo(db, proyectoId, responsable);
  const fecha = calendarDate(datos.fecha, 'fecha', 'La fecha', { optional: true });
  const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_proyecto_tareas WHERE proyecto_id = $1', [proyectoId]);
  if (n >= 200) throw badRequest('El proyecto ya tiene demasiadas tareas.');
  const t = await one(
    db,
    'INSERT INTO aula_proyecto_tareas (proyecto_id, texto, responsable_id, fecha, creada_por, created_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
    [proyectoId, texto, responsable, fecha, user.id, now],
  );
  await anotar(db, proyectoId, user.id, `Nueva tarea: «${texto}»`, now);
  if (responsable && responsable !== user.id) {
    await notify(db, { userId: responsable, type: 'proyecto_tarea', title: `Tienes una tarea en ${p.titulo}`, body: texto, link: `/aula/proyectos/${proyectoId}?ver=tareas`, dedupeKey: `tarea-${t.id}`, now });
  }
}

export async function moverTarea(db, user, proyectoId, tareaId, estado, now) {
  await editar(db, user, proyectoId);
  const e = int(estado, 'estado', 'El estado', { min: 0, max: 2 });
  const t = await one(
    db,
    'UPDATE aula_proyecto_tareas SET estado = $3, terminada_at = $4 WHERE id = $1 AND proyecto_id = $2 RETURNING texto',
    [tareaId, proyectoId, e, e === 2 ? now : null],
  );
  if (!t) throw notFound('Esa tarea ya no está.');
  if (e === 2) await anotar(db, proyectoId, user.id, `Terminó «${t.texto.slice(0, 160)}»`, now);
}

export async function borrarTarea(db, user, proyectoId, tareaId) {
  await editar(db, user, proyectoId);
  const t = await one(db, 'DELETE FROM aula_proyecto_tareas WHERE id = $1 AND proyecto_id = $2 AND NOT es_cambio RETURNING id', [tareaId, proyectoId]);
  if (!t) throw badRequest('Un cambio pedido en la revisión se resuelve, no se borra.');
}

/**
 * Guarda una sección. `version` es la que la persona tenía abierta: si
 * otra guardó entre tanto, se avisa en vez de pisarle el texto.
 */
export async function guardarSeccion(db, user, proyectoId, clave, datos = {}, now = new Date()) {
  await editar(db, user, proyectoId);
  oneOf(clave, 'clave', 'La sección', CLAVES);
  if (typeof datos.texto !== 'string') throw badRequest('Falta el texto de la sección.', { field: 'texto' });
  if (datos.texto.length > 40000) throw badRequest('La sección admite hasta 40.000 caracteres.', { field: 'texto' });
  const texto = sinDatosPersonales(datos.texto, 'texto');
  const version = int(datos.version ?? 0, 'version', 'La versión', { min: 0 });
  let estado = int(datos.estado ?? 1, 'estado', 'El estado', { min: 0, max: 2 });
  if (!texto.trim()) {
    if (estado === 2) throw badRequest('Escribe la sección antes de marcarla como lista.', { field: 'estado' });
    estado = 0;
  } else if (estado === 0) estado = 1;
  const antes = await one(db, 'SELECT estado FROM aula_proyecto_secciones WHERE proyecto_id = $1 AND clave = $2', [proyectoId, clave]);
  const r = await one(
    db,
    `INSERT INTO aula_proyecto_secciones (proyecto_id, clave, texto, estado, version, updated_by, updated_at)
     VALUES ($1, $2, $3, $4, 1, $5, $6)
     ON CONFLICT (proyecto_id, clave) DO UPDATE SET texto = EXCLUDED.texto, estado = EXCLUDED.estado,
       version = aula_proyecto_secciones.version + 1, updated_by = EXCLUDED.updated_by, updated_at = EXCLUDED.updated_at
       WHERE aula_proyecto_secciones.version = $7
     RETURNING version, estado`,
    [proyectoId, clave, texto, estado, user.id, now, version],
  );
  if (!r) throw conflict('Otra persona del equipo guardó esta sección mientras escribías. Copia tu texto, recarga y únelo con el suyo.', { code: 'version_vieja' });
  if (r.estado === 2 && antes?.estado !== 2) {
    await anotar(db, proyectoId, user.id, `Marcó como lista «${SECCIONES.find((s) => s.clave === clave).titulo}»`, now);
  }
  return r;
}

export async function comentar(db, user, proyectoId, clave, texto, now) {
  const { p } = await entrar(db, user, proyectoId);
  if (p.estado === 'publicado') throw conflict('El proyecto ya se publicó.');
  oneOf(clave, 'clave', 'La sección', CLAVES);
  const cuerpo = sinDatosPersonales(str(texto, 'cuerpo', 'El comentario', { max: 1000 }));
  await limite(db, 'aula_proyecto_comentarios', user.id, { max: 60, minutos: 60, now });
  await db.query('INSERT INTO aula_proyecto_comentarios (proyecto_id, clave, user_id, cuerpo, created_at) VALUES ($1, $2, $3, $4, $5)', [proyectoId, clave, user.id, cuerpo, now]);
}

export async function agregarFuente(db, user, proyectoId, datos = {}, now = new Date()) {
  await editar(db, user, proyectoId);
  const titulo = str(datos.titulo, 'titulo', 'El título', { min: 3, max: 400 });
  const doi = str(datos.doi, 'doi', 'El DOI', { max: 300 }).replace(/^(?:https?:\/\/)?(?:dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '');
  if (!DOI.test(doi)) throw badRequest('Ese DOI no tiene el formato correcto. Empieza por 10.', { field: 'doi' });
  const ya = await one(db, 'SELECT 1 FROM aula_proyecto_fuentes WHERE proyecto_id = $1 AND lower(doi) = lower($2)', [proyectoId, doi]);
  if (ya) throw conflict('Esa fuente ya está en el proyecto.', { field: 'doi' });
  await db.query('INSERT INTO aula_proyecto_fuentes (proyecto_id, titulo, doi, agregada_por, created_at) VALUES ($1, $2, $3, $4, $5)', [proyectoId, titulo, doi, user.id, now]);
  await anotar(db, proyectoId, user.id, `Agregó la fuente ${doi}`, now);
}

export async function verificarFuente(db, user, proyectoId, fuenteId, verificada, now) {
  await editar(db, user, proyectoId);
  const f = await one(db, 'SELECT * FROM aula_proyecto_fuentes WHERE id = $1 AND proyecto_id = $2', [fuenteId, proyectoId]);
  if (!f) throw notFound('Esa fuente ya no está.');
  if (verificada && f.agregada_por === user.id) throw forbidden('La verifica otra persona del equipo, no quien la agregó.');
  await db.query(
    'UPDATE aula_proyecto_fuentes SET verificada_por = $2, verificada_at = $3 WHERE id = $1',
    [fuenteId, verificada ? user.id : null, verificada ? now : null],
  );
}

export async function quitarFuente(db, user, proyectoId, fuenteId) {
  const { organiza } = await editar(db, user, proyectoId);
  const f = await one(
    db,
    'DELETE FROM aula_proyecto_fuentes WHERE id = $1 AND proyecto_id = $2 AND (agregada_por = $3 OR $4) RETURNING id',
    [fuenteId, proyectoId, user.id, organiza],
  );
  if (!f) throw forbidden('La quita quien la agregó o quien lidera el equipo.');
}

export async function miAporte(db, user, proyectoId, datos = {}, now = new Date()) {
  const { rol } = await editar(db, user, proyectoId);
  if (!ESCRIBE.includes(rol)) throw forbidden('El acuerdo de autoría lo aceptan los autores.');
  if (!Array.isArray(datos.aportes) || datos.aportes.length !== 4 || datos.aportes.some((a) => typeof a !== 'boolean')) {
    throw badRequest('Marca qué hiciste en el proyecto.', { field: 'aportes' });
  }
  const previo = await one(db, 'SELECT acuerdo_at FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND user_id = $2', [proyectoId, user.id]);
  const acepta = datos.acepta === true;
  await db.query(
    `UPDATE aula_proyecto_equipo SET aportes = $3, acuerdo_at = $4, acuerdo_version = $5 WHERE proyecto_id = $1 AND user_id = $2`,
    [proyectoId, user.id, datos.aportes, acepta ? (previo.acuerdo_at || now) : null, acepta ? ACUERDO : null],
  );
  if (acepta && !previo.acuerdo_at) await anotar(db, proyectoId, user.id, 'Aceptó el acuerdo de autoría', now);
}

// ─── Revisión y publicación ─────────────────────────────────

const delRol = async (db, proyectoId, roles) => (await many(
  db, 'SELECT user_id FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND rol = ANY($2::text[])', [proyectoId, roles],
)).map((f) => f.user_id);

export async function enviarARevision(db, user, proyectoId, now = new Date()) {
  const { p } = await editar(db, user, proyectoId);
  if (p.privado) throw conflict('Este artículo se entrega desde la página del concurso.');
  const faltan = (await requisitos(db, p)).filter((r) => !r.ok);
  if (faltan.length) throw badRequest(`Todavía ${faltan.length === 1 ? 'falta un punto' : `faltan ${plural(faltan.length, 'punto')}`} de la lista.`);
  const aClinica = p.cambios_de === 'clinica';
  const estado = aClinica ? 'revision_clinica' : 'revision_pares';
  await db.tx(async (tx) => {
    const r = await one(
      tx,
      `UPDATE aula_proyectos SET estado = $2, ronda = ronda + $3, cambios_de = NULL, updated_at = $4
        WHERE id = $1 AND estado = $5 RETURNING ronda`,
      [proyectoId, estado, p.cambios_de ? 1 : 0, now, p.estado],
    );
    if (!r) throw conflict('El proyecto acaba de cambiar de etapa. Recarga la página.');
    await anotar(tx, proyectoId, user.id, `Envió el documento a ${aClinica ? 'la revisión clínica' : 'revisión de pares'}`, now);
    await notifyMany(tx, await delRol(tx, proyectoId, [aClinica ? 'clinica' : 'par']), {
      type: 'proyecto_revision', title: `Te toca revisar ${p.titulo}`, body: 'El documento está listo para tu revisión.', link: `/aula/proyectos/${proyectoId}?ver=revision`, dedupeKey: `revision-${proyectoId}-${r.ronda}`, now,
    });
  });
}

export async function revisar(db, user, proyectoId, datos = {}, now = new Date()) {
  const { p, rol } = await entrar(db, user, proyectoId);
  const tipo = p.estado === 'revision_pares' ? 'par' : p.estado === 'revision_clinica' ? 'clinica' : null;
  if (!tipo) throw conflict('Este documento no está en revisión.');
  if (rol !== tipo) throw forbidden(tipo === 'par' ? 'Lo revisan los pares asignados.' : 'La firma quien hace la revisión clínica.');
  if (tipo === 'clinica' && !['admin', 'docente'].includes(user.role)) throw forbidden('La revisión clínica la firma una persona del equipo docente.');
  const decision = oneOf(datos.decision, 'decision', 'La decisión', ['aprobar', 'cambios']);
  const comentarios = sinDatosPersonales(str(datos.comentarios, 'comentarios', 'Los comentarios', { max: 3000, optional: true }), 'comentarios');
  if (decision === 'aprobar') {
    const marcados = new Set(Array.isArray(datos.lista) ? datos.lista : []);
    if (LISTA_DE_REVISION.some((_, k) => !marcados.has(k))) throw badRequest('Para aprobar, revisa los cinco puntos.', { field: 'lista' });
  } else if (!comentarios || comentarios.length < 10) {
    throw badRequest('Escribe qué debe cambiar para que el equipo pueda resolverlo.', { field: 'comentarios' });
  }
  await db.tx(async (tx) => {
    const actual = await one(tx, 'SELECT estado, ronda FROM aula_proyectos WHERE id = $1 FOR UPDATE', [proyectoId]);
    if (actual.estado !== p.estado) throw conflict('El proyecto acaba de cambiar de etapa. Recarga la página.');
    const r = await one(
      tx,
      `INSERT INTO aula_proyecto_revisiones (proyecto_id, ronda, tipo, user_id, decision, comentarios, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (proyecto_id, ronda, user_id) DO NOTHING RETURNING id`,
      [proyectoId, actual.ronda, tipo, user.id, decision, comentarios, now],
    );
    if (!r) throw conflict('Ya enviaste tu revisión de esta ronda.');
    const quien = tipo === 'par' ? 'Un par' : 'La revisión clínica';
    const autores = await delRol(tx, proyectoId, ESCRIBE);
    if (decision === 'cambios') {
      await tx.query(`UPDATE aula_proyectos SET estado = 'borrador', cambios_de = $2, updated_at = $3 WHERE id = $1`, [proyectoId, tipo, now]);
      await tx.query(
        'INSERT INTO aula_proyecto_tareas (proyecto_id, texto, es_cambio, creada_por, created_at) VALUES ($1, $2, TRUE, $3, $4)',
        [proyectoId, `Cambio pedido: ${comentarios.length > 560 ? `${comentarios.slice(0, 557)}…` : comentarios}`, user.id, now],
      );
      await anotar(tx, proyectoId, null, `${quien} pidió cambios`, now);
      await notifyMany(tx, autores, { type: 'proyecto_cambios', title: `Pidieron cambios en ${p.titulo}`, body: comentarios.slice(0, 140), link: `/aula/proyectos/${proyectoId}?ver=tareas`, dedupeKey: `cambios-${r.id}`, now });
      return;
    }
    await anotar(tx, proyectoId, null, tipo === 'par' ? 'Un par aprobó el documento' : 'La revisión clínica firmó', now);
    if (tipo === 'par') {
      const { n } = await one(
        tx,
        `SELECT count(DISTINCT user_id)::int AS n FROM aula_proyecto_revisiones WHERE proyecto_id = $1 AND ronda = $2 AND tipo = 'par' AND decision = 'aprobar'`,
        [proyectoId, actual.ronda],
      );
      if (n < PARES) return;
      await tx.query(`UPDATE aula_proyectos SET estado = 'revision_clinica', updated_at = $2 WHERE id = $1`, [proyectoId, now]);
      await notifyMany(tx, await delRol(tx, proyectoId, ['clinica']), { type: 'proyecto_revision', title: `Te toca revisar ${p.titulo}`, body: 'Los pares ya lo aprobaron.', link: `/aula/proyectos/${proyectoId}?ver=revision`, dedupeKey: `clinica-${proyectoId}-${actual.ronda}`, now });
      return;
    }
    await publicarProyecto(tx, p, now);
  });
}

async function publicarProyecto(tx, p, now) {
  await tx.query(`UPDATE aula_proyectos SET estado = 'publicado', publicado_at = $2, updated_at = $2 WHERE id = $1`, [p.id, now]);
  const equipo = await many(
    tx,
    `SELECT e.user_id, e.rol, e.aportes, e.acuerdo_at, u.first_name, u.last_name,
            EXISTS (SELECT 1 FROM aula_proyecto_revisiones r WHERE r.proyecto_id = e.proyecto_id AND r.user_id = e.user_id AND r.decision = 'aprobar') AS reviso
       FROM aula_proyecto_equipo e JOIN aula_users u ON u.id = e.user_id WHERE e.proyecto_id = $1`,
    [p.id],
  );
  for (const m of equipo) {
    const escribe = ESCRIBE.includes(m.rol);
    if (!escribe && !m.reviso) continue;
    const tipo = !escribe ? 'revision' : m.acuerdo_at && m.aportes.every(Boolean) ? 'autoria' : 'participacion';
    await tx.query(
      `INSERT INTO aula_constancias (codigo, proyecto_id, user_id, tipo, titular, created_at)
       VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (proyecto_id, user_id) DO NOTHING`,
      [codigoDeConstancia(), p.id, m.user_id, tipo, `${m.first_name} ${m.last_name}`.trim(), now],
    );
  }
  await anotar(tx, p.id, null, 'El proyecto quedó publicado', now);
  await notifyMany(tx, equipo.map((m) => m.user_id), { type: 'proyecto_publicado', title: `${p.titulo} quedó publicado`, body: 'Ya puedes ver tu constancia.', link: `/aula/proyectos/${p.id}?ver=revision`, dedupeKey: `publicado-${p.id}`, now });
}

// ─── Administración ─────────────────────────────────────────

export async function proyectosParaAdmin(db) {
  const [proyectos, inscripciones, equipo] = await Promise.all([
    many(
      db,
      `SELECT p.*, u.first_name, u.last_name, u.email,
              (SELECT count(*)::int FROM aula_proyecto_avisos a WHERE a.proyecto_id = p.id) AS avisos
         FROM aula_proyectos p LEFT JOIN aula_users u ON u.id = p.propuesto_por
        WHERE NOT p.privado -- los del concurso se ven por código en su propia página
        ORDER BY (p.estado = 'propuesto') DESC, p.id DESC LIMIT 300`,
    ),
    many(
      db,
      `SELECT i.*, u.first_name, u.last_name, u.email, u.role FROM aula_proyecto_inscripciones i JOIN aula_users u ON u.id = i.user_id
        WHERE u.deleted_at IS NULL ORDER BY i.id`,
    ),
    many(
      db,
      `SELECT e.proyecto_id, e.user_id, e.rol, e.acuerdo_at, u.first_name, u.last_name, u.email FROM aula_proyecto_equipo e JOIN aula_users u ON u.id = e.user_id ORDER BY e.created_at`,
    ),
  ]);
  const persona = (f) => ({ nombre: `${f.first_name || ''} ${f.last_name || ''}`.trim(), email: f.email });
  return proyectos.map((p) => ({
    id: p.id, slug: p.slug, titulo: p.titulo, tipo: p.tipo, tipoNombre: TIPOS[p.tipo], objetivo: p.objetivo,
    producto: p.producto, estado: p.estado, avisos: p.avisos, creadoEl: p.created_at,
    propuestoPor: p.propuesto_por ? persona(p) : null,
    inscripciones: inscripciones.filter((i) => i.proyecto_id === p.id).map((i) => ({
      id: i.id, userId: i.user_id, ...persona(i), interes: i.interes, area: i.area, orcid: i.orcid, estado: i.estado,
    })),
    equipo: equipo.filter((e) => e.proyecto_id === p.id).map((e) => ({ userId: e.user_id, ...persona(e), rol: e.rol, acepto: Boolean(e.acuerdo_at) })),
  }));
}

const PASOS = {
  proxima: ['propuesto', 'rechazado', 'convocatoria'],
  convocatoria: ['propuesto', 'proxima', 'borrador'],
  borrador: ['convocatoria'],
  rechazado: ['propuesto'],
  archivado: ['propuesto', 'proxima', 'rechazado', 'convocatoria', 'borrador'],
};

export async function cambiarEstado(db, proyectoId, estado, now) {
  const a = oneOf(estado, 'estado', 'El estado', Object.keys(PASOS));
  const p = await one(db, 'SELECT * FROM aula_proyectos WHERE id = $1', [proyectoId]);
  if (!p) throw notFound('No encontramos este proyecto.');
  if (!PASOS[a].includes(p.estado)) throw conflict('El proyecto no puede pasar a ese estado desde donde está.');
  await db.query('UPDATE aula_proyectos SET estado = $2, updated_at = $3 WHERE id = $1', [proyectoId, a, now]);
  if (p.propuesto_por && p.estado === 'propuesto') {
    const bien = a !== 'rechazado' && a !== 'archivado';
    await notify(db, {
      userId: p.propuesto_por, type: 'proyecto_propuesta', title: bien ? 'Tu propuesta fue aceptada' : 'Respondimos tu propuesta',
      body: bien ? p.titulo : `${p.titulo}: por ahora no la abriremos. Gracias por proponerla.`, link: '/aula/proyectos', dedupeKey: `propuesta-${proyectoId}-${a}`, now,
    });
  }
  if (a === 'convocatoria') {
    const esperan = await many(db, 'DELETE FROM aula_proyecto_avisos WHERE proyecto_id = $1 RETURNING user_id', [proyectoId]);
    await notifyMany(db, esperan.map((e) => e.user_id), {
      type: 'proyecto_convocatoria', title: 'Abrió la convocatoria que esperabas', body: p.titulo, link: '/aula/proyectos', dedupeKey: `convocatoria-${proyectoId}`, now,
    });
  }
}

export async function asignar(db, proyectoId, datos = {}, now = new Date()) {
  const p = await proyecto(db, proyectoId);
  if (!['convocatoria', 'borrador', 'revision_pares', 'revision_clinica'].includes(p.estado)) throw conflict('Abre la convocatoria antes de armar el equipo.');
  const userId = idField(datos.userId, 'userId', 'La persona');
  const rol = oneOf(datos.rol, 'rol', 'El rol', ['lider', 'autor', 'par', 'clinica']);
  const u = await one(db, `SELECT id, role FROM aula_users WHERE id = $1 AND deleted_at IS NULL AND status = 'active'`, [userId]);
  if (!u) throw notFound('Esa persona no tiene una cuenta activa.');
  if (rol === 'clinica' && !['admin', 'docente'].includes(u.role)) throw badRequest('La revisión clínica la hace una persona con rol docente o de administración.', { field: 'rol' });
  const previo = await one(db, 'SELECT rol FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND user_id = $2', [proyectoId, userId]);
  if (previo && ESCRIBE.includes(previo.rol) && !ESCRIBE.includes(rol)) throw badRequest('Quien escribió el documento no puede revisarlo.', { field: 'rol' });
  if (ESCRIBE.includes(rol) && !EN_EDICION.includes(p.estado)) throw conflict('El documento está en revisión: no se agregan autores ahora.');
  if (ESCRIBE.includes(rol) && !ESCRIBE.includes(previo?.rol)) {
    const { n } = await one(db, `SELECT count(*)::int AS n FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND rol IN ('lider', 'autor')`, [proyectoId]);
    if (n >= p.max_autores) throw badRequest(`El equipo admite hasta ${p.max_autores} autores.`);
  }
  await db.tx(async (tx) => {
    if (rol === 'lider') await tx.query(`UPDATE aula_proyecto_equipo SET rol = 'autor' WHERE proyecto_id = $1 AND rol = 'lider' AND user_id <> $2`, [proyectoId, userId]);
    const ins = await one(tx, `UPDATE aula_proyecto_inscripciones SET estado = 'aceptada', resuelta_at = $3 WHERE proyecto_id = $1 AND user_id = $2 RETURNING orcid`, [proyectoId, userId, now]);
    await tx.query(
      `INSERT INTO aula_proyecto_equipo (proyecto_id, user_id, rol, orcid, created_at) VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (proyecto_id, user_id) DO UPDATE SET rol = EXCLUDED.rol`,
      [proyectoId, userId, rol, ins?.orcid || null, now],
    );
    if (!previo) await anotar(tx, proyectoId, userId, 'Se unió al equipo', now);
    await notify(tx, { userId, type: 'proyecto_equipo', title: `Eres parte de ${p.titulo}`, body: 'Ya puedes entrar a la sala del proyecto.', link: `/aula/proyectos/${proyectoId}`, dedupeKey: `equipo-${proyectoId}-${rol}`, now });
  });
}

export async function resolverInscripcion(db, proyectoId, inscripcionId, now) {
  const i = await one(
    db,
    `UPDATE aula_proyecto_inscripciones SET estado = 'rechazada', resuelta_at = $3 WHERE id = $1 AND proyecto_id = $2 AND estado = 'pendiente' RETURNING user_id`,
    [inscripcionId, proyectoId, now],
  );
  if (!i) throw notFound('Esa inscripción ya fue resuelta.');
  const p = await proyecto(db, proyectoId);
  await notify(db, { userId: i.user_id, type: 'proyecto_inscripcion', title: 'Respondimos tu inscripción', body: `El equipo de ${p.titulo} ya está completo. Gracias por querer participar.`, link: '/aula/proyectos', dedupeKey: `inscripcion-${inscripcionId}`, now });
}

export async function quitarDelEquipo(db, proyectoId, userId) {
  const p = await proyecto(db, proyectoId);
  if (p.estado === 'publicado') throw conflict('El proyecto ya se publicó.');
  const e = await one(db, 'DELETE FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND user_id = $2 RETURNING user_id', [proyectoId, userId]);
  if (!e) throw notFound('Esa persona no está en el equipo.');
}

// ─── Lo público: proyectos publicados y constancias ─────────

export async function proyectosPublicados(db) {
  return (await many(db, `SELECT slug, titulo, objetivo, tipo, publicado_at, imagen FROM aula_proyectos WHERE estado = 'publicado' ORDER BY publicado_at DESC LIMIT 500`))
    .map((p) => ({ slug: p.slug, titulo: p.titulo, objetivo: p.objetivo, tipo: TIPOS[p.tipo], publicadoEl: p.publicado_at, imagen: p.imagen || IMAGEN[p.tipo] }));
}

export async function proyectoPublicado(db, slug) {
  const p = await one(db, `SELECT * FROM aula_proyectos WHERE slug = $1 AND estado = 'publicado'`, [String(slug || '')]);
  if (!p) return null;
  const [secciones, fuentes, firmas] = await Promise.all([
    many(db, 'SELECT clave, texto FROM aula_proyecto_secciones WHERE proyecto_id = $1', [p.id]),
    many(db, 'SELECT titulo, doi FROM aula_proyecto_fuentes WHERE proyecto_id = $1 AND verificada_at IS NOT NULL ORDER BY id', [p.id]),
    many(
      db,
      `SELECT c.titular, c.tipo, e.rol, e.orcid FROM aula_constancias c
         JOIN aula_proyecto_equipo e ON e.proyecto_id = c.proyecto_id AND e.user_id = c.user_id
        WHERE c.proyecto_id = $1 ORDER BY array_position(ARRAY['lider', 'autor', 'par', 'clinica'], e.rol), c.id`,
      [p.id],
    ),
  ]);
  return {
    slug: p.slug,
    titulo: p.titulo,
    objetivo: p.objetivo,
    tipo: TIPOS[p.tipo],
    imagen: p.imagen || IMAGEN[p.tipo],
    publicadoEl: p.publicado_at,
    usoIa: p.uso_ia,
    secciones: SECCIONES.map((s) => ({ clave: s.clave, titulo: s.titulo, texto: secciones.find((x) => x.clave === s.clave)?.texto || '' })).filter((s) => s.texto),
    fuentes,
    autores: firmas.filter((f) => f.tipo === 'autoria').map((f) => ({ nombre: f.titular, orcid: f.orcid })),
    agradecimientos: firmas.filter((f) => f.tipo === 'participacion').map((f) => f.titular),
    pares: firmas.filter((f) => f.rol === 'par').map((f) => f.titular),
    revisionClinica: firmas.filter((f) => f.rol === 'clinica').map((f) => f.titular),
  };
}

export async function verificarConstancia(db, codigo) {
  const c = await one(
    db,
    `SELECT c.codigo, c.tipo, c.titular, c.created_at, p.titulo, p.slug FROM aula_constancias c JOIN aula_proyectos p ON p.id = c.proyecto_id WHERE c.codigo = $1`,
    [String(codigo || '').trim().toUpperCase()],
  );
  return c ? { codigo: c.codigo, tipo: c.tipo, titular: c.titular, proyecto: c.titulo, slug: c.slug, emitidaEl: c.created_at } : null;
}
