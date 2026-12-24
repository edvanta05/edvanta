/**
 * El orden del muro «Para ti».
 *
 * Cada publicación reciente recibe una puntuación que multiplica trece
 * factores, y después se reparte para que nadie acapare la pantalla.
 * Siguen lo que las redes profesionales cuentan en público de su orden:
 * un comentario pensado vale más que una reacción, el tiempo que alguien
 * se detiene a leer es una señal aunque no toque nada, lo nuevo se prueba
 * primero con la red cercana de quien publica y se abre a todos si
 * funciona, y los anzuelos («comenta SÍ») bajan.
 *
 *
 *   frescura     vida media de 30 horas, con un piso para que lo muy
 *                bueno pueda volver a aparecer días después.
 *   calidad      interacciones por vista con un previo bayesiano (2,5
 *                interacciones en 25 vistas, la tasa típica de una de
 *                cada diez): tres «me sirve» de tres vistas no le ganan
 *                a sesenta interacciones de doscientas. Un comentario
 *                vale el doble que una reacción; uno largo, casi el
 *                cuádruple; uno de una palabra («gracias»), lo mismo que
 *                una reacción. Lo que el autor contesta en su propio hilo
 *                suma poco, y su comentario no cuenta como de otro.
 *   lectura      de las personas a las que se les midió el tiempo, cuántas
 *                se quedaron al menos 5 segundos (previo: una de cada
 *                cinco). Va de 0,8 a 1,8.
 *   velocidad    conversación en las últimas seis horas.
 *   afinidad     a quien sigues, quien te sigue, con quien has
 *                conversado o a quien te detienes a leer (con olvido de
 *                30 días), con quien compartes
 *                sala, y si es docente. Lo que ocultas de alguien le
 *                baja la mitad cada vez.
 *   interés      lo que haces en cada área (reaccionar, responder,
 *                guardar, abrir, publicar, tus salas y tu carrera
 *                objetivo), normalizado de 0 a 1.
 *   formato      fotos y documentos pesan un poco más.
 *   ayuda        una pregunta sin respuesta sube: alguien espera.
 *   arranque     las tres primeras publicaciones de alguien y lo que
 *                casi nadie ha visto todavía reciben distribución: quien
 *                se anima a publicar recibe respuesta y vuelve.
 *   prueba       la hora dorada: en los primeros 90 minutos sube para su
 *                red cercana (a quien sigue, con quien conversa o lee,
 *                con quien comparte sala) y espera un poco para el resto.
 *                Con tres interacciones de otros en ese rato queda
 *                probada y sube para todos el primer día.
 *   anzuelo      pedir reacciones o comentarios a cambio («comenta SÍ»,
 *                «dale me gusta», «etiqueta a alguien») baja a 0,6.
 *   autoridad    el área de la publicación es la de la carrera de quien
 *                publica, o su perfil tiene experiencia: sube un poco.
 *   visto        lo que ya viste baja; lo que ya respondiste, más.
 *
 * Cada publicación trae su «motivo» (por qué la ves), que la pantalla
 * muestra tal cual: el orden se puede explicar.
 *
 * Las funciones puras (puntuar, diversificar, interesesDe, esAnzuelo) no tocan la
 * base y se prueban solas.
 */
import { many } from './db.js';

export const VIDA_MEDIA_H = 30;
const PISO_FRESCURA = 0.12;
const PREVIO_INTERACCIONES = 2.5;
const PREVIO_VISTAS = 25;
const TASA_BASE = PREVIO_INTERACCIONES / PREVIO_VISTAS;
const VENTANA_DIAS = 30;
const MAX_CANDIDATOS = 400;
const OLVIDO_DIAS = 30;
/** Tiempo en pantalla desde el que una vista cuenta como lectura. */
export const LECTURA_MS = 5000;
const PREVIO_LECTURA = 0.2;
const PREVIO_MEDIDAS = 10;
const HORA_DORADA_H = 1.5;
const PROBADA = 3;
// Un comentario de menos de 20 letras es un «gracias»; de 80 o más, una idea.
export const COMENTARIO_CORTO = 20;
export const COMENTARIO_LARGO = 80;

