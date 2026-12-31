/**
 * ============================================================
 *  iniciativas.js — Edvanta en territorio
 *
 *  La comunidad también sale del aula: salidas de campo de atención
 *  farmacéutica, jornadas de revisión de medicamentos, apoyo a
 *  instituciones de difícil acceso, educación en salud, reducción de
 *  riesgos y daños, y encuentros. Cada línea es un proyecto con su acta,
 *  su plan y su estrategia de marketing (territorio/, portafolio EET).
 *
 *  DOS PIEZAS
 *   1. La lista de interés. Quien recibe un correo de su sala o de su
 *      grupo puede levantar la mano para una o varias líneas. El botón
 *      abre /api/correos/iniciativas?i=<id del envío>&t=<firma>: la página
 *      muestra las líneas y el texto que acepta, y solo el botón (POST)
 *      registra. Los filtros de seguridad del correo abren los enlaces
 *      solos, y una inscripción que nadie hizo no vale. Queda la
 *      evidencia (texto, versión, IP, navegador, envío): es un permiso
 *      para escribirle sobre ESA línea (Ley 1581 de 2012, art. 9).
 *   2. Las iniciativas reales, que abre administración. Nacen «en
 *      preparación» y nadie recibe su convocatoria hasta tener fecha,
 *      cupos, responsable (un químico farmacéutico) y municipio, o ser
 *      virtuales. La base de datos lo exige (CHECK de la migración 302;
 *      la 303 agrega la línea de reducción de daños).
 *
 *  REGLAS QUE NO SE NEGOCIAN
 *   · Ninguna fecha, cupo, aliado ni lugar se inventa: los correos
 *     muestran solo lo que está guardado.
 *   · Sin datos de pacientes en el aula, en los correos ni en la base: lo
 *     que deja una jornada se guarda en cifras (participantes,
 *     beneficiados).
 *   · La revisión de medicamentos no cambia tratamientos: identifica
 *     problemas y orienta; la decisión es del médico tratante.
 * ============================================================
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { many, one } from './db.js';
import { badRequest, date, int, notFound, oneOf, str } from './http.js';
import { sinDatosPersonales } from './comunidad.js';

export const PROGRAMA = Object.freeze({
  nombre: 'Edvanta en territorio',
  lema: 'La comunidad también sale del aula.',
});

/**
 * Las líneas. `quien` es a quién le sirve; `cuidado`, la regla que se dice
 * siempre (en la página de interés y en la convocatoria).
 */
export const LINEAS = Object.freeze({
  'salidas-de-campo': {
    nombre: 'Salidas de campo de atención farmacéutica',
    corto: 'Salidas de campo',
    resumen: 'Jornadas presenciales con comunidades: educación sobre el uso de los medicamentos, adherencia y orientación, con un químico farmacéutico al frente.',
    quien: 'Químicos farmacéuticos, regentes y estudiantes de los últimos semestres.',
    cuidado: 'Cada salida tiene un químico farmacéutico responsable. Los estudiantes participan acompañados.',
  },
  'revision-de-medicamentos': {
    nombre: 'Jornadas de revisión de medicamentos',
    corto: 'Revisión de medicamentos',
    resumen: 'Revisión de los medicamentos de personas mayores y polimedicadas en hogares geriátricos, fundaciones y asociaciones de pacientes: duplicidades, vencidos, almacenamiento y dudas de uso.',
    quien: 'Químicos farmacéuticos con tarjeta profesional; estudiantes como apoyo, siempre supervisados.',
    cuidado: 'No se cambian tratamientos: se identifican problemas y se orienta a la persona a su médico. Cada participante firma su consentimiento.',
  },
  'instituciones-de-dificil-acceso': {
    nombre: 'Apoyo a instituciones de difícil acceso',
    corto: 'Instituciones de difícil acceso',
    resumen: 'Acompañamiento a hospitales, puestos de salud y servicios farmacéuticos rurales o apartados: capacitación al personal, almacenamiento, cadena de frío, farmacovigilancia y procedimientos.',
    quien: 'Profesionales de calidad, servicio farmacéutico, farmacovigilancia y regulatorio. Gran parte se hace en línea.',
    cuidado: 'Se trabaja con lo que la institución pide y autoriza, y sin datos de sus pacientes.',
  },
  'educacion-en-salud': {
    nombre: 'Educación en salud en la comunidad',
    corto: 'Educación en salud',
    resumen: 'Charlas y talleres en colegios, juntas de acción comunal y empresas: uso prudente de antibióticos, automedicación, disposición de medicamentos vencidos y botiquín del hogar.',
    quien: 'Toda la comunidad: profesionales, técnicos y estudiantes.',
    cuidado: 'Los materiales los revisa un químico farmacéutico antes de cada jornada.',
  },
  'reduccion-de-danos': {
    nombre: 'Reducción de riesgos y daños',
    corto: 'Reducción de daños',
    resumen: 'Formación y jornadas para que farmacias y servicios farmacéuticos atiendan sin estigma a personas que usan sustancias psicoactivas: riesgos, interacciones con medicamentos, señales de alarma y rutas de atención.',
    quien: 'Químicos farmacéuticos, regentes, auxiliares de farmacia y estudiantes, con organizaciones sociales y de salud aliadas.',
    cuidado: 'Sin juicios y sin datos de nadie. No se entregan ni se analizan sustancias ni se reparten medicamentos: se forma, se orienta y se remite a los servicios de salud.',
  },
  encuentros: {
    nombre: 'Encuentros de la comunidad',
    corto: 'Encuentros',
    resumen: 'Encuentros presenciales y virtuales para conocerse, compartir experiencias de trabajo y armar los equipos de las próximas jornadas.',
    quien: 'Toda la comunidad de Edvanta.',
    cuidado: 'Sin costo para quien participa en las salas y los grupos.',
  },
});
export const CLAVES_DE_LINEA = Object.keys(LINEAS);

