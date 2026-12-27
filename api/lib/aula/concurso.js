/**
 * Concurso de artículos científicos.
 *
 *  · La administración lo abre: desde ese día corren tres meses.
 *  · Cada equipo (1 a 4 personas) escribe en un proyecto privado, con un
 *    plan de doce semanas ya cargado como tareas.
 *  · Entregar guarda una copia del artículo. Se puede entregar de nuevo
 *    hasta el cierre; vale la última.
 *  · El jurado ve el código del equipo, no los nombres, hasta premiar.
 */
import { randomInt } from 'node:crypto';
import { many, one } from './db.js';
import { badRequest, conflict, forbidden, int, notFound, plural, str } from './http.js';
import { sinDatosPersonales } from './comunidad.js';
import { notifyMany } from './notify.js';
import { SECCIONES, slugDe } from './proyectos.js';

export const BASES = 'concurso-2027-1';
export const MESES = 3;
export const EQUIPO_MAXIMO = 4;
export const FUENTES_DEL_CONCURSO = 10;
export const PALABRAS_MINIMAS = 1500;

export const RUBRICA = [
  { clave: 'pregunta', titulo: 'Pregunta clara y útil para la práctica', max: 20 },
  { clave: 'metodo', titulo: 'Búsqueda y método que otra persona puede repetir', max: 25 },
  { clave: 'evidencia', titulo: 'Análisis de la evidencia y sus límites', max: 25 },
  { clave: 'aplicacion', titulo: 'Aplicación al trabajo farmacéutico en Colombia', max: 15 },
  { clave: 'redaccion', titulo: 'Redacción y citas en norma Vancouver', max: 15 },
];

/** El plan: una tarea por semana, con la fecha contada desde la inscripción. */
export const PLAN = [
  'Semana 1. Elegir el tema y escribir la pregunta en una sola frase',
  'Semana 2. Leer tres revisiones recientes y confirmar que la pregunta no está respondida',
  'Semana 3. Definir la estrategia de búsqueda y los criterios para incluir estudios',
  'Semana 4. Buscar en PubMed y SciELO, y guardar las referencias en Zotero',
  'Semana 5. Elegir los estudios y anotar por qué se descartó cada uno',
  'Semana 6. Extraer los datos en una sola tabla',
  'Semana 7. Escribir «Cómo buscamos» y «Qué encontramos»',
  'Semana 8. Hacer la figura o la tabla principal del artículo',
  'Semana 9. Escribir «Qué significa para el QF» y «Límites»',
  'Semana 10. Escribir la pregunta, las conclusiones y declarar el uso de IA',
  'Semana 11. Abrir cada referencia, comprobar que dice lo citado y revisar Vancouver',
  'Semana 12. Pedir una lectura a un colega, corregir y entregar',
];

const LETRAS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const codigoNuevo = () => `ART-${Array.from({ length: 6 }, () => LETRAS[randomInt(LETRAS.length)]).join('')}`;
const palabras = (t) => (String(t || '').match(/\S+/g) || []).length;

const elConcurso = (db) => one(db, 'SELECT * FROM aula_concursos ORDER BY id DESC LIMIT 1');
const recibe = (c, now) => c.estado === 'abierto' && now < c.cierra_at;

