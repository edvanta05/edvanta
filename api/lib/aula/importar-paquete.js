/**
 * Importar un curso completo desde un paquete (JSON + archivos ya subidos).
 *
 * Sirve para cargar en el aula un curso escrito fuera del panel, sin que
 * su contenido pase por el repositorio: el paquete llega desde el panel
 * de administración, con la sesión de quien administra. Pensado para los
 * cursos privados de empresa, cuyo material es de la empresa.
 *
 * Todo ocurre en una transacción: si una clase, un quiz o un archivo no
 * cumple, no queda nada a medias y el error dice en qué unidad y clase
 * está. El curso queda en borrador; sus quizzes, foros y actividades
 * quedan publicados para que aparezcan en cuanto se publique el curso.
 *
 * Formato del paquete: docs/aula/IMPORTAR-PAQUETE.md.
 */
import { AulaError, badRequest, id as idField } from './http.js';
import { many, one } from './db.js';
import { createCourse, readCourse } from './courses.js';
import { createCompany, readCompany } from './org.js';
import {
  createBlock, createLesson, createModule, readBlockInput, readLesson, readModule,
} from './structure.js';
import {
  createActivity, createForum, createQuiz, publishActivity, publishForum, publishQuiz,
  readActivity, readForum, readQuiz, updateAcademicConfig,
} from './authoring.js';
import { audit } from './audit.js';

export const FORMATO_PAQUETE = 'edvanta-paquete-curso';
export const VERSION_PAQUETE = 1;

const LIMITES = { unidades: 30, clases: 40, bloques: 40, archivos: 120, foros: 4, actividades: 5 };
// Bloques que llevan un archivo en data.fileId.
const CON_ARCHIVO = new Set(['pdf', 'presentacion', 'imagen', 'infografia', 'video', 'audio']);
// Estos también pueden venir de un enlace (data.source = 'enlace').
const POR_ENLACE = new Set(['video', 'presentacion']);

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
const lista = (v) => (Array.isArray(v) ? v : []);
const CLAVE = /^[a-z0-9][a-z0-9-]{0,79}$/;

function enLimite(items, max, que, donde) {
  if (items.length > max) throw badRequest(`${donde}: hay ${items.length} ${que}; el máximo es ${max}.`);
  return items;
}

/** Une el lugar del paquete al mensaje de error, para encontrarlo rápido. */
function conLugar(err, donde) {
  if (err instanceof AulaError) {
    return new AulaError(err.status, err.code, `${donde}: ${err.message}`, { ...err.extra, lugar: donde });
  }
  return err;
}

async function enLugar(donde, fn) {
  try {
    return await fn();
  } catch (err) {
    throw conLugar(err, donde);
  }
}

/**
 * Revisa la forma del paquete sin tocar la base: formato, versión,
 * claves de archivo y que cada archivo usado esté declarado.
 */
