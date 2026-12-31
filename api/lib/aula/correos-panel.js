/**
 * ============================================================
 *  correos-panel.js — Correos automáticos y campañas desde el panel
 *
 *  AUTOMÁTICOS. Cada envío tiene su interruptor en correos_automaticos.
 *  Todos nacen apagados. Si el servidor trae la variable de entorno del
 *  envío (simular, enviar o apagado), manda la variable y el panel lo dice.
 *
 *  CAMPAÑAS. Se escriben en el panel y salen solo cuando administración
 *  confirma, a quien autorizó novedades de Edvanta y no se dio de baja
 *  (crm_contactos.apto, más la lista de bajas al momento de enviar). Una
 *  lista cargada a mano no da permiso: esas personas no están aquí.
 *
 *  Salen por tandas, de 8:00 a 20:00 en Bogotá, con tope por hora y por
 *  día, y una persona no recibe dos campañas en 48 horas. Si hay dos quejas
 *  o demasiados rebotes, la campaña se pausa sola.
 * ============================================================
 */
import { many, one } from './db.js';
import { badRequest, conflict, notFound } from './http.js';
import { boton, cartaCorreo, conUtm, esc, parrafo, saludo } from './correo-diseno.js';
import { armarCorreo } from './correos-embudo.js';
import { enlaceDeBaja, secretoDeBajas } from './bajas.js';
import { enlaceDeIniciativas } from './iniciativas.js';
import { PORTADAS_DE_CORREO } from './correo-portadas.js';
import { correrClaseSemanal } from './correo-clases.js';
import { audienciaDeOpiniones, correrOpiniones, datosDeOpinion } from './correo-opiniones.js';
import { audienciaDeInstituciones, correoDeInstituciones, correrCampanaInstituciones } from './campana-instituciones.js';
import { correrCorreosEquipo, datosDelEquipo } from './correos-equipo.js';
import { audienciaDePerfil, correrCorreosPerfil, ejemploDePerfil } from './correos-perfil.js';
import { HORARIO_DE_ENVIO, horaEnBogota, inicioDelDiaEnBogota, modoDeCampana, primerNombre } from './campana-gestion-calidad.js';
import { audienciaDeConvocatorias, correoBienvenidaSala, correoConvocatoria, correrCicloSalas, correrConvocatorias } from './correos-salas.js';

export const PLANTILLA_CAMPANA = 'campana-panel';
const PRUEBA = 'prueba-de-campana';
export const RITMO = Object.freeze({ porHora: 40, porDia: 150, descansoHoras: 48 });
const FRENO = Object.freeze({ quejas: 2, minimo: 20, rebotes: 0.05 });

/* ── Automáticos ────────────────────────────────────────────── */

/**
 * En la prueba, «Quiero participar» se firma con el mismo envío de prueba
 * que la baja: muestra la página completa sin registrar nada.
 */
function interesDePrueba(siteUrl, bajaUrl) {
  const id = /[?&]i=(\d+)/.exec(String(bajaUrl || ''))?.[1];
  const secreto = secretoDeBajas();
  return id && secreto ? enlaceDeIniciativas(process.env.API_URL || siteUrl, id, secreto) : null;
}