/** Mismo día y hora, tres meses después; si ese día no existe, el último del mes. */
export function sumarMeses(fecha, meses) {
  const d = new Date(fecha);
  const dia = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + meses);
  d.setUTCDate(Math.min(dia, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
  return d;
}

const vista = (c, now) => ({
  id: c.id,
  titulo: c.titulo,
  estado: c.estado === 'abierto' && now >= c.cierra_at ? 'evaluacion' : c.estado,
  // El premio se anuncia cuando la convocatoria abre, no antes.
  premio: c.estado === 'preparacion' ? null : c.premio_cop,
  abreEl: c.abre_at,
  cierraEl: c.cierra_at,
  rubrica: RUBRICA,
  plan: PLAN,
  bases: { version: BASES, equipoMaximo: EQUIPO_MAXIMO, fuentes: FUENTES_DEL_CONCURSO, palabras: PALABRAS_MINIMAS, meses: MESES },
});

const participacionDe = (db, concursoId, userId) => one(
  db,
  `SELECT x.*, p.titulo, p.uso_ia, p.sin_pacientes_at, s.nombre AS sala, eq.rol
     FROM aula_concurso_personas y
     JOIN aula_concurso_participaciones x ON x.id = y.participacion_id
     JOIN aula_proyectos p ON p.id = x.proyecto_id
     LEFT JOIN aula_salas s ON s.id = x.sala_id
     LEFT JOIN aula_proyecto_equipo eq ON eq.proyecto_id = p.id AND eq.user_id = y.user_id
    WHERE y.concurso_id = $1 AND y.user_id = $2`,
  [concursoId, userId],
);

async function requisitos(db, x) {
  const [secciones, fuentes, equipo] = await Promise.all([
    many(db, 'SELECT texto, estado FROM aula_proyecto_secciones WHERE proyecto_id = $1', [x.proyecto_id]),
    one(db, 'SELECT count(*)::int AS n FROM aula_proyecto_fuentes WHERE proyecto_id = $1', [x.proyecto_id]),
    many(db, `SELECT acuerdo_at FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND rol IN ('lider', 'autor')`, [x.proyecto_id]),
  ]);
  const listas = secciones.filter((s) => s.estado === 2).length;
  const total = secciones.reduce((n, s) => n + palabras(s.texto), 0);
  return [
    { clave: 'secciones', texto: `${listas} de ${SECCIONES.length} secciones marcadas como listas`, ok: listas === SECCIONES.length },
    { clave: 'palabras', texto: `${total.toLocaleString('es-CO')} de ${PALABRAS_MINIMAS.toLocaleString('es-CO')} palabras`, ok: total >= PALABRAS_MINIMAS },
    { clave: 'fuentes', texto: `${fuentes.n} de ${FUENTES_DEL_CONCURSO} referencias con DOI`, ok: fuentes.n >= FUENTES_DEL_CONCURSO },
    { clave: 'acuerdo', texto: 'Todo el equipo aceptó el acuerdo de autoría', ok: equipo.length > 0 && equipo.every((e) => e.acuerdo_at) },
    { clave: 'ia', texto: 'Declaramos si usamos IA y para qué', ok: x.uso_ia !== null },
    { clave: 'pacientes', texto: 'Confirmamos que no hay datos de pacientes ni dosis individuales', ok: Boolean(x.sin_pacientes_at) },
  ];
}

export async function verConcurso(db, user, now = new Date()) {
  const c = await elConcurso(db);
  if (!c) return { concurso: null, mia: null };
  const [x, { n }, ganador] = await Promise.all([
    participacionDe(db, c.id, user.id),
    one(db, 'SELECT count(*)::int AS n FROM aula_concurso_participaciones WHERE concurso_id = $1', [c.id]),
    c.estado === 'premiado'
      ? one(
        db,
        `SELECT p.titulo, x.codigo, (SELECT string_agg(btrim(concat_ws(' ', u.first_name, u.last_name)), ', ' ORDER BY e.created_at)
                              FROM aula_proyecto_equipo e JOIN aula_users u ON u.id = e.user_id AND u.deleted_at IS NULL
                             WHERE e.proyecto_id = p.id AND e.rol IN ('lider', 'autor')) AS autores
           FROM aula_concurso_participaciones x JOIN aula_proyectos p ON p.id = x.proyecto_id WHERE x.concurso_id = $1 AND x.ganador`,
        [c.id],
      ) : null,
  ]);
  let mia = null;
  if (x) {
    const [reqs, equipo] = await Promise.all([
      requisitos(db, x),
      one(db, `SELECT count(*)::int AS n FROM aula_proyecto_equipo WHERE proyecto_id = $1 AND rol IN ('lider', 'autor')`, [x.proyecto_id]),
    ]);
    mia = {
      proyectoId: x.proyecto_id, titulo: x.titulo, codigo: x.codigo, sala: x.sala, lidero: x.rol === 'lider', equipo: equipo.n,
      requisitos: reqs, entregadoEl: x.entregado_at, puedoEntregar: recibe(c, now) && x.rol === 'lider' && reqs.every((r) => r.ok),
    };
  }
  return { concurso: { ...vista(c, now), equipos: n, ganador }, mia };
}

async function abiertoPara(tx, user, datos, now) {
  if (user.role === 'admin') throw forbidden('La administración organiza el concurso y no participa.');
  // Bloquea la fila: dos inscripciones a la vez de la misma persona no pasan las dos.
  const c = await one(tx, 'SELECT * FROM aula_concursos ORDER BY id DESC LIMIT 1 FOR UPDATE');
  if (!c || c.estado === 'preparacion') throw conflict('La convocatoria todavía no abre.');
  if (!recibe(c, now)) throw conflict('La convocatoria ya cerró.');
  if (datos.aceptaBases !== true) throw badRequest('Lee y acepta las bases para participar.', { field: 'aceptaBases' });
  if (await one(tx, 'SELECT 1 FROM aula_concurso_personas WHERE concurso_id = $1 AND user_id = $2', [c.id, user.id])) {
    throw conflict('Ya participas en este concurso. Cada persona puede estar en un solo equipo.');
  }
  return c;
}

const anotarPersona = (tx, c, user, participacionId, now) => tx.query(
  'INSERT INTO aula_concurso_personas (concurso_id, user_id, participacion_id, bases_at, bases_version) VALUES ($1, $2, $3, $4, $5)',
  [c.id, user.id, participacionId, now, BASES],
);
const alEquipo = (tx, proyectoId, user, rol, now) => tx.query(
  'INSERT INTO aula_proyecto_equipo (proyecto_id, user_id, rol, created_at) VALUES ($1, $2, $3, $4)',
  [proyectoId, user.id, rol, now],
);

/** Crea el equipo: proyecto privado, quien inscribe lo lidera y el plan queda cargado. */
export async function participar(db, user, datos = {}, now = new Date()) {
  const titulo = sinDatosPersonales(str(datos.titulo, 'titulo', 'El título provisional', { min: 5, max: 140 }), 'titulo');
  const pregunta = sinDatosPersonales(str(datos.pregunta, 'pregunta', 'La pregunta', { min: 10, max: 800 }), 'pregunta');
  const salaId = datos.salaId ? int(datos.salaId, 'salaId', 'La sala', { min: 1 }) : null;
  return db.tx(async (tx) => {
    const c = await abiertoPara(tx, user, datos, now);
    if (salaId && !(await one(tx, 'SELECT 1 FROM aula_salas WHERE id = $1 AND archivada_at IS NULL', [salaId]))) throw notFound('Esta sala ya no está disponible.');
    const codigo = codigoNuevo();
    const p = await one(
      tx,
      `INSERT INTO aula_proyectos (slug, tipo, titulo, objetivo, producto, convoca, estado, privado, min_autores, max_autores, cierre, propuesto_por, created_at, updated_at)
       VALUES ($1, 'revision-cientifica', $2, $3, 'Artículo para el concurso', $4, 'borrador', TRUE, 1, $5, ($6::timestamptz AT TIME ZONE 'America/Bogota')::date, $7, $8, $8) RETURNING id`,
      [`${slugDe(titulo).slice(0, 60)}-${codigo.slice(4).toLowerCase()}`, titulo, pregunta, c.titulo, EQUIPO_MAXIMO, c.cierra_at, user.id, now],
    );
    await alEquipo(tx, p.id, user, 'lider', now);
    const x = await one(
      tx,
      'INSERT INTO aula_concurso_participaciones (concurso_id, proyecto_id, sala_id, codigo, created_at) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [c.id, p.id, salaId, codigo, now],
    );
    await anotarPersona(tx, c, user, x.id, now);
    // Quien se inscribe tarde recibe el mismo plan, comprimido en el tiempo que queda.
    const paso = Math.min(7 * 86_400_000, (c.cierra_at - now) / PLAN.length);
    await tx.query(
      `INSERT INTO aula_proyecto_tareas (proyecto_id, texto, responsable_id, fecha, creada_por, created_at)
       SELECT $1, t.texto, $2, (t.dia AT TIME ZONE 'America/Bogota')::date, $2, $3
         FROM unnest($4::text[], $5::timestamptz[]) WITH ORDINALITY AS t(texto, dia, n) ORDER BY t.n`,
      [p.id, user.id, now, PLAN, PLAN.map((_, i) => new Date(now.getTime() + paso * (i + 1) - 60_000).toISOString())],
    );
    return { proyectoId: p.id, codigo };
  });
}

/** Entrar a un equipo con el código que comparte quien lo lidera. */
export async function unirseAlEquipo(db, user, datos = {}, now = new Date()) {
  const codigo = str(datos.codigo, 'codigo', 'El código', { min: 6, max: 20 }).toUpperCase();
  return db.tx(async (tx) => {
    const c = await abiertoPara(tx, user, datos, now);
    const x = await one(
      tx,
      `SELECT x.id, x.proyecto_id, x.entregado_at, p.titulo FROM aula_concurso_participaciones x JOIN aula_proyectos p ON p.id = x.proyecto_id
        WHERE x.concurso_id = $1 AND x.codigo = $2`,
      [c.id, codigo],
    );
    if (!x) throw notFound('No encontramos un equipo con ese código.');
    if (x.entregado_at) throw conflict('Ese equipo ya entregó su artículo y no recibe más autores.');
    const equipo = await many(tx, 'SELECT user_id FROM aula_proyecto_equipo WHERE proyecto_id = $1', [x.proyecto_id]);
    if (equipo.length >= EQUIPO_MAXIMO) throw conflict(`Ese equipo ya tiene ${EQUIPO_MAXIMO} personas.`);
    await alEquipo(tx, x.proyecto_id, user, 'autor', now);
    await anotarPersona(tx, c, user, x.id, now);
    await notifyMany(tx, equipo.map((e) => e.user_id), {
      type: 'concurso_equipo', title: 'Alguien se unió a tu equipo', body: x.titulo, link: `/aula/proyectos/${x.proyecto_id}?ver=equipo`, dedupeKey: `concurso-equipo-${x.id}-${user.id}`, now,
    });
    return { proyectoId: x.proyecto_id };
  });
}

/** Guarda la copia que evalúa el jurado. Hasta el cierre se puede repetir. */
export async function entregar(db, user, now = new Date()) {
  const c = await elConcurso(db);
  if (!c || !recibe(c, now)) throw conflict('La convocatoria no está recibiendo entregas.');
  const x = await participacionDe(db, c.id, user.id);
  if (!x) throw notFound('Todavía no participas en el concurso.');
  if (x.rol !== 'lider') throw forbidden('La entrega la hace quien lidera el equipo.');
  const faltan = (await requisitos(db, x)).filter((r) => !r.ok);
  if (faltan.length) throw badRequest(`Todavía ${faltan.length === 1 ? 'falta un requisito' : `faltan ${plural(faltan.length, 'requisito')}`} para entregar.`);
  const [secciones, fuentes] = await Promise.all([
    many(db, 'SELECT clave, texto FROM aula_proyecto_secciones WHERE proyecto_id = $1', [x.proyecto_id]),
    many(db, 'SELECT titulo, doi FROM aula_proyecto_fuentes WHERE proyecto_id = $1 ORDER BY id', [x.proyecto_id]),
  ]);
  const entrega = {
    titulo: x.titulo,
    usoIa: x.uso_ia,
    secciones: SECCIONES.map((s) => ({ titulo: s.titulo, texto: secciones.find((y) => y.clave === s.clave)?.texto || '' })),
    fuentes,
  };
  await db.query('UPDATE aula_concurso_participaciones SET entrega = $2, entregado_at = $3 WHERE id = $1', [x.id, JSON.stringify(entrega), now]);
}

// ─── Administración ─────────────────────────────────────────

const suma = (p) => (p ? RUBRICA.reduce((n, r) => n + (p[r.clave] || 0), 0) : null);

export async function concursoParaAdmin(db, now = new Date()) {
  const c = await elConcurso(db);
  if (!c) return { concurso: null, participaciones: [] };
  const filas = await many(
    db,
    `SELECT x.*, p.titulo, s.nombre AS sala,
            (SELECT count(*)::int FROM aula_proyecto_equipo e WHERE e.proyecto_id = p.id AND e.rol IN ('lider', 'autor')) AS equipo,
            (SELECT count(*)::int FROM aula_proyecto_secciones z WHERE z.proyecto_id = p.id AND z.estado = 2) AS listas,
            (SELECT string_agg(btrim(concat_ws(' ', u.first_name, u.last_name)) || ' <' || u.email || '>', ', ' ORDER BY e.created_at)
               FROM aula_proyecto_equipo e JOIN aula_users u ON u.id = e.user_id WHERE e.proyecto_id = p.id AND e.rol IN ('lider', 'autor')) AS autores
       FROM aula_concurso_participaciones x JOIN aula_proyectos p ON p.id = x.proyecto_id LEFT JOIN aula_salas s ON s.id = x.sala_id
      WHERE x.concurso_id = $1 ORDER BY (x.entregado_at IS NULL), x.id`,
    [c.id],
  );
  return {
    concurso: { ...vista(c, now), premio: c.premio_cop },
    participaciones: filas.map((x) => ({
      id: x.id, codigo: x.codigo, titulo: x.entrega?.titulo || x.titulo, sala: x.sala, equipo: x.equipo, listas: x.listas,
      inscritoEl: x.created_at, entregadoEl: x.entregado_at, entrega: x.entrega, puntajes: x.puntajes, total: suma(x.puntajes), nota: x.nota || '', ganador: x.ganador,
      // Los nombres aparecen al premiar: así se evalúa el artículo y no a la persona.
      autores: c.estado === 'premiado' ? x.autores : null,
    })),
  };
}

export async function abrirConcurso(db, datos = {}, now = new Date()) {
  const premio = int(datos.premio, 'premio', 'El premio', { min: 1000, max: 100_000_000 });
  if (datos.confirmo !== true) throw badRequest('Confirma que Edvanta entregará el premio y cumplirá las bases.', { field: 'confirmo' });
  const c = await one(
    db,
    `UPDATE aula_concursos SET estado = 'abierto', premio_cop = $1, abre_at = $2, cierra_at = $3
      WHERE id = (SELECT max(id) FROM aula_concursos) AND estado = 'preparacion' RETURNING *`,
    [premio, now, sumarMeses(now, MESES)],
  );
  if (!c) throw conflict('Esta convocatoria ya se abrió.');
}

const participacion = async (db, id) => {
  const x = await one(db, 'SELECT x.*, c.estado, c.cierra_at, c.titulo AS concurso FROM aula_concurso_participaciones x JOIN aula_concursos c ON c.id = x.concurso_id WHERE x.id = $1', [id]);
  if (!x) throw notFound('No encontramos ese artículo.');
  if (!x.entregado_at) throw conflict('Ese equipo no entregó su artículo.');
  if (x.estado !== 'abierto') throw conflict('El concurso ya se premió.');
  return x;
};

export async function calificar(db, id, datos = {}, now = new Date()) {
  const x = await participacion(db, id);
  if (now < x.cierra_at) throw conflict('Se califica después del cierre: hasta ese día el equipo puede volver a entregar.');
  const puntajes = Object.fromEntries(RUBRICA.map((r) => [r.clave, int(datos.puntajes?.[r.clave], r.clave, r.titulo, { min: 0, max: r.max })]));
  const nota = str(datos.nota, 'nota', 'El comentario', { max: 1500, optional: true });
  await db.query('UPDATE aula_concurso_participaciones SET puntajes = $2, nota = $3 WHERE id = $1', [id, JSON.stringify(puntajes), nota]);
}

/** Premia el puntaje más alto. Con empate decide la administración entre los empatados. */
export async function premiar(db, id, now = new Date()) {
  const x = await participacion(db, id);
  if (now < x.cierra_at) throw conflict('La convocatoria sigue abierta.');
  const todas = await many(db, 'SELECT id, puntajes FROM aula_concurso_participaciones WHERE concurso_id = $1 AND entregado_at IS NOT NULL', [x.concurso_id]);
  if (todas.some((t) => !t.puntajes)) throw conflict('Califica todos los artículos entregados antes de premiar.');
  if (suma(x.puntajes) < Math.max(...todas.map((t) => suma(t.puntajes)))) throw conflict('Hay un artículo con un puntaje más alto.');
  await db.tx(async (tx) => {
    const c = await one(tx, `UPDATE aula_concursos SET estado = 'premiado', premiado_at = $2 WHERE id = $1 AND estado = 'abierto' RETURNING id`, [x.concurso_id, now]);
    if (!c) throw conflict('El concurso ya se premió.');
    await tx.query('UPDATE aula_concurso_participaciones SET ganador = TRUE WHERE id = $1', [id]);
    // El artículo ganador pasa al recorrido normal: pares, revisión clínica y publicación.
    await tx.query('UPDATE aula_proyectos SET privado = FALSE, updated_at = $2 WHERE id = $1', [x.proyecto_id, now]);
    const gente = await many(tx, 'SELECT user_id FROM aula_concurso_personas WHERE concurso_id = $1', [x.concurso_id]);
    await notifyMany(tx, gente.map((g) => g.user_id), {
      type: 'concurso_resultado', title: 'Ya hay resultado del concurso', body: x.concurso, link: '/aula/concurso', dedupeKey: `concurso-resultado-${x.concurso_id}`, now,
    });
  });
}