export function leerPaquete(entrada) {
  const p = obj(entrada);
  if (!p) throw badRequest('El paquete no es un objeto JSON.');
  if (p.formato !== FORMATO_PAQUETE) {
    throw badRequest(`Este archivo no es un paquete de curso de Edvanta (falta "formato": "${FORMATO_PAQUETE}").`);
  }
  if (p.version !== VERSION_PAQUETE) {
    throw badRequest(`El paquete usa la versión ${p.version}; este panel lee la versión ${VERSION_PAQUETE}.`);
  }
  if (!obj(p.curso)) throw badRequest('El paquete no trae los datos del curso ("curso").');

  const archivos = enLimite(lista(p.archivos), LIMITES.archivos, 'archivos', 'Archivos');
  const claves = new Set();
  for (const [i, a] of archivos.entries()) {
    const x = obj(a) || {};
    if (!CLAVE.test(String(x.clave || ''))) {
      throw badRequest(`El archivo ${i + 1} necesita una clave en minúsculas, números y guiones.`);
    }
    if (claves.has(x.clave)) throw badRequest(`La clave de archivo «${x.clave}» está repetida.`);
    claves.add(x.clave);
  }

  const unidades = enLimite(lista(p.unidades), LIMITES.unidades, 'unidades', 'El paquete');
  if (!unidades.length) throw badRequest('El paquete no trae unidades.');
  const usados = new Set();
  unidades.forEach((u, ui) => {
    const donde = `Unidad ${ui + 1}`;
    const unidad = obj(u);
    if (!unidad) throw badRequest(`${donde}: no tiene un formato válido.`);
    const clases = enLimite(lista(unidad.clases), LIMITES.clases, 'clases', donde);
    if (!clases.length) throw badRequest(`${donde}: no trae clases.`);
    clases.forEach((c, ci) => {
      const lugar = `${donde}, clase ${ci + 1}`;
      const clase = obj(c);
      if (!clase) throw badRequest(`${lugar}: no tiene un formato válido.`);
      const bloques = enLimite(lista(clase.bloques), LIMITES.bloques, 'bloques', lugar);
      if (!bloques.length) throw badRequest(`${lugar}: no trae bloques.`);
      bloques.forEach((b, bi) => {
        const bloque = obj(b) || {};
        // «Archivos descargables»: cada elemento nombra su archivo en items[].archivo.
        if (bloque.type === 'archivos') {
          if (bloque.archivo !== undefined) throw badRequest(`${lugar}, bloque ${bi + 1}: en «archivos» cada elemento de data.items lleva su "archivo".`);
          for (const [ii, it] of lista(obj(bloque.data)?.items).entries()) {
            const k = obj(it)?.archivo;
            if (k === undefined) continue;
            if (!claves.has(k)) throw badRequest(`${lugar}, bloque ${bi + 1}, archivo ${ii + 1}: «${k}» no está en la lista "archivos".`);
            usados.add(k);
          }
          return;
        }
        const pideArchivo = CON_ARCHIVO.has(bloque.type) && !(POR_ENLACE.has(bloque.type) && obj(bloque.data)?.source === 'enlace');
        if (bloque.archivo === undefined) {
          if (pideArchivo) throw badRequest(`${lugar}, bloque ${bi + 1}: indica en "archivo" la clave del archivo.`);
          return;
        }
        if (!pideArchivo) {
          throw badRequest(`${lugar}, bloque ${bi + 1}: este bloque de tipo «${bloque.type}» no lleva archivo.`);
        }
        if (!claves.has(bloque.archivo)) {
          throw badRequest(`${lugar}, bloque ${bi + 1}: el archivo «${bloque.archivo}» no está en la lista "archivos".`);
        }
        usados.add(bloque.archivo);
      });
    });
    enLimite(lista(unidad.foros), LIMITES.foros, 'foros', donde);
    enLimite(lista(unidad.actividades), LIMITES.actividades, 'actividades', donde);
  });

  return {
    paquete: p,
    // «opcional»: si no se sube, los bloques que lo usan no se crean (una
    // imagen que todavía se está haciendo no frena la importación).
    archivos: archivos.map((a) => ({
      clave: a.clave, nombre: String(a.nombre || a.clave), usado: usados.has(a.clave), opcional: a.opcional === true,
    })),
  };
}

/** Lee el mapa clave → id de archivo que manda el panel. */
export function leerArchivos(entrada, declarados) {
  const mapa = obj(entrada) || {};
  const out = new Map();
  for (const a of declarados) {
    if (mapa[a.clave] === undefined || mapa[a.clave] === null || mapa[a.clave] === '') {
      if (a.usado && !a.opcional) throw badRequest(`Falta subir el archivo «${a.nombre}».`, { field: `archivos.${a.clave}` });
      continue;
    }
    out.set(a.clave, idField(mapa[a.clave], `archivos.${a.clave}`, `El archivo «${a.nombre}»`));
  }
  return out;
}