export const AUTOMATICOS = Object.freeze({
  'opinion-curso': {
    nombre: 'Pedir la calificación del curso', cuenta: 'opiniones', variable: 'CORREO_OPINION_CURSO', correr: correrOpiniones,
    aQuien: 'A quien terminó un curso, o va por la mitad y lleva una semana sin entrar. Un solo correo por curso.',
    contar: async (db, now) => (await audienciaDeOpiniones(db, { now, tope: 5000 })).length,
    ejemplo: (siteUrl, nombre, bajaUrl) => armarCorreo('opinion-curso', {
      ...datosDeOpinion({ first_name: nombre, title: 'Curso de Farmacoterapia de la Diabetes', completed_at: true, slug: 'curso-de-farmacoterapia-de-la-diabetes' }, siteUrl),
      bajaUrl,
    }),
  },
  'clase-semana': {
    nombre: 'La clase de la semana', cuenta: 'claseSemanal', variable: 'CORREO_CLASE_SEMANAL', correr: correrClaseSemanal,
    aQuien: 'A quien está inscrito en un curso: una clase por semana.',
    contar: async (db, now, siteUrl, secreto) => (await correrClaseSemanal(db, null, { modo: 'simular', now, siteUrl, secreto, tope: 5000 })).personas,
    ejemplo: null,
  },
  'campana-instituciones': {
    nombre: 'Seguimiento a instituciones', cuenta: 'instituciones', variable: 'CAMPANA_INSTITUCIONES', correr: correrCampanaInstituciones,
    aQuien: 'A quien pidió información para su equipo y aceptó novedades, una semana después, si aún no le has respondido.',
    contar: async (db, now) => (await audienciaDeInstituciones(db, { now, tope: 5000 })).length,
    ejemplo: (siteUrl, nombre, bajaUrl) => correoDeInstituciones({ nombre }, { siteUrl, bajaUrl }),
  },
  'correos-perfil': {
    nombre: 'Completar el perfil profesional', cuenta: 'perfiles', variable: 'CORREOS_PERFIL', correr: correrCorreosPerfil,
    aQuien: 'A participantes y docentes con cuenta desde hace 2 días o más a quienes les falta foto, titular, ciudad o trayectoria. Hasta dos correos, con el video de un minuto, 5 días entre uno y otro; se detiene cuando el perfil está listo. Sin venta.',
    contar: async (db, now) => (await audienciaDePerfil(db, { now, tope: 5000 })).length,
    ejemplo: (siteUrl, nombre, bajaUrl) => ejemploDePerfil(siteUrl, nombre, bajaUrl),
  },
  'correos-equipo': {
    nombre: 'Acompañamiento a equipos de instituciones', cuenta: 'equipos', variable: 'CORREOS_EQUIPO', correr: correrCorreosEquipo,
    aQuien: 'Al equipo de cada institución: bienvenida a su capacitación, aviso si no ha empezado, fecha límite cerca y retomar. El lunes, el resumen del equipo a quien la administra. Sin venta: el certificado va incluido. Uno por persona al día.',
    contar: async (db, now) => (await correrCorreosEquipo(db, null, { modo: 'simular', now })).personas,
    ejemplo: (siteUrl, nombre) => armarCorreo('equipo-bienvenida', datosDelEquipo({
      first_name: nombre, correo: 'nombre@institucion.co', title: 'Entrenamiento de la fuerza comercial', empresa: 'Institución de ejemplo',
      course_id: 1, slug: null, lessons_required: 12, lessons_done: 0, duration_minutes: 360, due_at: null, hay_material: true,
    }, siteUrl)),
  },
  'ciclo-salas': {
    nombre: 'Salas de estudio y grupos de proyecto', cuenta: 'cicloSalas', variable: 'CORREOS_SALAS', correr: correrCicloSalas,
    aQuien: 'A quien se une a una sala o al equipo de un proyecto: bienvenida, primer aporte, recordatorio de la sesión que confirmó, resumen si deja de escribir y aviso de publicación. Con la invitación a Edvanta en territorio.',
    contar: async (db, now, siteUrl, secreto) => (await correrCicloSalas(db, null, { modo: 'simular', now, siteUrl, secreto, tope: 5000 })).personas,
    ejemplo: (siteUrl, nombre, bajaUrl) => correoBienvenidaSala({
      nombre, sala: { id: 1, nombre: 'Insuficiencia cardíaca', descripcion: 'Los cuatro pilares, la titulación y cómo evitar que la persona vuelva al hospital.', area: 'farmacia-clinica', deEdvanta: true, integrantes: 12 },
    }, { siteUrl, bajaUrl, interesUrl: interesDePrueba(siteUrl, bajaUrl) }),
  },
  'convocatorias-iniciativas': {
    nombre: 'Convocatorias de Edvanta en territorio', cuenta: 'convocatorias', variable: 'CORREO_CONVOCATORIAS', correr: correrConvocatorias,
    aQuien: 'Cuando abres la convocatoria de una iniciativa: a quienes pidieron las convocatorias de su línea. Una por iniciativa y persona.',
    contar: async (db, now) => (await audienciaDeConvocatorias(db, { now, tope: 5000 })).length,
    ejemplo: (siteUrl, nombre, bajaUrl) => correoConvocatoria({
      nombre,
      iniciativa: {
        linea: 'revision-de-medicamentos', titulo: 'Jornada de revisión de medicamentos (ejemplo)', modalidad: 'presencial',
        descripcion: 'Ejemplo de cómo se verá la convocatoria. Al enviarla, cada dato sale de la iniciativa que guardaste en la administración.',
        lugar: 'Lugar de la jornada', municipio: 'Municipio', departamento: 'Departamento', iniciaEl: new Date(Date.now() + 14 * 86400000).toISOString(),
        horas: 4, cupos: 10, requisitos: 'Requisitos de la jornada.', aliado: '', responsable: 'Nombre del químico farmacéutico responsable',
      },
    }, { siteUrl, bajaUrl }),
  },
});