// Lo que pesa cada gesto al calcular el interés por un área.
const PESO_AREA = { reaccion: 1, respuesta: 2, guardado: 1.5, publicacion: 1.5, apertura: 1, vista: 0.15, lectura: 0.75, oculta: -3, sala: 2, carrera: 3 };
const CARRERA_A_AREA = {
  'farmacia-clinica': ['farmacia-clinica'],
  calidad: ['calidad'],
  'asuntos-regulatorios': ['regulatorio'],
  farmacovigilancia: ['farmacia-clinica', 'regulatorio'],
};

const tope = (v, min, max) => Math.max(min, Math.min(max, v));
const n = (v) => Number(v) || 0;

// Lo que pide reacciones a cambio. «si» sin tilde solo entre comillas:
// «comenta si te ha pasado» es una pregunta, «comenta "SI"» es un anzuelo.
const INI = '(?<![\\p{L}\\p{N}])';
const FIN = '(?![\\p{L}\\p{N}])';
const ANZUELO = new RegExp([
  `${INI}(comenta|comenten|escribe|escriban|responde|respondan)\\s+(["'«“]\\s*(si|sí|yo|quiero|am[eé]n|listo|info)|(sí|yo|quiero|am[eé]n|listo|info|me interesa)${FIN})`,
  `${INI}dale\\s+(like|me gusta|me sirve|un me gusta)${FIN}`,
  `${INI}(etiqueta|etiqueten|menciona|mencionen)\\s+a\\s+(alguien|un amig[oa]|una amiga|tus colegas|tu colega|dos|tres|2|3)${FIN}`,
  `${INI}(comparte|compartan)\\s+(si|para que)${FIN}`,
  `${INI}reacciona\\s+(con|si)${FIN}`,
].join('|'), 'iu');

/** ¿El texto pide reacciones o comentarios a cambio? */
export const esAnzuelo = (texto) => ANZUELO.test(String(texto || ''));

/** Interés por área de 0 a 1. Sin ninguna señal, todo vale lo mismo (0,5). */
export function interesesDe(sumas) {
  const positivas = Object.entries(sumas).map(([a, v]) => [a, Math.max(0, v)]);
  const max = Math.max(0, ...positivas.map(([, v]) => v));
  if (!max) return {};
  return Object.fromEntries(positivas.map(([a, v]) => [a, v / max]));
}

