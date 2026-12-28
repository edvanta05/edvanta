/**
 * Edvanta Docs · importación masiva de cursos (CONTRATO.md, punto 4.7).
 *
 * Una fila por clase. Las filas del mismo `curso` forman un curso y las de
 * la misma `unidad`, una unidad, en el orden del archivo (sin importar
 * mayúsculas, tildes ni espacios de más). El navegador manda el archivo por
 * partes de hasta 50 cursos; cada curso se crea en su propia transacción:
 * si uno falla, los demás siguen y el error se informa con su fila.
 * Volver a mandar una parte no duplica nada: los cursos que ya existen
 * (mismo título) se informan como «existentes».
 */
import { many, one } from './db.js';
import { badRequest, bogotaYmd, normalizeEmail } from './http.js';
import { audit } from './audit.js';
import { createCourse, readCourse } from './courses.js';
import { soloAdmin } from './docs-acceso.js';
import { normalizarBusqueda, PRIORIDADES } from './docs-contenido.js';
import { plantillaParaUsar } from './docs-plantillas.js';
import { crearEstructura } from './docs-cursos.js';
import { registrarEvento } from './docs-clases.js';

const MAX_FILAS_REVISAR = 25000;
const MAX_FILAS_IMPORTAR = 5000;
const MAX_CURSOS_POR_PARTE = 50;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const limpio = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const clave = (v) => normalizarBusqueda(v);
const NIVELES = { basico: 'basico', intermedio: 'intermedio', avanzado: 'avanzado' };

