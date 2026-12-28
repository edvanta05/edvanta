/**
 * Edvanta Docs · plantillas de clase (CONTRATO.md, punto 4.8).
 *
 * Las integradas viven en el código (docs-contenido.js) y tienen id de
 * texto; las propias se guardan en aula_docs_plantillas con id numérico.
 * Solo llevan bloques de texto (encabezado, texto, destacado); en sus
 * textos, {{clase}} y {{curso}} se reemplazan al crear la clase.
 */
import { many, one } from './db.js';
import { badRequest, notFound, str } from './http.js';
import { readBlockData } from './blocks.js';
import { audit } from './audit.js';
import { aplicarPlantilla, PLANTILLAS_INTEGRADAS } from './docs-contenido.js';

const TIPOS = ['encabezado', 'texto', 'destacado'];
const MAX_BLOQUES = 80;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);

/** Valida los bloques de una plantilla. Devuelve [{ type, data }]. */
export function leerBloquesDePlantilla(value) {
  if (!Array.isArray(value) || value.length === 0) {
    throw badRequest('La plantilla necesita al menos un bloque.', { field: 'bloques' });
  }
  if (value.length > MAX_BLOQUES) {
    throw badRequest(`Una plantilla admite como máximo ${MAX_BLOQUES} bloques.`, { field: 'bloques' });
  }
  return value.map((b, indice) => {
    if (!TIPOS.includes(b?.type)) {
      throw badRequest(`Bloque ${indice + 1}: las plantillas solo llevan encabezados, texto y recuadros.`, { field: 'bloques', indice });
    }
    try {
      return { type: b.type, data: readBlockData(b.type, b.data).data };
    } catch (err) {
      if (err?.status === 400) throw badRequest(`Bloque ${indice + 1}: ${err.message}`, { field: 'bloques', indice });
      throw err;
    }
  });
}

function readPlantilla(body = {}, { partial = false } = {}) {
  const out = {};
  if (!partial || has(body, 'nombre')) out.nombre = str(body.nombre, 'nombre', 'El nombre de la plantilla', { max: 120 });
  if (!partial || has(body, 'descripcion')) out.descripcion = str(body.descripcion, 'descripcion', 'La descripción', { max: 500, optional: true });
  if (!partial || has(body, 'bloques')) out.bloques = leerBloquesDePlantilla(body.bloques);
  return out;
}

const integrada = (p) => ({ id: p.id, nombre: p.nombre, descripcion: p.descripcion, bloques: p.bloques, integrada: true });
const propia = (r) => ({ id: r.id, nombre: r.nombre, descripcion: r.descripcion || '', bloques: r.bloques || [], integrada: false });

export async function listarPlantillas(db) {
  const rows = await many(db, 'SELECT * FROM aula_docs_plantillas WHERE borrado_en IS NULL ORDER BY lower(nombre), id');
  return [...PLANTILLAS_INTEGRADAS.map(integrada), ...rows.map(propia)];
}

// Las integradas se validan una vez (son código, pero pasan por el mismo lector).
let integradasValidadas = null;
function integradas() {
  if (!integradasValidadas) {
    integradasValidadas = new Map(PLANTILLAS_INTEGRADAS.map((p) => [p.id, { ...p, bloques: leerBloquesDePlantilla(p.bloques) }]));
  }
  return integradasValidadas;
}

/**
 * La plantilla que se va a usar al crear clases, ya validada, o null si
 * no se pidió ninguna. Acepta el id de una integrada o el de una propia.
 */
export async function plantillaParaUsar(db, plantillaId) {
  if (plantillaId === undefined || plantillaId === null || plantillaId === '') return null;
  const builtin = integradas().get(String(plantillaId));
  if (builtin) return { id: builtin.id, nombre: builtin.nombre, bloques: builtin.bloques };
  const n = Number(plantillaId);
  if (!Number.isInteger(n) || n <= 0) throw badRequest('Esa plantilla no existe.', { field: 'plantillaId' });
  const r = await one(db, 'SELECT * FROM aula_docs_plantillas WHERE id = $1 AND borrado_en IS NULL', [n]);
  if (!r) throw badRequest('Esa plantilla no existe o fue borrada.', { field: 'plantillaId' });
  return { id: r.id, nombre: r.nombre, bloques: r.bloques || [] };
}

/** Bloques de la plantilla para una clase concreta. */
export const bloquesParaClase = (plantilla, { clase, curso }) => (plantilla ? aplicarPlantilla(plantilla.bloques, { clase, curso }) : []);

export async function crearPlantilla(db, body, { actor, ip }) {
  const input = readPlantilla(body);
  const r = await one(
    db,
    'INSERT INTO aula_docs_plantillas (nombre, descripcion, bloques, creado_por) VALUES ($1, $2, $3, $4) RETURNING *',
    [input.nombre, input.descripcion, JSON.stringify(input.bloques), actor.id],
  );
  await audit(db, {
    actor, ip, action: 'docs.plantilla', entityType: 'plantilla', entityId: r.id,
    summary: `Plantilla de clase «${r.nombre}» creada.`,
  });
  return propia(r);
}

async function cargarPropia(db, id) {
  if (integradas().has(String(id))) {
    throw badRequest('Las plantillas integradas no se editan. Crea una propia a partir de ella.');
  }
  const n = Number(id);
  const r = Number.isInteger(n) && n > 0
    ? await one(db, 'SELECT * FROM aula_docs_plantillas WHERE id = $1 AND borrado_en IS NULL', [n])
    : null;
  if (!r) throw notFound('No encontramos esa plantilla.');
  return r;
}

export async function actualizarPlantilla(db, id, body, { actor, ip }) {
  const actual = await cargarPropia(db, id);
  const input = readPlantilla(body, { partial: true });
  const r = await one(
    db,
    `UPDATE aula_docs_plantillas
        SET nombre = COALESCE($2, nombre),
            descripcion = CASE WHEN $3::boolean THEN $4 ELSE descripcion END,
            bloques = COALESCE($5::jsonb, bloques),
            actualizado_en = now()
      WHERE id = $1 RETURNING *`,
    [actual.id, input.nombre ?? null, has(input, 'descripcion'), input.descripcion ?? null,
      input.bloques ? JSON.stringify(input.bloques) : null],
  );
  await audit(db, {
    actor, ip, action: 'docs.plantilla', entityType: 'plantilla', entityId: r.id,
    summary: `Plantilla de clase «${r.nombre}» editada.`,
  });
  return propia(r);
}

export async function borrarPlantilla(db, id, { actor, ip }) {
  const actual = await cargarPropia(db, id);
  await db.query('UPDATE aula_docs_plantillas SET borrado_en = now() WHERE id = $1', [actual.id]);
  await audit(db, {
    actor, ip, action: 'docs.plantilla', entityType: 'plantilla', entityId: actual.id,
    summary: `Plantilla de clase «${actual.nombre}» borrada. Las clases ya creadas con ella no cambian.`,
  });
  return { ok: true };
}