/** Cómo está un envío: la variable del servidor manda; si no hay, el panel. */
export async function modosDeAutomaticos(db, env = process.env) {
  const filas = new Map((await many(db, 'SELECT clave, encendido, updated_at FROM correos_automaticos')).map((f) => [f.clave, f]));
  return Object.fromEntries(Object.entries(AUTOMATICOS).map(([clave, a]) => {
    const variable = String(env[a.variable] || '').trim();
    const f = filas.get(clave);
    return [clave, {
      modo: variable ? modoDeCampana(variable) : (f?.encendido ? 'enviar' : null),
      delServidor: Boolean(variable),
      desde: f?.updated_at || null,
    }];
  }));
}

export async function encenderAutomatico(db, clave, encendido, actor, env = process.env) {
  const a = AUTOMATICOS[clave];
  if (!a) throw notFound('Ese correo automático no existe.');
  if (String(env[a.variable] || '').trim()) throw conflict('Este envío se controla desde el servidor. Pide el cambio a soporte.');
  await db.query(
    `INSERT INTO correos_automaticos (clave, encendido, updated_by) VALUES ($1, $2, $3)
     ON CONFLICT (clave) DO UPDATE SET encendido = EXCLUDED.encendido, updated_by = EXCLUDED.updated_by, updated_at = NOW()`,
    [clave, encendido, actor?.id ?? null],
  );
}

/** Los automáticos con su estado, a cuántas personas les llegaría hoy y qué pasó con los enviados. */
export async function listarAutomaticos(db, { now = new Date(), siteUrl, secreto, env = process.env } = {}) {
  const modos = await modosDeAutomaticos(db, env);
  const cifras = new Map((await many(db, `
    SELECT e.plantilla, count(DISTINCT e.id) FILTER (WHERE e.enviado)::int AS enviados,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'clic')::int AS clics
      FROM embudo_correos e LEFT JOIN crm_correo_eventos ev ON e.resend_id IS NOT NULL AND ev.resend_id = e.resend_id
     WHERE e.plantilla = ANY($1::text[]) GROUP BY 1`, [Object.keys(AUTOMATICOS)])).map((f) => [f.plantilla, f]));
  const lista = [];
  for (const [clave, a] of Object.entries(AUTOMATICOS)) {
    lista.push({
      clave, nombre: a.nombre, aQuien: a.aQuien, encendido: modos[clave].modo === 'enviar', simulando: modos[clave].modo === 'simular',
      delServidor: modos[clave].delServidor, desde: modos[clave].desde, hayEjemplo: Boolean(a.ejemplo),
      personas: await a.contar(db, now, siteUrl, secreto),
      enviados: cifras.get(clave)?.enviados || 0, clics: cifras.get(clave)?.clics || 0,
    });
  }
  return lista;
}

/* ── Campañas ───────────────────────────────────────────────── */

/** Imágenes en JPG que ya existen para correos (Outlook no muestra WebP). */
export const IMAGENES = Object.freeze({
  '/img/correos/bienvenida-estudio.jpg': 'Química farmacéutica con una tableta en una biblioteca',
  '/img/correos/clase-medicion-presion.jpg': 'Medición de la presión arterial',
  '/img/correos/instituciones-equipo.jpg': 'Tres profesionales de la salud caminan por un edificio luminoso',
  '/img/correos/contigo-comunidad.jpg': 'Personas de una comunidad de pacientes',
  ...Object.fromEntries(Object.values(PORTADAS_DE_CORREO).map((p) => [p, `Portada: ${p.split('/').pop().replace('.jpg', '').replaceAll('-', ' ')}`])),
});