// «Pharmarket AI S.A.S.» → «pharmarket ai»: sin tildes, signos ni sufijo legal.
const SUFIJO_LEGAL = /\s+(s\s?a\s?s|s\s?a|ltda|limitada|e\s?u|sas|sa)$/;
export function nombreBaseDeEmpresa(nombre) {
  let s = String(nombre || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  while (SUFIJO_LEGAL.test(s)) s = s.replace(SUFIJO_LEGAL, '').trim();
  return s;
}
// Una es la otra con más palabras al final: «pharmarket» y «pharmarket ai».
const mismoNombre = (a, b) => Boolean(a && b) && (a === b || a.startsWith(`${b} `) || b.startsWith(`${a} `));

/**
 * La empresa de un paquete sin companyId. Antes de crear una ficha nueva
 * busca la que ya existe, porque una segunda ficha deja al equipo en una y
 * al curso en otra («Tu cuenta está registrada en otra empresa»):
 *   1. el mismo nombre;
 *   2. la empresa que ya abre uno de los dominios del paquete;
 *   3. una sola empresa con el mismo nombre sin el sufijo legal
 *      («Pharmarket» es «Pharmarket AI S.A.S.»).
 */
async function empresaDelPaquete(tx, paquete, companyId, ctx) {
  if (companyId) return companyId;
  const datos = obj(paquete.empresa) || {};
  const nombre = String(datos.nombre || '').trim();
  if (!nombre) throw badRequest('Elige la empresa de esta capacitación privada.', { field: 'companyId' });
  const existe = await one(
    tx,
    'SELECT id FROM aula_companies WHERE lower(btrim(name)) = lower(btrim($1)) AND deleted_at IS NULL',
    [nombre],
  );
  if (existe) return existe.id;

  const dominios = (Array.isArray(datos.dominios) ? datos.dominios : [])
    .map((d) => String(d || '').trim().toLowerCase().replace(/^@/, ''))
    .filter(Boolean);
  if (dominios.length) {
    const porDominio = await many(
      tx,
      'SELECT id FROM aula_companies WHERE deleted_at IS NULL AND email_domains && $1::text[] ORDER BY id',
      [dominios],
    );
    if (porDominio.length === 1) return porDominio[0].id;
  }

  const base = nombreBaseDeEmpresa(nombre);
  const parecidas = (await many(tx, 'SELECT id, name FROM aula_companies WHERE deleted_at IS NULL ORDER BY id', []))
    .filter((c) => mismoNombre(nombreBaseDeEmpresa(c.name), base));
  if (parecidas.length === 1) return parecidas[0].id;

  const creada = await createCompany(tx, readCompany({ name: nombre }), ctx);
  return creada.id;
}

export function datosConArchivo(bloque, ids) {
  const data = { ...(obj(bloque.data) || {}) };
  if (bloque.archivo !== undefined) data.fileId = ids.get(bloque.archivo);
  if (bloque.type === 'archivos') {
    // Los opcionales que no se subieron se quedan por fuera de la lista.
    data.items = lista(data.items).map((it) => {
      const { archivo, ...resto } = obj(it) || {};
      if (archivo === undefined) return resto;
      return ids.has(archivo) ? { ...resto, fileId: ids.get(archivo) } : null;
    }).filter(Boolean);
  }
  return data;
}

/**
 * Crea el curso del paquete. `archivos` es el mapa clave → id de los
 * archivos que el panel ya subió con propósito «contenido».
 * Devuelve el curso y un resumen de lo creado.
 */
export async function importarPaquete(db, entrada, { archivos: mapaArchivos, companyId = null } = {}, { actor, ip, now = new Date() }) {
  const { paquete, archivos: declarados } = leerPaquete(entrada);
  const ids = leerArchivos(mapaArchivos, declarados);
  const ctx = { actor, ip, now };
  const resumen = { unidades: 0, clases: 0, bloques: 0, quizzes: 0, foros: 0, actividades: 0, archivos: ids.size, omitidos: 0 };

  return db.tx(async (tx) => {
    const datosCurso = await enLugar('Curso', async () => {
      // La empresa sale del panel (companyId) o del paquete (empresa.nombre).
      const empresa = paquete.curso.kind === 'empresa'
        ? await empresaDelPaquete(tx, paquete, companyId ? idField(companyId, 'companyId', 'La empresa') : null, ctx)
        : null;
      return readCourse({ ...paquete.curso, companyId: empresa });
    });
    const curso = await enLugar('Curso', () => createCourse(tx, datosCurso, ctx));

    for (const [ui, unidad] of paquete.unidades.entries()) {
      const donde = `Unidad ${ui + 1}`;
      const modulo = await enLugar(donde, () => createModule(tx, curso.id, readModule({ title: unidad.title, description: unidad.description })));
      resumen.unidades += 1;

      for (const [ci, clase] of unidad.clases.entries()) {
        const lugar = `${donde}, clase ${ci + 1}`;
        const leccion = await enLugar(lugar, () => createLesson(tx, modulo.id, readLesson({
          title: clase.title,
          subtitle: clase.subtitle,
          isRequired: clase.isRequired ?? true,
          durationMinutes: clase.durationMinutes,
          minSeconds: clase.minSeconds,
        })));
        resumen.clases += 1;
        for (const [bi, bloque] of clase.bloques.entries()) {
          // Archivo opcional que no se subió: el bloque se deja por fuera.
          if (bloque.archivo !== undefined && !ids.has(bloque.archivo)) {
            resumen.omitidos += 1;
            continue;
          }
          if (bloque.type === 'archivos' && !datosConArchivo(bloque, ids).items.length) {
            resumen.omitidos += 1;
            continue;
          }
          await enLugar(`${lugar}, bloque ${bi + 1}`, () => createBlock(tx, leccion.id, readBlockInput({
            type: bloque.type,
            data: datosConArchivo(bloque, ids),
            allowDownload: bloque.allowDownload ?? false,
          })));
          resumen.bloques += 1;
        }
      }

      if (obj(unidad.quiz)) {
        const creado = await enLugar(`${donde}, quiz`, () => createQuiz(tx, actor, curso.id, readQuiz({ ...unidad.quiz, moduleId: modulo.id }), ctx));
        await enLugar(`${donde}, quiz`, () => publishQuiz(tx, actor, creado.quiz.id, ctx));
        resumen.quizzes += 1;
      }
      for (const [fi, foro] of lista(unidad.foros).entries()) {
        const creado = await enLugar(`${donde}, foro ${fi + 1}`, () => createForum(tx, actor, curso.id, readForum({ ...foro, moduleId: modulo.id }), ctx));
        await enLugar(`${donde}, foro ${fi + 1}`, () => publishForum(tx, actor, creado.forum.id, ctx));
        resumen.foros += 1;
      }
      for (const [ai, actividad] of lista(unidad.actividades).entries()) {
        const creado = await enLugar(`${donde}, actividad ${ai + 1}`, () => createActivity(tx, actor, curso.id, readActivity({ ...actividad, moduleId: modulo.id }), ctx));
        await enLugar(`${donde}, actividad ${ai + 1}`, () => publishActivity(tx, actor, creado.activity.id, ctx));
        resumen.actividades += 1;
      }
    }

    if (obj(paquete.calificacion)) {
      await enLugar('Calificación', () => updateAcademicConfig(tx, actor, curso.id, paquete.calificacion, ctx));
    }

    await audit(tx, {
      actor, ip, action: 'curso.importar', entityType: 'curso', entityId: curso.id, courseId: curso.id,
      companyId: datosCurso.companyId || null,
      summary: `Curso «${curso.title}» importado desde un paquete: ${resumen.unidades} unidades, ${resumen.clases} clases, `
        + `${resumen.quizzes} quizzes, ${resumen.foros} foros y ${resumen.actividades} actividades`
        + `${resumen.omitidos ? ` (${resumen.omitidos} bloques sin su archivo opcional)` : ''}.`,
      after: resumen,
    });
    return { course: curso, resumen };
  });
}