export const ESTADOS = Object.freeze({
  preparacion: 'En preparación',
  convocatoria: 'Convocatoria abierta',
  cerrada: 'Cupos cerrados',
  realizada: 'Realizada',
  cancelada: 'Cancelada',
});

/** El texto que acepta quien levanta la mano. Si cambia, cambia la versión. */
export const AUTORIZACION_INICIATIVAS = Object.freeze({
  version: 'iniciativas-edvanta-2026-12-v1',
  texto: 'Autorizo a Karla Hernández, responsable de Edvanta, a escribirme por correo electrónico las convocatorias de las líneas que marqué de Edvanta en territorio: fecha, lugar, cupos y requisitos de cada jornada. Puedo retirarme cuando quiera con el enlace que va en cada correo. Mis datos se tratan según la política de tratamiento de datos de edvanta.co.',
});

/* ── Enlace firmado ─────────────────────────────────────────── */

const PREFIJO = 'edvanta-iniciativas-v1:';
const LARGO_FIRMA = 32;
export const PLANTILLA_DE_PRUEBA = 'prueba-de-campana';

export function firmaDeIniciativas(id, secreto) {
  if (!secreto) throw new Error('Falta el secreto para firmar los enlaces de iniciativas (BAJAS_SECRET o JWT_SECRET).');
  return createHmac('sha256', String(secreto)).update(`${PREFIJO}${id}`).digest('base64url').slice(0, LARGO_FIRMA);
}

export function verificarFirmaDeIniciativas(id, firma, secreto) {
  if (!secreto || !/^\d{1,15}$/.test(String(id ?? '')) || typeof firma !== 'string' || firma.length !== LARGO_FIRMA) return false;
  const esperada = Buffer.from(firmaDeIniciativas(String(id), secreto));
  const dada = Buffer.from(firma);
  return esperada.length === dada.length && timingSafeEqual(esperada, dada);
}

/** `base` es la dirección pública de la API (API_URL): en edvanta.co, /api no responde. */
export function enlaceDeIniciativas(base, id, secreto, linea = null) {
  const raiz = String(base || 'https://edvanta.co').replace(/\/+$/, '');
  const una = linea && LINEAS[linea] ? `&l=${linea}` : '';
  return `${raiz}/api/correos/iniciativas?i=${id}&t=${firmaDeIniciativas(id, secreto)}${una}`;
}