/** Puntuación de una publicación para quien mira. `ahora` en milisegundos. */
export function puntuar(c, ctx, ahora) {
  const edadH = Math.max(0, (ahora - new Date(c.created_at).getTime()) / 3_600_000);
  const frescura = PISO_FRESCURA + (1 - PISO_FRESCURA) * 0.5 ** (edadH / VIDA_MEDIA_H);

  // Comentarios de otros: 2 cada uno, 1 si es un «gracias», 3,5 si es una idea.
  const comentarios = 2 * n(c.comentarios) - n(c.comentarios_cortos) + 1.5 * n(c.comentarios_largos)
    + 0.5 * Math.min(5, n(c.respuestas_autor));
  const interacciones = n(c.reacciones) + comentarios + 3 * n(c.compartidos) + 1.5 * n(c.guardados) + 0.5 * n(c.aperturas);
  const calidad = tope((interacciones + PREVIO_INTERACCIONES) / (n(c.vistas) + PREVIO_VISTAS) / TASA_BASE, 0.4, 4);
  const velocidad = 1 + 0.6 * Math.min(1, n(c.recientes) / 5);
  const tasaLectura = (n(c.lecturas) + PREVIO_LECTURA * PREVIO_MEDIDAS) / (n(c.medidas) + PREVIO_MEDIDAS);
  const lectura = tope(0.8 + tasaLectura, 0.8, 1.8);

  const conversado = ctx.afinidad.get(c.user_id) || 0;
  const salas = ctx.salasComunes.get(c.user_id) || 0;
  const ocultas = ctx.autoresOcultos.get(c.user_id) || 0;
  const docente = c.autor_rol === 'docente' || c.autor_rol === 'admin';
  const afinidad = (1 + 1.2 * Number(c.sigo) + 0.3 * Number(c.me_sigue) + 0.8 * Math.min(1, conversado / 5)
    + 0.4 * Math.min(1, salas / 2) + (docente ? 0.25 : 0)) * 0.5 ** ocultas;

  const sinSenales = !Object.keys(ctx.intereses).length;
  const interesArea = c.area === 'general' || sinSenales ? 0.5 : (ctx.intereses[c.area] ?? 0);
  const interes = 0.55 + 0.9 * interesArea;

  const formato = 1 + (c.imagenes ? 0.15 : 0) + (c.pdfs ? 0.1 : 0);

  const preguntaAbierta = c.tipo === 'pregunta' && !c.resuelta_por;
  const sinRespuesta = preguntaAbierta && c.comentarios === 0 && edadH < 72;
  const ayuda = sinRespuesta ? 1.6 : preguntaAbierta ? 1.15 : 1;

  const propia = c.user_id === ctx.yo;
  const nuevo = !propia && c.previas_autor < 3 && edadH < 48;
  const poco = !propia && n(c.vistas) < 5 && edadH < 24;
  const arranque = nuevo ? 1.5 : poco ? 1.25 : 1;

  // Hora dorada: primero la red cercana; si funciona, para todos.
  const cercano = Boolean(c.sigo) || conversado > 0 || salas > 0;
  const probada = n(c.tempranas) >= PROBADA;
  let prueba = 1;
  if (!propia && edadH < 24) {
    if (probada) prueba = 1.3;
    else if (edadH < HORA_DORADA_H) prueba = cercano ? 1.35 : 0.85;
    else if (n(c.tempranas) >= 1) prueba = 1.1;
  }

  const anzuelo = esAnzuelo(c.texto) ? 0.6 : 1;
  const suArea = (CARRERA_A_AREA[c.autor_carrera] || []).includes(c.area);
  const autoridad = (suArea ? 1.1 : 1) * (c.autor_experiencia ? 1.05 : 1);

  const visto = c.mi_vista ? (c.reaccione || c.comente ? 0.15 : 0.4) : 1;
  // Lo propio recién publicado se ve arriba un rato; después, sin ventaja.
  const mio = propia ? (edadH < 0.25 ? 4 : 0.5) : 1;

  const puntos = 100 * frescura * calidad * velocidad * lectura * afinidad * interes * formato * ayuda * arranque
    * prueba * anzuelo * autoridad * visto * mio;

  let motivo = null;
  if (propia) motivo = edadH < 0.25 ? 'propia' : null;
  else if (c.sigo) motivo = 'sigues';
  else if (sinRespuesta) motivo = 'pregunta';
  else if (nuevo) motivo = 'nuevo';
  else if (salas > 0) motivo = 'sala';
  else if (velocidad >= 1.3 || prueba === 1.3) motivo = 'activa';
  else if (conversado >= 1) motivo = 'red';
  else if (calidad >= 2 && c.vistas >= 10) motivo = 'destacada';
  else if (!sinSenales && interesArea >= 0.7 && c.area !== 'general') motivo = 'interes';

  return {
    id: c.id,
    autor: c.user_id,
    area: c.area,
    puntos,
    motivo,
    partes: { frescura, calidad, velocidad, lectura, afinidad, interes, formato, ayuda, arranque, prueba, anzuelo, autoridad, visto, mio },
  };
}

/**
 * Reparte la lista: la misma persona pierde la mitad de su puntuación por
 * cada aparición en los seis lugares anteriores, y tres seguidas de la
 * misma área ceden el paso. Se elige entre las 40 mejores que quedan.
 */
export function diversificar(puntuadas, { ventana = 6, candidatas = 40 } = {}) {
  const resto = [...puntuadas].sort((a, b) => b.puntos - a.puntos || b.id - a.id);
  const salida = [];
  while (resto.length) {
    const cerca = salida.slice(-ventana);
    const dos = salida.slice(-2);
    let mejor = 0;
    let valorMejor = -Infinity;
    for (let i = 0; i < Math.min(resto.length, candidatas); i += 1) {
      const x = resto[i];
      let v = x.puntos * 0.5 ** cerca.filter((y) => y.autor === x.autor).length;
      if (dos.length === 2 && dos.every((y) => y.area === x.area)) v *= 0.8;
      if (v > valorMejor) { valorMejor = v; mejor = i; }
    }
    salida.push(resto.splice(mejor, 1)[0]);
  }
  return salida;
}