/** AAAA-MM-DD o DD/MM/AAAA. null si no es una fecha real. */
function leerFecha(texto) {
  const t = limpio(texto);
  let a; let m; let d;
  let r = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (r) [, a, m, d] = r;
  else {
    r = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(t);
    if (!r) return null;
    [, d, m, a] = r;
  }
  const iso = `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const fecha = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(fecha.getTime()) || fecha.toISOString().slice(0, 10) !== iso ? null : iso;
}

const PRIORIDAD_TEXTO = { ...PRIORIDADES, 1: 1, 2: 2, 3: 3 };

/**
 * Agrupa y valida las filas. Devuelve los cursos con sus unidades, clases,
 * valores del curso y errores ({ fila, campo, mensaje }).
 */
async function agrupar(db, filasCrudas) {
  const filas = filasCrudas.map((f, i) => ({
    fila: Number.isInteger(f?.fila) ? f.fila : i + 2,
    curso: limpio(f?.curso),
    escuela: limpio(f?.escuela),
    nivel: limpio(f?.nivel),
    descripcion_corta: limpio(f?.descripcion_corta),
    unidad: limpio(f?.unidad),
    clase: limpio(f?.clase),
    subtitulo: limpio(f?.subtitulo),
    minutos: limpio(f?.minutos),
    redactor: limpio(f?.redactor),
    revisor: limpio(f?.revisor),
    fecha_limite: limpio(f?.fecha_limite),
    prioridad: limpio(f?.prioridad),
  }));

  // Correos de redactores y revisores: una sola consulta.
  const separar = (s) => s.split(/[;,]/).map((e) => normalizeEmail(e)).filter(Boolean);
  const correos = [...new Set(filas.flatMap((f) => [...separar(f.redactor), ...separar(f.revisor)]))];
  const equipo = new Map(correos.length ? (await many(
    db,
    `SELECT id, email, role, status FROM aula_users
      WHERE email = ANY($1::text[]) AND deleted_at IS NULL AND role IN ('redactor', 'admin')`,
    [correos],
  )).map((u) => [u.email, u]) : []);

  const cursos = new Map();
  const sinCurso = [];
  for (const f of filas) {
    const errores = [];
    const error = (campo, mensaje) => errores.push({ fila: f.fila, campo, mensaje });
    if (!f.curso) error('curso', 'Falta el curso.');
    if (!f.unidad) error('unidad', 'Falta la unidad.');
    if (!f.clase) error('clase', 'Falta la clase.');
    if (f.curso.length > 160) error('curso', 'El título del curso admite hasta 160 caracteres.');
    if (f.unidad.length > 160) error('unidad', 'El título de la unidad admite hasta 160 caracteres.');
    if (f.clase.length > 160) error('clase', 'El título de la clase admite hasta 160 caracteres.');
    if (f.subtitulo.length > 300) error('subtitulo', 'El subtítulo admite hasta 300 caracteres.');
    if (f.escuela.length > 80) error('escuela', 'La escuela admite hasta 80 caracteres.');
    if (f.descripcion_corta.length > 300) error('descripcion_corta', 'La descripción corta admite hasta 300 caracteres.');
    const nivel = f.nivel ? NIVELES[clave(f.nivel)] : null;
    if (f.nivel && !nivel) error('nivel', 'El nivel es básico, intermedio o avanzado.');
    let minutos = null;
    if (f.minutos) {
      minutos = Number(f.minutos.replace(',', '.'));
      if (!Number.isInteger(minutos) || minutos < 0 || minutos > 1440) error('minutos', 'Los minutos son un número entero entre 0 y 1440.');
    }
    const fecha = f.fecha_limite ? leerFecha(f.fecha_limite) : null;
    if (f.fecha_limite && !fecha) error('fecha_limite', 'La fecha límite va como AAAA-MM-DD (por ejemplo 2027-03-15).');
    const prioridad = f.prioridad ? PRIORIDAD_TEXTO[clave(f.prioridad)] : null;
    if (f.prioridad && !prioridad) error('prioridad', 'La prioridad es alta, media o baja.');
    const personas = (campo) => separar(f[campo]).map((correo) => {
      if (!EMAIL.test(correo)) {
        error(campo, `«${correo}» no es un correo válido.`);
        return null;
      }
      const u = equipo.get(correo);
      if (!u) {
        error(campo, `${correo} no es una cuenta del equipo de redacción. Créala primero en Equipo.`);
        return null;
      }
      if (u.status === 'suspended') {
        error(campo, `${correo} tiene la cuenta suspendida.`);
        return null;
      }
      return u.id;
    }).filter(Boolean);
    const redactores = personas('redactor');
    const revisores = personas('revisor');

    if (!f.curso) {
      sinCurso.push(...errores);
      continue;
    }
    const k = clave(f.curso);
    if (!cursos.has(k)) {
      cursos.set(k, {
        curso: f.curso, fila: f.fila, valores: {}, unidades: new Map(), redactores: new Set(), revisores: new Set(), errores: [],
      });
    }
    const c = cursos.get(k);
    // Lo que es del curso: la primera fila que lo trae manda; si otra trae algo distinto, es un error.
    const valor = (campo, v, fuente = f[campo]) => {
      if (v === null || v === undefined || v === '') return;
      if (c.valores[campo] === undefined) c.valores[campo] = { v, fila: f.fila };
      else if (c.valores[campo].v !== v) error(campo, `No coincide con la fila ${c.valores[campo].fila} del mismo curso («${fuente}»).`);
    };
    valor('escuela', f.escuela || null);
    valor('nivel', nivel);
    valor('descripcion_corta', f.descripcion_corta || null);
    valor('fecha_limite', fecha);
    valor('prioridad', prioridad);
    for (const id of redactores) c.redactores.add(id);
    for (const id of revisores) c.revisores.add(id);
    if (f.unidad && f.clase) {
      const ku = clave(f.unidad);
      if (!c.unidades.has(ku)) c.unidades.set(ku, { title: f.unidad, clases: new Map() });
      const u = c.unidades.get(ku);
      const kc = clave(f.clase);
      if (u.clases.has(kc)) error('clase', `Esta clase ya aparece en la fila ${u.clases.get(kc).fila} de la misma unidad.`);
      else u.clases.set(kc, { title: f.clase, subtitle: f.subtitulo || null, durationMinutes: minutos, fila: f.fila });
    }
    c.errores.push(...errores);
  }

  // ¿Ya existe un curso con ese título?
  const existentes = new Map();
  if (cursos.size) {
    const rows = await many(db, 'SELECT id, title FROM aula_courses WHERE deleted_at IS NULL');
    for (const r of rows) {
      const k = clave(r.title);
      if (cursos.has(k) && !existentes.has(k)) existentes.set(k, r.id);
    }
  }
  const lista = [...cursos.entries()].map(([k, c]) => {
    const unidades = [...c.unidades.values()].map((u) => ({ title: u.title, clases: [...u.clases.values()] }));
    return {
      ...c,
      unidades,
      totalClases: unidades.reduce((s, u) => s + u.clases.length, 0),
      existenteId: existentes.get(k) || null,
      estado: c.errores.length ? 'con_errores' : existentes.has(k) ? 'existente' : 'nuevo',
    };
  });
  return { cursos: lista, sinCurso };
}

function leerFilas(body, max) {
  const filas = body?.filas;
  if (!Array.isArray(filas) || !filas.length) throw badRequest('El archivo no trae filas para importar.', { field: 'filas' });
  if (filas.length > max) throw badRequest(`Manda como máximo ${max.toLocaleString('es-CO')} filas a la vez.`, { field: 'filas' });
  return filas;
}

/** POST /importar/revisar: qué se crearía, sin crear nada. */
export async function revisarImportacion(db, user, body = {}) {
  soloAdmin(user, 'La importación masiva la hace la administración.');
  const { cursos, sinCurso } = await agrupar(db, leerFilas(body, MAX_FILAS_REVISAR));
  const resultado = cursos.map((c) => ({
    curso: c.curso,
    courseId: c.existenteId,
    unidades: c.unidades.length,
    clases: c.totalClases,
    estado: c.estado,
    errores: c.errores,
  }));
  if (sinCurso.length) {
    resultado.push({ curso: '', courseId: null, unidades: 0, clases: 0, estado: 'con_errores', errores: sinCurso });
  }
  return {
    cursos: resultado,
    totales: {
      cursos: cursos.length,
      nuevos: cursos.filter((c) => c.estado === 'nuevo').length,
      existentes: cursos.filter((c) => c.estado === 'existente').length,
      unidades: cursos.reduce((s, c) => s + c.unidades.length, 0),
      clases: cursos.reduce((s, c) => s + c.totalClases, 0),
      conErrores: resultado.filter((c) => c.estado === 'con_errores').length,
    },
  };
}

/** POST /importar: crea los cursos nuevos de esta parte. */
export async function importarCursos(db, user, body = {}, { now = new Date(), ip = null } = {}) {
  soloAdmin(user, 'La importación masiva la hace la administración.');
  const b = body || {};
  const { cursos, sinCurso } = await agrupar(db, leerFilas(b, MAX_FILAS_IMPORTAR));
  if (cursos.length > MAX_CURSOS_POR_PARTE) {
    throw badRequest(`Manda como máximo ${MAX_CURSOS_POR_PARTE} cursos por parte.`, { field: 'filas' });
  }
  const plantilla = await plantillaParaUsar(db, b.plantillaId);

  // El lote: la primera parte lo crea; las siguientes mandan su id.
  let lote;
  if (b.loteId !== undefined && b.loteId !== null && b.loteId !== '') {
    lote = await one(db, 'SELECT id, nombre FROM aula_docs_lotes WHERE id = $1', [Number(b.loteId)]);
    if (!lote) throw badRequest('Ese lote de importación no existe.', { field: 'loteId' });
  } else {
    const nombre = limpio(b.nombreLote).slice(0, 120) || `Importación del ${bogotaYmd(now)}`;
    lote = await one(db, 'INSERT INTO aula_docs_lotes (nombre, creado_por, creado_en) VALUES ($1, $2, $3) RETURNING id, nombre', [nombre, user.id, now]);
  }

  const creados = [];
  const existentes = [];
  const errores = [...sinCurso.map((e) => ({ curso: '', ...e }))];
  const actor = { id: user.id, email: user.email };
  for (const c of cursos) {
    if (c.estado === 'con_errores') {
      errores.push(...c.errores.map((e) => ({ curso: c.curso, ...e })));
      continue;
    }
    if (c.estado === 'existente') {
      existentes.push({ curso: c.curso, courseId: c.existenteId });
      continue;
    }
    try {
      const courseId = await db.tx(async (tx) => {
        const input = readCourse({
          title: c.curso,
          category: c.valores.escuela?.v ?? null,
          level: c.valores.nivel?.v ?? null,
          shortDescription: c.valores.descripcion_corta?.v ?? null,
        });
        const curso = await createCourse(tx, input, { actor, ip, now });
        await crearEstructura(tx, { courseId: curso.id, courseTitle: curso.title, unidades: c.unidades, plantilla });
        await tx.query(
          `INSERT INTO aula_docs_cursos (course_id, prioridad, fecha_limite, lote_id, creado_en, actualizado_en)
           VALUES ($1, $2, $3, $4, $5, $5)
           ON CONFLICT (course_id) DO UPDATE SET prioridad = EXCLUDED.prioridad, fecha_limite = EXCLUDED.fecha_limite, lote_id = EXCLUDED.lote_id`,
          [curso.id, c.valores.prioridad?.v ?? 2, c.valores.fecha_limite?.v ?? null, lote.id, now],
        );
        const pares = [
          ...[...c.redactores].map((id) => ({ user_id: id, rol: 'redactor' })),
          ...[...c.revisores].map((id) => ({ user_id: id, rol: 'revisor' })),
        ];
        if (pares.length) {
          await tx.query(
            `INSERT INTO aula_docs_asignaciones (course_id, user_id, rol, asignado_por, asignado_en)
             SELECT $1, x.user_id, x.rol, $2, $3 FROM jsonb_to_recordset($4::jsonb) AS x(user_id bigint, rol text)
             ON CONFLICT DO NOTHING`,
            [curso.id, user.id, now, JSON.stringify(pares)],
          );
        }
        await registrarEvento(tx, { tipo: 'curso_importado', userId: user.id, courseId: curso.id, datos: { loteId: lote.id }, now });
        return curso.id;
      });
      creados.push({ curso: c.curso, courseId, unidades: c.unidades.length, clases: c.totalClases });
    } catch (err) {
      if (!err?.status || err.status >= 500) {
        console.error(JSON.stringify({ level: 'error', ns: 'aula', msg: 'Falló la importación de un curso en Docs', curso: c.curso, error: err?.message }));
      }
      errores.push({
        curso: c.curso,
        fila: c.fila,
        campo: err?.extra?.field || 'curso',
        mensaje: err?.status && err.status < 500 ? err.message : 'No pudimos crear este curso. Vuelve a intentarlo con esta parte del archivo.',
      });
    }
  }
  if (creados.length) {
    await audit(db, {
      actor, ip, action: 'docs.importar', entityType: 'lote', entityId: lote.id,
      summary: `Importación en el lote «${lote.nombre}»: ${creados.length} curso${creados.length === 1 ? '' : 's'} creado${creados.length === 1 ? '' : 's'} con ${creados.reduce((s, c) => s + c.clases, 0)} clases.`,
      after: { cursos: creados.map((c) => c.courseId), plantilla: plantilla?.id ?? null },
    });
  }
  return { lote: { id: lote.id, nombre: lote.nombre }, creados, existentes, errores };
}