const aCampana = (r) => ({
  id: Number(r.id), asunto: r.asunto, resumen: r.resumen, titulo: r.titulo, texto: r.texto, botonTexto: r.boton_texto, botonUrl: r.boton_url,
  imagen: r.imagen, publicos: r.publicos, estado: r.estado, confirmadaEl: r.confirmada_el, terminadaEl: r.terminada_el, creadaEl: r.created_at,
});

export function correoDeCampana(c, { nombre = '', siteUrl = 'https://edvanta.co', bajaUrl, prueba = false } = {}) {
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const id = `campana-${c.id || 'borrador'}`;
  // Las etiquetas de medición solo van a las páginas del sitio.
  const url = c.botonUrl.startsWith(`${sitio}/`) || c.botonUrl === sitio ? conUtm(c.botonUrl, id, 'boton') : c.botonUrl;
  const parrafos = c.texto.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean).map((t) => parrafo(esc(t).replace(/\n/g, '<br>')));
  const html = cartaCorreo({
    siteUrl: sitio, asunto: c.asunto, pre: c.resumen || '', campana: id, contenido: 'panel', marketing: true, bajaUrl,
    hero: { tono: 'lila', titulo: esc(c.titulo) },
    imagen: c.imagen ? { src: `${sitio}${c.imagen}`, alt: IMAGENES[c.imagen] || '', url } : null,
    cuerpo: [saludo(primerNombre(nombre)), ...parrafos, boton(esc(c.botonTexto), url)].join(''),
  });
  return {
    subject: `${prueba ? '[Prueba] ' : ''}${c.asunto}`,
    html,
    headers: bajaUrl ? { 'List-Unsubscribe': `<${bajaUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } : undefined,
  };
}

// Con permiso vigente, sin baja posterior al permiso y sin este correo.
const AUDIENCIA = `
  FROM crm_contactos k
 WHERE k.apto AND k.novedades @> ARRAY['edvanta']::text[]
   AND (cardinality($1::text[]) = 0 OR k.perfiles_efectivos && $1::text[])
   AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = k.correo
                    AND (b.origen IN ('rebote', 'queja') OR k.permiso_el IS NULL OR b.created_at >= k.permiso_el))`;
const SIN_ESTA = `
   AND NOT EXISTS (SELECT 1 FROM embudo_correos e WHERE e.correo = k.correo AND e.plantilla = '${PLANTILLA_CAMPANA}' AND e.clave = $2)`;

export async function contarAudiencia(db, publicos = []) {
  const r = await one(db, `SELECT count(*)::int AS n ${AUDIENCIA}`, [publicos]);
  return r.n;
}

export async function estadoDeCampana(db, id) {
  const r = await one(db, `
    SELECT count(DISTINCT e.id) FILTER (WHERE e.enviado)::int AS enviados,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'abierto')::int AS abiertos,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'clic')::int AS clics,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'rebote')::int AS rebotes,
           count(DISTINCT e.id) FILTER (WHERE ev.tipo = 'queja')::int AS quejas,
           count(DISTINCT e.id) FILTER (WHERE b.correo IS NOT NULL)::int AS bajas
      FROM embudo_correos e
      LEFT JOIN crm_correo_eventos ev ON e.resend_id IS NOT NULL AND ev.resend_id = e.resend_id
      LEFT JOIN correos_bajas b ON b.correo = e.correo AND b.created_at >= e.created_at AND b.origen NOT IN ('rebote', 'queja')
     WHERE e.plantilla = $1 AND e.clave = $2`, [PLANTILLA_CAMPANA, String(id)]);
  const freno = r.quejas >= FRENO.quejas ? 'quejas' : r.enviados >= FRENO.minimo && r.rebotes / r.enviados >= FRENO.rebotes ? 'rebotes' : null;
  return { ...r, freno };
}

export async function listarCampanas(db) {
  const filas = await many(db, 'SELECT * FROM correos_campanas ORDER BY created_at DESC LIMIT 60');
  const lista = [];
  for (const f of filas) {
    const c = aCampana(f);
    const faltan = c.estado === 'terminada' ? 0 : (await one(db, `SELECT count(*)::int AS n ${AUDIENCIA}${SIN_ESTA}`, [c.publicos, String(c.id)])).n;
    lista.push({ ...c, faltan, cifras: await estadoDeCampana(db, c.id) });
  }
  return lista;
}

export async function campanaPorId(db, id) {
  const f = await one(db, 'SELECT * FROM correos_campanas WHERE id = $1', [id]);
  if (!f) throw notFound('Esa campaña no existe.');
  return aCampana(f);
}

const COLUMNAS = { asunto: 'asunto', resumen: 'resumen', titulo: 'titulo', texto: 'texto', botonTexto: 'boton_texto', botonUrl: 'boton_url', imagen: 'imagen', publicos: 'publicos' };

export async function guardarCampana(db, id, datos, actor) {
  const claves = Object.keys(COLUMNAS);
  const valores = claves.map((k) => datos[k] ?? (k === 'publicos' ? [] : null));
  if (!id) {
    const f = await one(db, `INSERT INTO correos_campanas (${claves.map((k) => COLUMNAS[k]).join(', ')}, creada_por)
      VALUES (${claves.map((_, i) => `$${i + 1}`).join(', ')}, $${claves.length + 1}) RETURNING *`, [...valores, actor?.id ?? null]);
    return aCampana(f);
  }
  const f = await one(db, `UPDATE correos_campanas SET ${claves.map((k, i) => `${COLUMNAS[k]} = $${i + 1}`).join(', ')}, updated_at = NOW()
     WHERE id = $${claves.length + 1} AND estado = 'borrador' RETURNING *`, [...valores, id]);
  if (f) return aCampana(f);
  await campanaPorId(db, id);
  throw conflict('Esta campaña ya se confirmó y no se puede cambiar. Crea una nueva.');
}

/**
 * Empieza (o reanuda) una campaña. `personas` es el número que vio quien
 * confirma: si la audiencia creció desde entonces, se pide confirmar otra vez.
 */
export async function confirmarCampana(db, id, { personas, secreto, hayCorreo }, actor) {
  const c = await campanaPorId(db, id);
  if (!['borrador', 'pausada'].includes(c.estado)) throw conflict('Esta campaña ya está en envío o terminó.');
  if (!hayCorreo || !secreto) throw badRequest('El servidor no tiene listo el servicio de correo o la firma de las bajas.');
  const hoy = (await one(db, `SELECT count(*)::int AS n ${AUDIENCIA}${SIN_ESTA}`, [c.publicos, String(id)])).n;
  if (!hoy) throw badRequest('No hay personas con permiso para recibirla.');
  if (hoy > personas) throw conflict(`Ahora la recibirían ${hoy} personas, no ${personas}. Revisa el número y confirma de nuevo.`);
  const r = await one(db, `UPDATE correos_campanas SET estado = 'enviando', confirmada_por = $2, confirmada_el = COALESCE(confirmada_el, NOW()), updated_at = NOW()
     WHERE id = $1 AND estado IN ('borrador', 'pausada') RETURNING *`, [id, actor?.id ?? null]);
  if (!r) throw conflict('Esta campaña ya está en envío o terminó.');
  return aCampana(r);
}

export async function pausarCampana(db, id) {
  const r = await one(db, "UPDATE correos_campanas SET estado = 'pausada', updated_at = NOW() WHERE id = $1 AND estado = 'enviando' RETURNING *", [id]);
  if (!r) { await campanaPorId(db, id); throw conflict('Solo se puede pausar una campaña que se está enviando.'); }
  return aCampana(r);
}

export async function borrarBorrador(db, id) {
  const r = await one(db, "DELETE FROM correos_campanas WHERE id = $1 AND estado = 'borrador' RETURNING id", [id]);
  if (!r) { await campanaPorId(db, id); throw conflict('Solo se borran los borradores. Una campaña enviada queda como registro.'); }
}

/** El correo real, solo a quien administra. No cuenta como envío ni da de baja a nadie. */
export async function enviarPrueba(db, mailer, { correo, clave, armar, siteUrl, secreto, now = new Date() }) {
  if (!mailer || !secreto) throw badRequest('El servidor no tiene listo el servicio de correo o la firma de las bajas.');
  const r = await one(db, 'INSERT INTO embudo_correos (correo, plantilla, clave) VALUES (lower($1), $2, $3) RETURNING id', [correo, PRUEBA, `${clave}:${now.getTime()}`]);
  const m = armar(enlaceDeBaja(siteUrl, r.id, secreto));
  const enviado = await mailer.send({ to: correo, ...m, subject: m.subject.startsWith('[Prueba]') ? m.subject : `[Prueba] ${m.subject}` });
  if (!enviado) {
    await db.query('DELETE FROM embudo_correos WHERE id = $1', [r.id]);
    throw badRequest('El servicio de correo no aceptó la prueba. Intenta de nuevo en unos minutos.');
  }
  await db.query('UPDATE embudo_correos SET enviado = TRUE, resend_id = $2 WHERE id = $1', [r.id, typeof enviado === 'string' ? enviado : null]);
  return { correo };
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

/** Una vuelta de las campañas confirmadas. Devuelve cuántos correos salieron. */
export async function correrCampanasDelPanel(db, mailer, { now = new Date(), siteUrl = 'https://edvanta.co', secreto = null, pausaMs = 400 } = {}) {
  const activas = await many(db, "SELECT * FROM correos_campanas WHERE estado = 'enviando' ORDER BY confirmada_el, id");
  const hora = horaEnBogota(now);
  if (!activas.length || !mailer || !secreto || hora < HORARIO_DE_ENVIO.desde || hora >= HORARIO_DE_ENVIO.hasta) return 0;
  const hoy = await one(db, 'SELECT count(*)::int AS n FROM embudo_correos WHERE plantilla = $1 AND enviado AND created_at >= $2', [PLANTILLA_CAMPANA, inicioDelDiaEnBogota(now)]);
  let cupo = Math.min(RITMO.porHora, RITMO.porDia - hoy.n);
  let enviados = 0;
  for (const fila of activas) {
    const c = aCampana(fila);
    if ((await estadoDeCampana(db, c.id)).freno) { await pausarCampana(db, c.id); continue; }
    if (cupo <= 0) break;
    const faltan = (await one(db, `SELECT count(*)::int AS n ${AUDIENCIA}${SIN_ESTA}`, [c.publicos, String(c.id)])).n;
    if (!faltan) {
      await db.query("UPDATE correos_campanas SET estado = 'terminada', terminada_el = NOW(), updated_at = NOW() WHERE id = $1 AND estado = 'enviando'", [c.id]);
      continue;
    }
    const personas = await many(db, `SELECT k.correo, k.nombre ${AUDIENCIA}${SIN_ESTA}
       AND NOT EXISTS (SELECT 1 FROM embudo_correos r WHERE r.correo = k.correo AND r.enviado AND r.plantilla LIKE 'campana-%' AND r.created_at >= $3)
       ORDER BY k.permiso_el DESC NULLS LAST, k.id LIMIT $4`, [c.publicos, String(c.id), new Date(now - RITMO.descansoHoras * 3600_000), cupo]);
    for (const p of personas) {
      // Se vuelve a mirar el estado: pausar detiene la tanda en curso.
      const sigue = await one(db, "SELECT 1 AS si FROM correos_campanas WHERE id = $1 AND estado = 'enviando'", [c.id]);
      if (!sigue) break;
      const r = await one(db, `INSERT INTO embudo_correos (correo, plantilla, clave) VALUES ($1, $2, $3)
         ON CONFLICT (correo, plantilla, clave) DO NOTHING RETURNING id`, [p.correo, PLANTILLA_CAMPANA, String(c.id)]);
      if (!r) continue;
      let salio = null;
      try {
        salio = await mailer.send({ to: p.correo, ...correoDeCampana(c, { nombre: p.nombre, siteUrl, bajaUrl: enlaceDeBaja(siteUrl, r.id, secreto) }) });
      } catch (e) {
        console.error(JSON.stringify({ level: 'error', msg: 'Campaña del panel: no salió un correo', campana: c.id, error: e.message }));
      }
      if (!salio) {
        // Se libera la reserva y se detiene la vuelta: suele ser el límite de envío.
        await db.query('DELETE FROM embudo_correos WHERE id = $1', [r.id]);
        return enviados;
      }
      await db.query('UPDATE embudo_correos SET enviado = TRUE, resend_id = $2 WHERE id = $1', [r.id, typeof salio === 'string' ? salio : null]);
      enviados += 1; cupo -= 1;
      if (pausaMs) await espera(pausaMs);
    }
  }
  return enviados;
}