// ─── Lo que se lee de la base ───────────────────────────────

const decae = (col) => `power(0.5::float8, (extract(epoch FROM ($2::timestamptz - ${col})) / 86400.0 / ${OLVIDO_DIAS})::float8)`;

/** Señales de quien mira: afinidad con cada autor, salas en común, ocultas e intereses. */
export async function contextoDe(db, user, now) {
  const desde = new Date(now.getTime() - 90 * 86_400_000);
  const [afin, salas, ocultas, areas, perfil] = await Promise.all([
    many(
      db,
      `SELECT autor, sum(w)::float8 AS puntos FROM (
         SELECT m.user_id AS autor, (CASE WHEN r.tipo = 'guardado' THEN 1.5 ELSE 1 END) * ${decae('r.created_at')} AS w
           FROM aula_muro_reacciones r JOIN aula_muro m ON m.id = r.muro_id
          WHERE r.user_id = $1 AND r.created_at >= $3
         UNION ALL
         SELECT m.user_id, 2 * ${decae('r.created_at')}
           FROM aula_muro_respuestas r JOIN aula_muro m ON m.id = r.muro_id
          WHERE r.user_id = $1 AND r.created_at >= $3
         UNION ALL
         -- Quien te responde también cuenta: la conversación es de ida y vuelta.
         SELECT r.user_id, 1.5 * ${decae('r.created_at')}
           FROM aula_muro_respuestas r JOIN aula_muro m ON m.id = r.muro_id
          WHERE m.user_id = $1 AND r.created_at >= $3
         UNION ALL
         -- A quien te detienes a leer, aunque no le reacciones.
         SELECT m.user_id, 0.5 * ${decae('v.ultima_at')}
           FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
          WHERE v.user_id = $1 AND v.lectura_ms >= ${LECTURA_MS} AND v.ultima_at >= $3
       ) t WHERE autor <> $1 GROUP BY autor`,
      [user.id, now, desde],
    ),
    many(
      db,
      `SELECT o.user_id AS autor, count(*)::int AS n
         FROM aula_sala_miembros mi
         JOIN aula_salas s ON s.id = mi.sala_id AND s.archivada_at IS NULL
         JOIN aula_sala_miembros o ON o.sala_id = mi.sala_id AND o.user_id <> mi.user_id
        WHERE mi.user_id = $1 GROUP BY o.user_id`,
      [user.id],
    ),
    many(
      db,
      `SELECT m.user_id AS autor, count(*)::int AS n FROM aula_muro_ocultas o JOIN aula_muro m ON m.id = o.muro_id
        WHERE o.user_id = $1 GROUP BY m.user_id`,
      [user.id],
    ),
    many(
      db,
      `SELECT area, sum(w)::float8 AS puntos FROM (
         SELECT m.area, ${PESO_AREA.reaccion} * ${decae('r.created_at')} AS w FROM aula_muro_reacciones r JOIN aula_muro m ON m.id = r.muro_id
          WHERE r.user_id = $1 AND r.tipo <> 'guardado' AND r.created_at >= $3
         UNION ALL
         SELECT m.area, ${PESO_AREA.guardado} * ${decae('r.created_at')} FROM aula_muro_reacciones r JOIN aula_muro m ON m.id = r.muro_id
          WHERE r.user_id = $1 AND r.tipo = 'guardado' AND r.created_at >= $3
         UNION ALL
         SELECT m.area, ${PESO_AREA.respuesta} * ${decae('r.created_at')} FROM aula_muro_respuestas r JOIN aula_muro m ON m.id = r.muro_id
          WHERE r.user_id = $1 AND r.created_at >= $3
         UNION ALL
         SELECT m.area, ${PESO_AREA.publicacion} * ${decae('m.created_at')} FROM aula_muro m
          WHERE m.user_id = $1 AND m.created_at >= $3
         UNION ALL
         SELECT m.area, (${PESO_AREA.vista} + CASE WHEN v.aperturas > 0 THEN ${PESO_AREA.apertura} ELSE 0 END
                         + CASE WHEN v.lectura_ms >= ${LECTURA_MS} THEN ${PESO_AREA.lectura} ELSE 0 END) * ${decae('v.ultima_at')}
           FROM aula_muro_vistas v JOIN aula_muro m ON m.id = v.muro_id
          WHERE v.user_id = $1 AND v.ultima_at >= $3
         UNION ALL
         SELECT m.area, ${PESO_AREA.oculta}::float8 FROM aula_muro_ocultas o JOIN aula_muro m ON m.id = o.muro_id WHERE o.user_id = $1
         UNION ALL
         SELECT s.area, ${PESO_AREA.sala}::float8 FROM aula_sala_miembros mi JOIN aula_salas s ON s.id = mi.sala_id
          WHERE mi.user_id = $1 AND s.archivada_at IS NULL
       ) t WHERE area <> 'general' GROUP BY area`,
      [user.id, now, desde],
    ),
    many(db, 'SELECT carrera_objetivo FROM aula_perfiles WHERE user_id = $1', [user.id]),
  ]);
  const sumas = Object.fromEntries(areas.map((a) => [a.area, a.puntos]));
  for (const area of CARRERA_A_AREA[perfil[0]?.carrera_objetivo] || []) sumas[area] = (sumas[area] || 0) + PESO_AREA.carrera;
  return {
    yo: user.id,
    afinidad: new Map(afin.map((f) => [f.autor, f.puntos])),
    salasComunes: new Map(salas.map((f) => [f.autor, f.n])),
    autoresOcultos: new Map(ocultas.map((f) => [f.autor, f.n])),
    intereses: interesesDe(sumas),
  };
}