/** Las líneas que llegan del formulario: solo las que existen, sin repetir. */
export function lineasValidas(valor) {
  const lista = Array.isArray(valor) ? valor : valor === undefined || valor === null ? [] : [valor];
  return [...new Set(lista.map(String).filter((l) => LINEAS[l]))];
}

/**
 * Registra el interés de quien recibió el envío `envioId` en `lineas`.
 * Si ya estaba y se había retirado, vuelve. Devuelve cuántas líneas quedaron.
 */
export async function registrarInteres(db, envioId, lineas, { ip = null, agente = null, ahora = new Date() } = {}) {
  const elegidas = lineasValidas(lineas);
  const envio = await one(db, 'SELECT id, correo, plantilla, clave FROM embudo_correos WHERE id = $1', [envioId]);
  if (!envio) return { ok: false };
  if (!elegidas.length) return { ok: false, sinLineas: true };
  if (envio.plantilla === PLANTILLA_DE_PRUEBA) return { ok: true, prueba: true, lineas: elegidas };
  const correo = String(envio.correo).trim().toLowerCase();
  const usuario = await one(db, 'SELECT id FROM aula_users WHERE lower(email) = $1 AND deleted_at IS NULL', [correo]);
  const evidencia = JSON.stringify({
    texto: AUTORIZACION_INICIATIVAS.texto,
    version: AUTORIZACION_INICIATIVAS.version,
    ip: ip ? String(ip).slice(0, 64) : null,
    agente: agente ? String(agente).slice(0, 300) : null,
    envio: { plantilla: envio.plantilla, clave: envio.clave },
  });
  for (const linea of elegidas) {
    await db.query(
      `INSERT INTO aula_iniciativas_interes (correo, linea, origen, envio_id, user_id, evidencia, created_at)
       VALUES ($1, $2, 'correo', $3, $4, $5, $6)
       ON CONFLICT (correo, linea) DO UPDATE
         SET retirado_at = NULL, evidencia = EXCLUDED.evidencia, envio_id = EXCLUDED.envio_id, created_at = EXCLUDED.created_at`,
      [correo, linea, envio.id, usuario?.id ?? null, evidencia, ahora],
    );
  }
  return { ok: true, lineas: elegidas };
}

/* ── Iniciativas (administración) ───────────────────────────── */

const vista = (r) => ({
  id: Number(r.id),
  linea: r.linea,
  lineaNombre: LINEAS[r.linea]?.nombre || r.linea,
  titulo: r.titulo,
  descripcion: r.descripcion,
  modalidad: r.modalidad,
  lugar: r.lugar || '',
  municipio: r.municipio || '',
  departamento: r.departamento || '',
  iniciaEl: r.inicia_at,
  horas: r.horas === null || r.horas === undefined ? null : Number(r.horas),
  cupos: r.cupos,
  requisitos: r.requisitos || '',
  aliado: r.aliado || '',
  responsable: r.responsable || '',
  estado: r.estado,
  estadoNombre: ESTADOS[r.estado],
  convocadaEl: r.convocada_at,
  participantes: r.participantes,
  beneficiados: r.beneficiados,
  avisados: r.avisados ?? 0,
  clics: r.clics ?? 0,
});

const SIGUIENTE = {
  preparacion: ['convocatoria', 'cancelada'],
  convocatoria: ['cerrada', 'cancelada'],
  cerrada: ['convocatoria', 'realizada', 'cancelada'],
  realizada: [],
  cancelada: [],
};

const texto = (datos, k, label, opciones) => {
  const v = str(datos[k], k, label, opciones);
  return v === null ? null : sinDatosPersonales(v, k);
};