/** Publicaciones que pueden entrar: del último mes, o más viejas con conversación de estos tres días. */
export async function candidatas(db, user, { area = null, corte, now }) {
  return many(
    db,
    `WITH base AS (
       SELECT m.id, m.user_id, m.tipo, m.area, m.created_at, m.resuelta_por, left(m.cuerpo, 800) AS texto
         FROM aula_muro m
         JOIN aula_users u ON u.id = m.user_id AND u.deleted_at IS NULL
        WHERE m.retirada_at IS NULL AND m.created_at <= $2
          AND ($5::text IS NULL OR m.area = $5)
          AND NOT EXISTS (SELECT 1 FROM aula_muro_ocultas o WHERE o.user_id = $1 AND o.muro_id = m.id)
          AND (m.created_at >= $3
               OR EXISTS (SELECT 1 FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.created_at >= $4 AND r.retirada_at IS NULL)
               OR EXISTS (SELECT 1 FROM aula_muro_reacciones r WHERE r.muro_id = m.id AND r.created_at >= $4))
        ORDER BY m.id DESC LIMIT ${MAX_CANDIDATOS}
     )
     SELECT b.*, u.role AS autor_rol,
       (SELECT count(*)::int FROM aula_muro_reacciones r WHERE r.muro_id = b.id AND r.tipo <> 'guardado') AS reacciones,
       (SELECT count(*)::int FROM aula_muro_reacciones r WHERE r.muro_id = b.id AND r.tipo = 'guardado') AS guardados,
       (SELECT count(*)::int FROM aula_muro_respuestas r WHERE r.muro_id = b.id AND r.retirada_at IS NULL AND r.user_id <> b.user_id) AS comentarios,
       (SELECT count(*)::int FROM aula_muro_respuestas r WHERE r.muro_id = b.id AND r.retirada_at IS NULL AND r.user_id <> b.user_id
           AND char_length(btrim(r.cuerpo)) < ${COMENTARIO_CORTO}) AS comentarios_cortos,
       (SELECT count(*)::int FROM aula_muro_respuestas r WHERE r.muro_id = b.id AND r.retirada_at IS NULL AND r.user_id <> b.user_id
           AND char_length(btrim(r.cuerpo)) >= ${COMENTARIO_LARGO}) AS comentarios_largos,
       (SELECT count(*)::int FROM aula_muro_respuestas r WHERE r.muro_id = b.id AND r.retirada_at IS NULL AND r.user_id = b.user_id) AS respuestas_autor,
       (SELECT count(*)::int FROM aula_muro x WHERE x.compartida_de = b.id AND x.retirada_at IS NULL) AS compartidos,
       (SELECT count(*)::int FROM aula_muro_vistas v WHERE v.muro_id = b.id) AS vistas,
       (SELECT COALESCE(sum(v.aperturas), 0)::int FROM aula_muro_vistas v WHERE v.muro_id = b.id) AS aperturas,
       (SELECT count(*)::int FROM aula_muro_vistas v WHERE v.muro_id = b.id AND v.lectura_ms > 0) AS medidas,
       (SELECT count(*)::int FROM aula_muro_vistas v WHERE v.muro_id = b.id AND v.lectura_ms >= ${LECTURA_MS}) AS lecturas,
       ((SELECT count(*) FROM aula_muro_reacciones r WHERE r.muro_id = b.id AND r.tipo <> 'guardado' AND r.user_id <> b.user_id
            AND r.created_at < b.created_at + interval '90 minutes')
        + (SELECT count(*) FROM aula_muro_respuestas r WHERE r.muro_id = b.id AND r.retirada_at IS NULL AND r.user_id <> b.user_id
            AND r.created_at < b.created_at + interval '90 minutes'))::int AS tempranas,
       (SELECT p.carrera_objetivo FROM aula_perfiles p WHERE p.user_id = b.user_id) AS autor_carrera,
       EXISTS (SELECT 1 FROM aula_perfil_experiencia e WHERE e.user_id = b.user_id) AS autor_experiencia,
       ((SELECT count(*) FROM aula_muro_reacciones r WHERE r.muro_id = b.id AND r.created_at >= $6)
        + (SELECT count(*) FROM aula_muro_respuestas r WHERE r.muro_id = b.id AND r.created_at >= $6 AND r.retirada_at IS NULL))::int AS recientes,
       (SELECT count(*)::int FROM aula_muro_adjuntos a WHERE a.muro_id = b.id AND a.clase = 'imagen') AS imagenes,
       (SELECT count(*)::int FROM aula_muro_adjuntos a WHERE a.muro_id = b.id AND a.clase = 'pdf') AS pdfs,
       (SELECT count(*)::int FROM aula_muro p WHERE p.user_id = b.user_id AND p.id < b.id) AS previas_autor,
       EXISTS (SELECT 1 FROM aula_seguimientos s WHERE s.seguidor_id = $1 AND s.seguido_id = b.user_id) AS sigo,
       EXISTS (SELECT 1 FROM aula_seguimientos s WHERE s.seguidor_id = b.user_id AND s.seguido_id = $1) AS me_sigue,
       (SELECT v.primera_at FROM aula_muro_vistas v WHERE v.muro_id = b.id AND v.user_id = $1) AS mi_vista,
       EXISTS (SELECT 1 FROM aula_muro_reacciones r WHERE r.muro_id = b.id AND r.user_id = $1 AND r.tipo <> 'guardado') AS reaccione,
       EXISTS (SELECT 1 FROM aula_muro_respuestas r WHERE r.muro_id = b.id AND r.user_id = $1) AS comente
     FROM base b JOIN aula_users u ON u.id = b.user_id`,
    [
      user.id, corte, new Date(corte.getTime() - VENTANA_DIAS * 86_400_000),
      new Date(now.getTime() - 3 * 86_400_000), area, new Date(now.getTime() - 6 * 3_600_000),
    ],
  );
}

/** Una página del muro «Para ti»: ids en orden y el motivo de cada una. */
export async function ordenarParaTi(db, user, { area = null, corte, pagina = 0, porPagina = 15, now = new Date() }) {
  const [filas, ctx] = await Promise.all([candidatas(db, user, { area, corte, now }), contextoDe(db, user, now)]);
  const ahora = now.getTime();
  const orden = diversificar(filas.map((c) => puntuar(c, ctx, ahora)));
  const desde = pagina * porPagina;
  const pag = orden.slice(desde, desde + porPagina);
  return {
    ids: pag.map((x) => x.id),
    motivos: new Map(pag.filter((x) => x.motivo).map((x) => [x.id, x.motivo])),
    hayMas: orden.length > desde + porPagina,
  };
}