function leerIniciativa(datos = {}) {
  const modalidad = oneOf(datos.modalidad ?? 'presencial', 'modalidad', 'La modalidad', ['presencial', 'virtual']);
  const horas = datos.horas === undefined || datos.horas === null || datos.horas === '' ? null : Number(datos.horas);
  if (horas !== null && (!Number.isFinite(horas) || horas <= 0 || horas > 72)) throw badRequest('Las horas deben estar entre 0,5 y 72.', { field: 'horas' });
  return {
    linea: oneOf(datos.linea, 'linea', 'La línea', CLAVES_DE_LINEA),
    titulo: texto(datos, 'titulo', 'El título', { min: 5, max: 140 }),
    descripcion: texto(datos, 'descripcion', 'La descripción', { min: 20, max: 1200 }),
    modalidad,
    lugar: texto(datos, 'lugar', 'El lugar', { max: 160, optional: true }),
    municipio: texto(datos, 'municipio', 'El municipio', { max: 80, optional: true }),
    departamento: texto(datos, 'departamento', 'El departamento', { max: 80, optional: true }),
    inicia_at: date(datos.iniciaEl, 'iniciaEl', 'La fecha y hora de inicio', { optional: true }),
    horas,
    cupos: int(datos.cupos, 'cupos', 'Los cupos', { min: 1, max: 500, optional: true }),
    requisitos: texto(datos, 'requisitos', 'Los requisitos', { max: 600, optional: true }),
    aliado: texto(datos, 'aliado', 'La institución aliada', { max: 160, optional: true }),
    responsable: texto(datos, 'responsable', 'El químico farmacéutico responsable', { max: 120, optional: true }),
  };
}

/** Lo que falta para poder convocar, en palabras. */
export function faltaParaConvocar(i, now = new Date()) {
  const falta = [];
  if (!i.inicia_at) falta.push('la fecha y hora');
  else if (new Date(i.inicia_at) <= now) falta.push('una fecha futura');
  if (!i.cupos) falta.push('los cupos');
  if (!i.responsable) falta.push('el químico farmacéutico responsable');
  if (i.modalidad !== 'virtual' && !i.municipio) falta.push('el municipio');
  return falta;
}

export async function listarIniciativas(db) {
  const filas = await many(db, `
    SELECT i.*,
           (SELECT count(*)::int FROM embudo_correos e WHERE e.plantilla = 'iniciativa-convocatoria' AND e.clave = i.id::text AND e.enviado) AS avisados,
           (SELECT count(DISTINCT e.id)::int FROM embudo_correos e JOIN crm_correo_eventos ev ON ev.resend_id = e.resend_id AND ev.tipo = 'clic'
             WHERE e.plantilla = 'iniciativa-convocatoria' AND e.clave = i.id::text) AS clics
      FROM aula_iniciativas i
     ORDER BY array_position(ARRAY['convocatoria', 'preparacion', 'cerrada', 'realizada', 'cancelada'], i.estado), i.inicia_at NULLS LAST, i.id DESC
     LIMIT 200`);
  return filas.map(vista);
}

/** Cuántas personas levantaron la mano en cada línea (sin nombres). */
export async function resumenDeInteres(db) {
  // Quien se dio de baja después de levantar la mano ya no cuenta.
  const filas = await many(db, `
    SELECT linea, count(*)::int AS activos,
           count(*) FILTER (WHERE created_at >= NOW() - interval '30 days')::int AS nuevos30
      FROM aula_iniciativas_interes x
     WHERE retirado_at IS NULL
       AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = x.correo
                        AND (b.created_at >= x.created_at OR b.origen IN ('rebote', 'queja')))
     GROUP BY linea`);
  const por = new Map(filas.map((f) => [f.linea, f]));
  return CLAVES_DE_LINEA.map((linea) => ({
    linea, nombre: LINEAS[linea].nombre, activos: por.get(linea)?.activos || 0, nuevos30: por.get(linea)?.nuevos30 || 0,
  }));
}

export async function crearIniciativa(db, user, datos, now = new Date()) {
  const d = leerIniciativa(datos);
  const r = await one(db, `
    INSERT INTO aula_iniciativas (linea, titulo, descripcion, modalidad, lugar, municipio, departamento, inicia_at, horas, cupos,
                                  requisitos, aliado, responsable, created_by, created_at, updated_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $15) RETURNING id`,
  [d.linea, d.titulo, d.descripcion, d.modalidad, d.lugar, d.municipio, d.departamento, d.inicia_at, d.horas, d.cupos,
    d.requisitos, d.aliado, d.responsable, user?.id ?? null, now]);
  return { id: Number(r.id) };
}

export async function editarIniciativa(db, iniciativaId, datos, now = new Date()) {
  const actual = await one(db, 'SELECT * FROM aula_iniciativas WHERE id = $1', [iniciativaId]);
  if (!actual) throw notFound('Esa iniciativa no existe.');
  if (['realizada', 'cancelada'].includes(actual.estado)) throw badRequest('Una iniciativa realizada o cancelada ya no se edita.');
  const d = leerIniciativa(datos);
  if (actual.estado !== 'preparacion') {
    // Ya hay gente avisada: lo que decidió su respuesta no puede quedar a medias.
    // Solo que no falte nada: una jornada ya pasada se puede corregir.
    const falta = faltaParaConvocar(d, new Date(0));
    if (falta.length) throw badRequest(`Esta iniciativa ya se convocó: no puede quedar sin ${falta.join(', ')}.`);
  }
  await db.query(`
    UPDATE aula_iniciativas SET linea = $2, titulo = $3, descripcion = $4, modalidad = $5, lugar = $6, municipio = $7, departamento = $8,
           inicia_at = $9, horas = $10, cupos = $11, requisitos = $12, aliado = $13, responsable = $14, updated_at = $15
     WHERE id = $1`,
  [iniciativaId, d.linea, d.titulo, d.descripcion, d.modalidad, d.lugar, d.municipio, d.departamento, d.inicia_at, d.horas, d.cupos,
    d.requisitos, d.aliado, d.responsable, now]);
}

/**
 * Cambia el estado. Convocar exige los datos completos y una fecha futura:
 * desde ese momento el envío automático avisa a quienes levantaron la mano
 * en su línea. «Realizada» guarda las cifras de lo que dejó.
 */
export async function cambiarEstadoDeIniciativa(db, iniciativaId, datos = {}, now = new Date()) {
  const actual = await one(db, 'SELECT * FROM aula_iniciativas WHERE id = $1', [iniciativaId]);
  if (!actual) throw notFound('Esa iniciativa no existe.');
  const estado = oneOf(datos.estado, 'estado', 'El estado', Object.keys(ESTADOS));
  if (!SIGUIENTE[actual.estado].includes(estado)) {
    throw badRequest(`Una iniciativa ${ESTADOS[actual.estado].toLowerCase()} no puede pasar a «${ESTADOS[estado].toLowerCase()}».`);
  }
  if (estado === 'convocatoria') {
    const falta = faltaParaConvocar(actual, now);
    if (falta.length) throw badRequest(`Para convocar falta ${falta.join(', ')}.`);
  }
  let participantes = actual.participantes;
  let beneficiados = actual.beneficiados;
  if (estado === 'realizada') {
    participantes = int(datos.participantes, 'participantes', 'Cuántas personas de la comunidad participaron', { min: 0, max: 5000 });
    beneficiados = int(datos.beneficiados, 'beneficiados', 'Cuántas personas se beneficiaron', { min: 0, max: 100000 });
  }
  await db.query(
    `UPDATE aula_iniciativas SET estado = $2, convocada_at = COALESCE(convocada_at, $3), participantes = $4, beneficiados = $5, updated_at = $6
      WHERE id = $1`,
    [iniciativaId, estado, estado === 'convocatoria' ? now : null, participantes, beneficiados, now],
  );
}

/** El impacto acumulado, para el informe (solo cifras). */
export async function impacto(db) {
  return one(db, `
    SELECT count(*) FILTER (WHERE estado = 'realizada')::int AS realizadas,
           COALESCE(sum(participantes) FILTER (WHERE estado = 'realizada'), 0)::int AS participantes,
           COALESCE(sum(beneficiados) FILTER (WHERE estado = 'realizada'), 0)::int AS beneficiados,
           COALESCE(sum(horas * participantes) FILTER (WHERE estado = 'realizada'), 0)::float AS horas_voluntarias
      FROM aula_iniciativas`);
}

export async function iniciativasParaAdmin(db) {
  const [iniciativas, interes, total] = await Promise.all([listarIniciativas(db), resumenDeInteres(db), impacto(db)]);
  return {
    iniciativas,
    interes,
    impacto: {
      realizadas: total.realizadas, participantes: total.participantes, beneficiados: total.beneficiados,
      horasVoluntarias: Math.round(Number(total.horas_voluntarias) || 0),
    },
    lineas: CLAVES_DE_LINEA.map((clave) => ({ clave, ...LINEAS[clave] })),
    estados: ESTADOS,
  };
}
