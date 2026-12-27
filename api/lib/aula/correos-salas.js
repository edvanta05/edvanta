/**
 * ============================================================
 *  correos-salas.js — Correos de las salas de estudio, los grupos de
 *  proyecto y Edvanta en territorio
 *
 *  ESTÁN APAGADOS. Son dos envíos automáticos con su interruptor en el
 *  panel (Correos › Automáticos y campañas). Una variable de entorno con
 *  «simular» (cuenta, no envía), «enviar» o «apagado» manda sobre el panel:
 *
 *   ciclo-salas                CORREOS_SALAS
 *   convocatorias-iniciativas  CORREO_CONVOCATORIAS
 *
 *  CICLO DE LAS SALAS Y LOS GRUPOS (correrCicloSalas). Responden a algo que
 *  la persona hizo: unirse a una sala, confirmar una sesión, entrar al
 *  equipo de un proyecto. No venden cursos.
 *
 *   1. sala-bienvenida     1 hora después de unirse (o de crear la sala,
 *                          con otro texto para quien la organiza).
 *   2. sala-primer-aporte  a los 3 días, si todavía no ha escrito en la sala.
 *   3. sala-sesion         entre 26 y 2 horas antes de una sesión que
 *                          confirmó. Es un recordatorio: no lleva nada más.
 *   4. sala-semana         a quien lleva 14 días sin escribir en una sala
 *                          que sí se movió (5 mensajes o más de otras
 *                          personas en 7 días). Una vez al mes por sala, y
 *                          solo cifras: nunca lo que escribió otra persona.
 *   5. grupo-bienvenida    1 hora después de entrar al equipo de un proyecto,
 *                          con lo que le toca según su rol.
 *   6. grupo-publicado     cuando el proyecto se publica: la constancia y
 *                          cómo mostrarlo.
 *
 *  La bienvenida, el primer aporte, el resumen y los dos del grupo llevan
 *  la invitación a Edvanta en territorio: un botón «Quiero participar» que
 *  abre la página de interés firmada (iniciativas.js). Solo quien marca
 *  una línea y confirma queda en la lista de esa línea.
 *
 *  CONVOCATORIAS (correrConvocatorias). Cuando administración pasa una
 *  iniciativa a «convocatoria» (con fecha, cupos, responsable y lugar
 *  reales), sale un correo a quienes levantaron la mano en su línea. Uno
 *  por iniciativa y persona. Los cupos se piden por WhatsApp: Karla los
 *  confirma uno por uno.
 *
 *  CUIDADOS
 *   · Solo cuenta lo de los últimos días (VENTANA): encender el envío no
 *     manda una avalancha a quien se unió hace meses.
 *   · Nunca a quien se dio de baja, rebotó o se quejó, ni al equipo de
 *     Edvanta. El recordatorio de una sesión confirmada sí llega a quien
 *     se dio de baja de lo comercial (lo pidió al confirmar), pero no a un
 *     correo que rebota o que se quejó.
 *   · Un correo del ciclo por persona cada 24 horas (el recordatorio de
 *     sesión no espera), de 8:00 a 20:00 en Bogotá y con tope por vuelta.
 *   · Cada envío se reserva en embudo_correos: nunca dos veces el mismo.
 *     Si el servicio de correo rechaza uno, se libera y la vuelta se
 *     detiene (suele ser el límite de envío).
 *   · Los enlaces de baja y de interés van a la API (API_URL): en
 *     edvanta.co, /api no responde.
 * ============================================================
 */
import { many, one } from './db.js';
import {
  boton, cartaCorreo, conUtm, destacado, divisor, enlace, esc, etiqueta, filas, lista, nota, parrafo, pasos, recuadro, saludo, subtitulo,
} from './correo-diseno.js';
import { enlaceDeBaja } from './bajas.js';
import { HORARIO_DE_ENVIO, horaEnBogota, primerNombre } from './campana-gestion-calidad.js';
import { AREAS } from './comunidad.js';
import { RETO_SEMANAL } from './salas.js';
import { TIPOS } from './proyectos.js';
import { CLAVES_DE_LINEA, LINEAS, PROGRAMA, enlaceDeIniciativas } from './iniciativas.js';

const HORA = 3600_000;
const DIA = 24 * HORA;
export const CICLO = Object.freeze({ id: 'ciclo-salas', tope: 40, ventanaDias: 7, descansoHoras: 24 });
export const CONVOCATORIAS = Object.freeze({ id: 'convocatorias-iniciativas', plantilla: 'iniciativa-convocatoria', tope: 40 });
export const PLANTILLAS_DEL_CICLO = Object.freeze([
  'sala-bienvenida', 'sala-primer-aporte', 'sala-sesion', 'sala-semana', 'grupo-bienvenida', 'grupo-publicado',
]);
const WA_NUMERO = '573006332244';
const wa = (mensaje) => `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(mensaje)}`;

const sinBarra = (u) => String(u || 'https://edvanta.co').replace(/\/+$/, '');
const mayuscula = (t) => t.charAt(0).toLocaleUpperCase('es') + t.slice(1);
/** «Laura, ya eres parte…» o, sin nombre, «Ya eres parte…». */
const asuntoPara = (n, resto) => (n ? `${n}, ${resto}` : mayuscula(resto));
export const fechaYHora = (iso) => new Date(iso).toLocaleString('es-CO', {
  weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'America/Bogota',
}).replace(/\s/g, ' ');
const urlDeSala = (sitio, id, ver) => `${sitio}/aula/salas/${id}${ver ? `?${ver}` : ''}`;
const urlDeProyecto = (sitio, id) => `${sitio}/aula/proyectos/${id}`;
const cabeceras = (bajaUrl) => (bajaUrl ? { 'List-Unsubscribe': `<${bajaUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } : undefined);

/* ── Bloques comunes ────────────────────────────────────────── */

/**
 * La invitación a Edvanta en territorio. Sin fechas ni cupos: esos solo
 * salen en la convocatoria de una iniciativa real.
 */
export function bloqueTerritorio(interesUrl, { campana, contenido }) {
  if (!interesUrl) return '';
  const lineas = CLAVES_DE_LINEA.map((c) => `${destacado(LINEAS[c].corto)}. ${LINEAS[c].resumen}`);
  return [
    divisor(),
    etiqueta(PROGRAMA.nombre),
    subtitulo(PROGRAMA.lema),
    parrafo('Además de estudiar, la comunidad sale a trabajar con quienes más lo necesitan. Estas son las líneas en las que estamos armando jornadas:'),
    lista(lineas),
    parrafo('Marca las que te interesan y te escribimos cuando haya una con fecha, lugar y cupos. Siempre con un químico farmacéutico responsable y sin datos de pacientes.'),
    boton('Quiero participar', conUtm(interesUrl, campana, `${contenido}-territorio`)),
  ].join('');
}

const opcionesDeComunidad = (sitio) => ({
  certificado: {
    titulo: 'Estudia con certificado',
    texto: 'Lo que hablas en la sala, con un curso completo, actividades revisadas y certificado verificable con código y QR.',
    accion: 'Ver los cursos',
    url: `${sitio}/cursos`,
  },
  whatsapp: {
    titulo: '¿Quieres proponer una iniciativa?',
    texto: 'Si tu institución, tu comunidad o tu universidad necesita una jornada, escríbenos por WhatsApp al 300 633 2244.',
    accion: 'Escribir por WhatsApp',
    url: wa('Hola, Karla. Quiero proponer una iniciativa para Edvanta en territorio.'),
  },
});

function armar({ sitio, asunto, pre, hero, imagen, cuerpo, contenido, bajaUrl, motivo, marketing = true, firmado = true }) {
  const html = cartaCorreo({
    siteUrl: sitio, asunto, pre, hero, imagen, cuerpo, campana: CICLO.id, contenido, marketing, firmado, bajaUrl, motivo,
    opciones: opcionesDeComunidad(sitio),
  });
  return { subject: asunto, html, headers: marketing ? cabeceras(bajaUrl) : undefined };
}

/* ── 1 · Bienvenida a la sala ───────────────────────────────── */

/**
 * @param d { nombre, sala: { id, nombre, descripcion, meta, area, deEdvanta, integrantes }, anfitrion, sesion?: { titulo, iniciaEl, minutos } }
 * @param ctx { siteUrl, bajaUrl, interesUrl }
 */
export function correoBienvenidaSala(d, { siteUrl, bajaUrl, interesUrl } = {}) {
  const sitio = sinBarra(siteUrl);
  const n = primerNombre(d.nombre);
  const s = d.sala;
  const u = (url, que) => conUtm(url, CICLO.id, que);
  const sala = u(urlDeSala(sitio, s.id, s.deEdvanta ? 'ver=ruta' : 'ver=conversacion'), 'boton');
  const area = AREAS[s.area] || 'la comunidad';
  const sesion = d.sesion
    ? recuadro(`${etiqueta('Próxima sesión')}${subtitulo(esc(d.sesion.titulo))}${parrafo(`${mayuscula(fechaYHora(d.sesion.iniciaEl))}, hora de Colombia, ${d.sesion.minutos} minutos. Confírmala en la sala y te recordamos el día antes.`, 'margin:0;')}`)
    : '';

  if (d.anfitrion) {
    const asunto = asuntoPara(n, `tu sala ${s.nombre} ya está abierta`);
    return armar({
      sitio, asunto, contenido: 'sala-bienvenida-anfitrion', bajaUrl,
      pre: 'Tres cosas que hacen que una sala se llene en su primera semana.',
      hero: { tono: 'menta', antes: 'Salas de estudio', titulo: `Abriste la sala ${esc(s.nombre)}`, texto: 'Las salas que se llenan tienen tres cosas desde la primera semana: una meta clara, una primera sesión y una pregunta abierta.', accion: { texto: 'Organizar mi sala', url: sala } },
      motivo: `Recibes este correo porque abriste la sala ${s.nombre} en el aula de Edvanta.`,
      cuerpo: [
        saludo(d.nombre),
        parrafo(`Gracias por abrir un espacio de ${esc(area.toLowerCase())} en la comunidad. Esto es lo que más ayuda a que la gente llegue y se quede:`),
        pasos([
          { titulo: 'Escribe la meta', texto: 'Una frase: qué quieren lograr juntos este mes. Se ve arriba de la sala.' },
          { titulo: 'Programa la primera sesión', texto: 'Con fecha, hora y un enlace de Meet, Zoom, Teams o Jitsi. Quien confirma recibe un recordatorio.' },
          { titulo: 'Abre con una pregunta', texto: `En el canal Casos o en Dudas. El reto de cada semana son ${RETO_SEMANAL} aportes por persona.` },
        ]),
        boton('Organizar mi sala', sala),
        nota('Comparte el enlace de la sala con tus colegas: para entrar solo necesitan su cuenta del aula. Y recuerda: en la sala no compartimos datos que identifiquen a pacientes.'),
        bloqueTerritorio(interesUrl, { campana: CICLO.id, contenido: 'sala-bienvenida-anfitrion' }),
      ].join(''),
    });
  }

  const asunto = asuntoPara(n, `ya eres parte de la sala ${s.nombre}`);
  return armar({
    sitio, asunto, contenido: 'sala-bienvenida', bajaUrl,
    pre: s.descripcion || `Una sala de ${area.toLowerCase()} para estudiar con colegas.`,
    hero: { tono: 'lila', antes: 'Salas de estudio', titulo: `Te damos la bienvenida a la sala ${esc(s.nombre)}`, texto: esc(s.descripcion || `Un espacio de ${area.toLowerCase()} para estudiar con colegas, resolver casos y preparar sesiones juntos.`), accion: { texto: 'Entrar a la sala', url: sala } },
    imagen: { src: `${sitio}/img/correos/bienvenida-estudio.jpg`, alt: 'Química farmacéutica estudia con una tableta en una biblioteca', url: sala },
    motivo: `Recibes este correo porque te uniste a la sala ${s.nombre} en el aula de Edvanta.`,
    cuerpo: [
      saludo(d.nombre),
      parrafo(`Qué bueno tenerte. ${s.integrantes > 1 ? `Ya son ${s.integrantes} colegas en la sala.` : 'Eres de las primeras personas en la sala.'}${s.meta ? ` La meta del grupo: ${destacado(esc(s.meta))}.` : ''}`),
      subtitulo('Cómo se trabaja aquí'),
      filas([
        ...(s.deEdvanta ? [{ titulo: 'La ruta', texto: 'Temas y artículos científicos seleccionados para la sala. Márcalos a medida que avanzas.' }] : []),
        { titulo: 'General', texto: 'Para presentarte y conversar con el grupo.' },
        { titulo: 'Casos', texto: 'Casos de tu práctica para analizar juntos, sin datos que identifiquen a nadie.' },
        { titulo: 'Dudas', texto: 'Preguntas puntuales, también las de los cuestionarios.' },
      ]),
      parrafo(`El reto de cada semana: ${destacado(`${RETO_SEMANAL} aportes`)}. Una pregunta, una respuesta o un artículo cuentan.`),
      sesion,
      boton('Entrar a la sala', sala),
      bloqueTerritorio(interesUrl, { campana: CICLO.id, contenido: 'sala-bienvenida' }),
    ].join(''),
  });
}

/* ── 2 · El primer aporte ───────────────────────────────────── */

export function correoPrimerAporte(d, { siteUrl, bajaUrl, interesUrl } = {}) {
  const sitio = sinBarra(siteUrl);
  const n = primerNombre(d.nombre);
  const s = d.sala;
  const u = (url, que) => conUtm(url, CICLO.id, que);
  const dudas = u(urlDeSala(sitio, s.id, 'ver=conversacion&canal=dudas'), 'dudas');
  const casos = u(urlDeSala(sitio, s.id, 'ver=conversacion&canal=casos'), 'casos');
  const general = u(urlDeSala(sitio, s.id, 'ver=conversacion&canal=general'), 'general');
  const asunto = asuntoPara(n, `tu primer aporte en ${s.nombre} toma dos minutos`);
  return armar({
    sitio, asunto, contenido: 'sala-primer-aporte', bajaUrl,
    pre: 'Tres formas fáciles de empezar a participar.',
    hero: { tono: 'menta', antes: s.nombre, titulo: 'Tu primer aporte toma dos minutos', texto: 'Las personas que escriben en su primera semana son las que más aprovechan la sala. No tiene que ser perfecto.', accion: { texto: 'Responder una duda', url: dudas } },
    motivo: `Recibes este correo porque te uniste a la sala ${s.nombre} en el aula de Edvanta.`,
    cuerpo: [
      saludo(d.nombre),
      parrafo('Te uniste hace unos días y todavía no has escrito. Elige una de estas tres:'),
      pasos([
        { titulo: 'Preséntate', texto: `En General: dónde trabajas o estudias y qué quieres aprender. <a href="${esc(general)}" target="_blank">Ir a General</a>.` },
        { titulo: 'Responde una duda', texto: `En Dudas siempre hay alguien esperando. Lo que sabes le sirve a otra persona. <a href="${esc(dudas)}" target="_blank">Ir a Dudas</a>.` },
        { titulo: 'Trae un caso', texto: `En Casos: qué pasó, qué hiciste y qué te quedó en duda, sin nombres ni documentos. <a href="${esc(casos)}" target="_blank">Ir a Casos</a>.` },
      ]),
      boton('Responder una duda', dudas),
      bloqueTerritorio(interesUrl, { campana: CICLO.id, contenido: 'sala-primer-aporte' }),
    ].join(''),
  });
}

/* ── 3 · Recordatorio de la sesión ──────────────────────────── */

export function correoSesion(d, { siteUrl } = {}) {
  const sitio = sinBarra(siteUrl);
  const s = d.sala;
  const ses = d.sesion;
  const sala = conUtm(urlDeSala(sitio, s.id, 'ver=conversacion'), CICLO.id, 'sesion');
  const cuando = mayuscula(fechaYHora(ses.iniciaEl));
  const asunto = `Recordatorio: ${ses.titulo}`;
  return armar({
    sitio, asunto, contenido: 'sala-sesion', marketing: false, firmado: false,
    pre: `${cuando}, hora de Colombia, en la sala ${s.nombre}.`,
    hero: { tono: 'marino', antes: `Sala ${esc(s.nombre)}`, titulo: esc(ses.titulo), texto: `${esc(cuando)}, hora de Colombia · ${ses.minutos} minutos.`, accion: { texto: 'Abrir la sala', url: sala } },
    motivo: `Recibes este recordatorio porque confirmaste esta sesión en la sala ${s.nombre}.`,
    cuerpo: [
      saludo(d.nombre),
      parrafo('Te esperamos en la sesión que confirmaste. El enlace para entrar está en la sala, junto a la sesión.'),
      lista([
        'Llega con una pregunta o un caso preparado: la sesión rinde más.',
        'Si no puedes ir, quita tu confirmación en la sala para que el grupo lo sepa.',
      ]),
      boton('Abrir la sala', sala),
    ].join(''),
  });
}

/* ── 4 · Lo que pasó en la sala ─────────────────────────────── */

export function correoSemanaSala(d, { siteUrl, bajaUrl, interesUrl } = {}) {
  const sitio = sinBarra(siteUrl);
  const n = primerNombre(d.nombre);
  const s = d.sala;
  const c = d.cifras;
  const sala = conUtm(urlDeSala(sitio, s.id, 'ver=conversacion'), CICLO.id, 'boton');
  const asunto = asuntoPara(n, `en ${s.nombre} hubo ${c.mensajes7} mensajes esta semana`);
  const filasDeCifras = [
    { titulo: 'Mensajes en los últimos 7 días', dato: String(c.mensajes7) },
    { titulo: 'Colegas en la sala', dato: String(c.integrantes) },
    ...(c.nuevos7 ? [{ titulo: 'Llegaron esta semana', dato: String(c.nuevos7) }] : []),
  ];
  return armar({
    sitio, asunto, contenido: 'sala-semana', bajaUrl,
    pre: 'La sala siguió moviéndose. Esto es lo que te perdiste.',
    hero: { tono: 'lila', antes: s.nombre, titulo: 'La sala siguió moviéndose', texto: 'Te contamos en cifras lo que pasó. Lo que escribió cada persona está dentro de la sala.', accion: { texto: 'Volver a la sala', url: sala } },
    motivo: `Recibes este correo porque eres parte de la sala ${s.nombre} en el aula de Edvanta.`,
    cuerpo: [
      saludo(d.nombre),
      parrafo('Hace un par de semanas que no pasas por la sala. Mientras tanto:'),
      filas(filasDeCifras),
      d.sesion ? recuadro(`${etiqueta('Próxima sesión')}${subtitulo(esc(d.sesion.titulo))}${parrafo(`${mayuscula(fechaYHora(d.sesion.iniciaEl))}, hora de Colombia.`, 'margin:0;')}`) : '',
      boton('Volver a la sala', sala),
      nota('Si ya no quieres estar en esta sala, puedes salir desde la misma sala. Te dejamos de escribir sobre ella.'),
      bloqueTerritorio(interesUrl, { campana: CICLO.id, contenido: 'sala-semana' }),
    ].join(''),
  });
}

/* ── 5 · Bienvenida al grupo de proyecto ────────────────────── */

const LO_QUE_TE_TOCA = {
  lider: [
    { titulo: 'Arma el plan', texto: 'Reparte las secciones y las tareas, y pon la fecha de cierre del borrador.' },
    { titulo: 'Cuida las fuentes', texto: 'Cada fuente la verifica una persona distinta de quien la agregó. Mínimo tres, con DOI.' },
    { titulo: 'Firma quien cumple', texto: 'Autor es quien cumple los cuatro criterios del ICMJE y aceptó el acuerdo. Los demás reciben constancia de participación.' },
  ],
  autor: [
    { titulo: 'Acepta el acuerdo de autoría', texto: 'Está en la sala del proyecto. Sin él no puedes firmar.' },
    { titulo: 'Toma tu sección', texto: 'Escribe con fuentes primarias y verifica las de tus colegas.' },
    { titulo: 'Los cuatro criterios', texto: 'Aportar al diseño o a los datos, escribir o revisar, aprobar la versión final y responder por el trabajo (ICMJE).' },
  ],
  par: [
    { titulo: 'Lee el documento completo', texto: 'Cuando el equipo lo envíe a revisión de pares, se cierra para editar.' },
    { titulo: 'Usa la lista de revisión', texto: 'Pregunta clara, fuentes primarias, conclusiones que salen de la evidencia, límites y nada de datos de pacientes.' },
    { titulo: 'Aprueba o pide cambios', texto: 'Con comentarios concretos. Se necesitan dos pares que no escribieron el documento.' },
  ],
  clinica: [
    { titulo: 'Revisión clínica', texto: 'Después de los pares, confirmas que lo que dice el documento es seguro para la práctica.' },
    { titulo: 'Sin dosis individuales', texto: 'El documento no debe recomendar dosis a una persona ni traer datos de pacientes.' },
    { titulo: 'Firma', texto: 'Con tu aprobación, el proyecto se publica y cada integrante recibe su constancia.' },
  ],
};
const ROL = { lider: 'líder', autor: 'autor', par: 'par revisor', clinica: 'revisión clínica' };

export function correoBienvenidaGrupo(d, { siteUrl, bajaUrl, interesUrl } = {}) {
  const sitio = sinBarra(siteUrl);
  const n = primerNombre(d.nombre);
  const p = d.proyecto;
  const rol = LO_QUE_TE_TOCA[d.rol] ? d.rol : 'autor';
  const url = conUtm(urlDeProyecto(sitio, p.id), CICLO.id, 'boton');
  const tipo = TIPOS[p.tipo] || 'Proyecto';
  const asunto = asuntoPara(n, `ya estás en el equipo de «${p.titulo}»`);
  return armar({
    sitio, asunto, contenido: `grupo-bienvenida-${rol}`, bajaUrl,
    pre: `Entraste como ${ROL[rol]}. Esto es lo que te toca.`,
    hero: { tono: 'ciruela', antes: esc(tipo), titulo: esc(p.titulo), texto: `Entraste al equipo como ${ROL[rol]}. Un trabajo en grupo que termina publicado, con constancia para cada integrante.`, accion: { texto: 'Abrir el proyecto', url } },
    imagen: { src: `${sitio}/img/correos/instituciones-equipo.jpg`, alt: 'Tres profesionales de la salud caminan por un edificio luminoso', url },
    motivo: `Recibes este correo porque entraste al equipo del proyecto «${p.titulo}» en el aula de Edvanta.`,
    cuerpo: [
      saludo(d.nombre),
      p.objetivo ? parrafo(`El objetivo del proyecto: ${esc(p.objetivo)}`) : '',
      subtitulo('Lo que te toca'),
      pasos(LO_QUE_TE_TOCA[rol]),
      boton('Abrir el proyecto', url),
      nota('Las decisiones del equipo quedan en la sala del proyecto: así cualquiera puede ver quién hizo qué y cuándo.'),
      bloqueTerritorio(interesUrl, { campana: CICLO.id, contenido: 'grupo-bienvenida' }),
    ].join(''),
  });
}

/* ── 6 · El proyecto se publicó ─────────────────────────────── */

const CONSTANCIA = { autoria: 'autoría', participacion: 'participación', revision: 'revisión' };

export function correoGrupoPublicado(d, { siteUrl, bajaUrl, interesUrl } = {}) {
  const sitio = sinBarra(siteUrl);
  const n = primerNombre(d.nombre);
  const p = d.proyecto;
  const url = conUtm(urlDeProyecto(sitio, p.id), CICLO.id, 'boton');
  const asunto = asuntoPara(n, `«${p.titulo}» ya está publicado`);
  const compartir = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${sitio}/aula/proyectos/${p.id}`)}`;
  return armar({
    sitio, asunto, contenido: 'grupo-publicado', bajaUrl,
    pre: d.constancia ? `Tu constancia de ${CONSTANCIA[d.constancia.tipo] || 'participación'} ya está lista.` : 'El trabajo del equipo ya está publicado.',
    hero: { tono: 'marino', antes: 'Proyecto publicado', titulo: esc(p.titulo), texto: 'Pasó la revisión de pares y la revisión clínica. Gracias por hacerlo posible.', accion: { texto: 'Ver el proyecto', url } },
    motivo: `Recibes este correo porque fuiste parte del equipo del proyecto «${p.titulo}» en el aula de Edvanta.`,
    cuerpo: [
      saludo(d.nombre),
      parrafo('Lo lograron. Un trabajo que empezó como una pregunta ya está publicado y respaldado por fuentes verificadas.'),
      d.constancia ? recuadro(`${etiqueta('Tu constancia')}${subtitulo(`Constancia de ${CONSTANCIA[d.constancia.tipo] || 'participación'}`)}${parrafo(`Código ${destacado(esc(d.constancia.codigo))}. Puedes mostrarla en tu perfil del aula desde la sala del proyecto.`, 'margin:0;')}`) : '',
      subtitulo('Que se vea tu trabajo'),
      lista([
        'Agrégalo a la sección de experiencia o de publicaciones de tu hoja de vida.',
        `Compártelo en LinkedIn y etiqueta a tu equipo. <a href="${esc(compartir)}" target="_blank">Compartir en LinkedIn</a>.`,
        'Propón el siguiente proyecto: las mejores preguntas salen de lo que acabas de investigar.',
      ]),
      boton('Ver el proyecto', url),
      bloqueTerritorio(interesUrl, { campana: CICLO.id, contenido: 'grupo-publicado' }),
    ].join(''),
  });
}

/* ── Convocatoria de una iniciativa ─────────────────────────── */

/**
 * @param d { nombre, iniciativa: vista de iniciativas.js }
 * @param ctx { siteUrl, bajaUrl }
 */
export function correoConvocatoria(d, { siteUrl, bajaUrl } = {}) {
  const sitio = sinBarra(siteUrl);
  const n = primerNombre(d.nombre);
  const i = d.iniciativa;
  const linea = LINEAS[i.linea];
  const dondeTexto = i.modalidad === 'virtual'
    ? 'En línea'
    : [i.lugar, i.municipio, i.departamento].filter(Boolean).join(', ');
  const cuando = `${mayuscula(fechaYHora(i.iniciaEl))}, hora de Colombia${i.horas ? ` · ${String(i.horas).replace('.', ',')} ${Number(i.horas) === 1 ? 'hora' : 'horas'}` : ''}`;
  const quiero = wa(`Hola, Karla. ${n ? `Soy ${n}. ` : ''}Quiero un cupo en «${i.titulo}» (${cuando}).`);
  const asunto = asuntoPara(n, `convocatoria: ${i.titulo}`);
  const datos = [
    { titulo: 'Cuándo', texto: esc(cuando) },
    { titulo: 'Dónde', texto: esc(dondeTexto) },
    { titulo: 'Cupos', texto: `${i.cupos}. Se confirman por orden de respuesta y según los requisitos.` },
    { titulo: 'Responsable de la jornada', texto: esc(i.responsable) },
    ...(i.aliado ? [{ titulo: 'Con', texto: esc(i.aliado) }] : []),
    ...(i.requisitos ? [{ titulo: 'Requisitos', texto: esc(i.requisitos) }] : []),
  ];
  const html = cartaCorreo({
    siteUrl: sitio,
    asunto,
    pre: `${linea.nombre}. ${cuando}.`,
    hero: { tono: 'menta', antes: `${PROGRAMA.nombre} · ${esc(linea.corto)}`, titulo: esc(i.titulo), texto: esc(cuando), accion: { texto: 'Quiero un cupo', url: quiero } },
    imagen: { src: `${sitio}/img/correos/contigo-comunidad.jpg`, alt: 'Personas de una comunidad reunidas' },
    cuerpo: [
      saludo(d.nombre),
      parrafo(`Te escribo porque marcaste que querías participar en ${destacado(esc(linea.nombre.toLowerCase()))}. Ya hay una jornada con fecha:`),
      parrafo(esc(i.descripcion)),
      filas(datos),
      recuadro(`${etiqueta('Cómo cuidamos a las personas')}${parrafo(esc(linea.cuidado), 'margin:0;')}`),
      boton('Quiero un cupo', quiero),
      nota('El cupo se pide por WhatsApp y te lo confirmo personalmente, con los detalles del encuentro. Si no puedes esta vez, seguirás recibiendo las próximas convocatorias de esta línea.'),
    ].join(''),
    campana: CONVOCATORIAS.id,
    contenido: i.linea,
    marketing: true,
    bajaUrl,
    motivo: `Recibes este correo porque pediste las convocatorias de ${linea.nombre.toLowerCase()} de ${PROGRAMA.nombre}.`,
    opciones: {
      certificado: null,
      whatsapp: { titulo: '¿Tienes preguntas?', texto: 'Escríbeme por WhatsApp al 300 633 2244 antes de pedir tu cupo.', url: quiero },
    },
  });
  return { subject: asunto, html, headers: cabeceras(bajaUrl) };
}

/* ── Envío ──────────────────────────────────────────────────── */

const ACTIVO = `u.deleted_at IS NULL AND u.status = 'active' AND u.role <> 'admin'`;
const SIN_BAJA = 'NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = lower(u.email))';
const SIN_REBOTE = "NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = lower(u.email) AND b.origen IN ('rebote', 'queja'))";
const ya = (plantilla, clave) => `NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email) AND ec.plantilla = '${plantilla}' AND ec.clave = ${clave})`;
// Un correo del ciclo por persona cada 24 horas ($1 es «ahora menos 24 horas»).
const DESCANSO = `NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email)
   AND ec.plantilla = ANY(ARRAY['sala-bienvenida', 'sala-primer-aporte', 'sala-semana', 'grupo-bienvenida', 'grupo-publicado']) AND ec.created_at > $1)`;

const proximaSesion = (db, salaId, now) => one(
  db,
  `SELECT titulo, inicia_at AS "iniciaEl", minutos FROM aula_sala_sesiones
    WHERE sala_id = $1 AND cancelada_at IS NULL AND inicia_at > $2 ORDER BY inicia_at LIMIT 1`,
  [salaId, now],
);

/** Quién recibiría cada correo hoy. Solo lee. */
export async function candidatosDelCiclo(db, { now = new Date(), tope = CICLO.tope } = {}) {
  const descanso = new Date(now - CICLO.descansoHoras * HORA);
  const ventana = new Date(now - CICLO.ventanaDias * DIA);
  const [bienvenidas, primeros, sesiones, semanas, grupos, publicados] = await Promise.all([
    many(db, `
      SELECT u.email, u.first_name, s.id AS sala_id, s.nombre, s.descripcion, s.meta, s.area, s.clave, m.rol,
             (SELECT count(*)::int FROM aula_sala_miembros x WHERE x.sala_id = s.id) AS integrantes
        FROM aula_sala_miembros m
        JOIN aula_users u ON u.id = m.user_id AND ${ACTIVO}
        JOIN aula_salas s ON s.id = m.sala_id AND s.archivada_at IS NULL
       WHERE m.created_at >= $2 AND m.created_at <= $3
         AND ${SIN_BAJA} AND ${ya('sala-bienvenida', 's.id::text')} AND ${DESCANSO}
       ORDER BY m.created_at LIMIT $4`, [descanso, ventana, new Date(now - HORA), tope]),
    many(db, `
      SELECT u.email, u.first_name, s.id AS sala_id, s.nombre
        FROM aula_sala_miembros m
        JOIN aula_users u ON u.id = m.user_id AND ${ACTIVO}
        JOIN aula_salas s ON s.id = m.sala_id AND s.archivada_at IS NULL
       WHERE m.rol = 'miembro' AND m.created_at >= $2 AND m.created_at <= $3
         AND NOT EXISTS (SELECT 1 FROM aula_sala_mensajes x WHERE x.sala_id = s.id AND x.user_id = u.id)
         AND EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email) AND ec.plantilla = 'sala-bienvenida' AND ec.clave = s.id::text AND ec.enviado)
         AND ${SIN_BAJA} AND ${ya('sala-primer-aporte', 's.id::text')} AND ${DESCANSO}
       ORDER BY m.created_at LIMIT $4`, [descanso, new Date(now - (CICLO.ventanaDias + 3) * DIA), new Date(now - 3 * DIA), tope]),
    many(db, `
      SELECT u.email, u.first_name, ses.id AS sesion_id, ses.titulo, ses.inicia_at, ses.minutos, s.id AS sala_id, s.nombre
        FROM aula_sala_asistentes a
        JOIN aula_sala_sesiones ses ON ses.id = a.sesion_id AND ses.cancelada_at IS NULL AND ses.inicia_at BETWEEN $1 AND $2
        JOIN aula_salas s ON s.id = ses.sala_id AND s.archivada_at IS NULL
        JOIN aula_sala_miembros m ON m.sala_id = s.id AND m.user_id = a.user_id
        JOIN aula_users u ON u.id = a.user_id AND ${ACTIVO}
       WHERE ${SIN_REBOTE} AND ${ya('sala-sesion', 'ses.id::text')}
       ORDER BY ses.inicia_at LIMIT $3`, [new Date(now.getTime() + 2 * HORA), new Date(now.getTime() + 26 * HORA), tope]),
    many(db, `
      SELECT u.email, u.first_name, s.id AS sala_id, s.nombre,
             (SELECT count(*)::int FROM aula_sala_miembros x WHERE x.sala_id = s.id) AS integrantes,
             (SELECT count(*)::int FROM aula_sala_miembros x WHERE x.sala_id = s.id AND x.created_at >= $3) AS nuevos7,
             (SELECT count(*)::int FROM aula_sala_mensajes x WHERE x.sala_id = s.id AND x.user_id <> u.id AND x.retirado_at IS NULL AND x.created_at >= $3) AS mensajes7
        FROM aula_sala_miembros m
        JOIN aula_users u ON u.id = m.user_id AND ${ACTIVO}
        JOIN aula_salas s ON s.id = m.sala_id AND s.archivada_at IS NULL
       WHERE m.created_at <= $2
         AND NOT EXISTS (SELECT 1 FROM aula_sala_mensajes x WHERE x.sala_id = s.id AND x.user_id = u.id AND x.created_at > $2)
         AND (SELECT count(*) FROM aula_sala_mensajes x WHERE x.sala_id = s.id AND x.user_id <> u.id AND x.retirado_at IS NULL AND x.created_at >= $3) >= 5
         AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email) AND ec.plantilla = 'sala-semana'
                          AND ec.clave LIKE s.id::text || ':%' AND ec.created_at > $4)
         AND ${SIN_BAJA} AND ${DESCANSO}
       ORDER BY s.id, m.created_at LIMIT $5`, [descanso, new Date(now - 14 * DIA), new Date(now - 7 * DIA), new Date(now - 30 * DIA), tope]),
    many(db, `
      SELECT u.email, u.first_name, p.id AS proyecto_id, p.titulo, p.tipo, p.objetivo, e.rol
        FROM aula_proyecto_equipo e
        JOIN aula_users u ON u.id = e.user_id AND ${ACTIVO}
        JOIN aula_proyectos p ON p.id = e.proyecto_id AND p.estado NOT IN ('rechazado', 'archivado', 'publicado')
       WHERE e.created_at >= $2 AND e.created_at <= $3
         AND ${SIN_BAJA} AND ${ya('grupo-bienvenida', 'p.id::text')} AND ${DESCANSO}
       ORDER BY e.created_at LIMIT $4`, [descanso, ventana, new Date(now - HORA), tope]),
    many(db, `
      SELECT u.email, u.first_name, p.id AS proyecto_id, p.titulo, c.codigo, c.tipo AS constancia
        FROM aula_proyecto_equipo e
        JOIN aula_users u ON u.id = e.user_id AND ${ACTIVO}
        JOIN aula_proyectos p ON p.id = e.proyecto_id AND p.estado = 'publicado' AND p.publicado_at >= $2 AND p.publicado_at <= $3
        LEFT JOIN aula_constancias c ON c.proyecto_id = p.id AND c.user_id = u.id
       WHERE ${SIN_BAJA} AND ${ya('grupo-publicado', 'p.id::text')} AND ${DESCANSO}
       ORDER BY p.publicado_at LIMIT $4`, [descanso, new Date(now - 14 * DIA), new Date(now - HORA), tope]),
  ]);
  return { bienvenidas, primeros, sesiones, semanas, grupos, publicados };
}

/**
 * Reserva el envío, arma el correo con sus enlaces firmados y lo manda.
 * @returns true si salió, false si ya estaba, null si el servicio lo rechazó.
 */
async function enviarUno(db, mailer, { correo, plantilla, clave, armarCon, base, secreto, conInteres = true }) {
  const { rows } = await db.query(
    `INSERT INTO embudo_correos (correo, plantilla, clave) VALUES (lower($1), $2, $3)
     ON CONFLICT (correo, plantilla, clave) DO NOTHING RETURNING id`,
    [correo, plantilla, String(clave)],
  );
  if (!rows.length) return false;
  const id = rows[0].id;
  let salio = null;
  try {
    const m = armarCon({
      bajaUrl: enlaceDeBaja(base, id, secreto),
      interesUrl: conInteres ? enlaceDeIniciativas(base, id, secreto) : null,
    });
    salio = await mailer.send({ to: correo, ...m });
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: 'Correos de salas: no salió un correo', plantilla, error: e.message }));
  }
  if (!salio) {
    await db.query('DELETE FROM embudo_correos WHERE id = $1', [id]);
    return null;
  }
  await db.query('UPDATE embudo_correos SET enviado = TRUE, resend_id = $2 WHERE id = $1', [id, typeof salio === 'string' ? salio : null]);
  return true;
}

const enHorario = (now) => {
  const h = horaEnBogota(now);
  return h >= HORARIO_DE_ENVIO.desde && h < HORARIO_DE_ENVIO.hasta;
};

/** Una vuelta del ciclo. Devuelve solo números. */
export async function correrCicloSalas(db, mailer, {
  modo = null, now = new Date(), siteUrl = 'https://edvanta.co', secreto = null, apiUrl = process.env.API_URL, tope = CICLO.tope,
} = {}) {
  if (!modo) return { modo: 'apagado', personas: 0, enviados: 0 };
  const c = await candidatosDelCiclo(db, { now, tope });
  const personas = Object.values(c).reduce((n, l) => n + l.length, 0);
  if (modo === 'simular' || !mailer || !secreto || !enHorario(now)) return { modo, personas, enviados: 0, porCorreo: cuentas(c) };

  const sitio = sinBarra(siteUrl);
  const base = sinBarra(apiUrl || siteUrl);
  const ya24 = new Set();
  let enviados = 0;
  const mandar = async (fila, plantilla, clave, armarCon, { espera = true, conInteres = true } = {}) => {
    const correo = String(fila.email).toLowerCase();
    if (enviados >= tope) return 'tope';
    if (espera && ya24.has(correo)) return false;
    const r = await enviarUno(db, mailer, { correo, plantilla, clave, armarCon, base, secreto, conInteres });
    if (r === null) return 'falla';
    if (r) { enviados += 1; if (espera) ya24.add(correo); }
    return r;
  };

  // Primero lo que tiene hora: los recordatorios de sesión.
  const vueltas = [
    ...c.sesiones.map((f) => () => mandar(f, 'sala-sesion', f.sesion_id, () => correoSesion({
      nombre: f.first_name, sala: { id: f.sala_id, nombre: f.nombre }, sesion: { titulo: f.titulo, iniciaEl: f.inicia_at, minutos: f.minutos },
    }, { siteUrl: sitio }), { espera: false, conInteres: false })),
    ...c.bienvenidas.map((f) => async () => {
      const sesion = await proximaSesion(db, f.sala_id, now);
      return mandar(f, 'sala-bienvenida', f.sala_id, (links) => correoBienvenidaSala({
        nombre: f.first_name, anfitrion: f.rol === 'anfitrion', sesion,
        sala: { id: f.sala_id, nombre: f.nombre, descripcion: f.descripcion, meta: f.meta, area: f.area, deEdvanta: Boolean(f.clave), integrantes: f.integrantes },
      }, { siteUrl: sitio, ...links }));
    }),
    ...c.grupos.map((f) => () => mandar(f, 'grupo-bienvenida', f.proyecto_id, (links) => correoBienvenidaGrupo({
      nombre: f.first_name, rol: f.rol, proyecto: { id: f.proyecto_id, titulo: f.titulo, tipo: f.tipo, objetivo: f.objetivo },
    }, { siteUrl: sitio, ...links }))),
    ...c.publicados.map((f) => () => mandar(f, 'grupo-publicado', f.proyecto_id, (links) => correoGrupoPublicado({
      nombre: f.first_name, proyecto: { id: f.proyecto_id, titulo: f.titulo }, constancia: f.codigo ? { codigo: f.codigo, tipo: f.constancia } : null,
    }, { siteUrl: sitio, ...links }))),
    ...c.primeros.map((f) => () => mandar(f, 'sala-primer-aporte', f.sala_id, (links) => correoPrimerAporte({
      nombre: f.first_name, sala: { id: f.sala_id, nombre: f.nombre },
    }, { siteUrl: sitio, ...links }))),
    ...c.semanas.map((f) => async () => {
      const sesion = await proximaSesion(db, f.sala_id, now);
      return mandar(f, 'sala-semana', `${f.sala_id}:${now.toISOString().slice(0, 10)}`, (links) => correoSemanaSala({
        nombre: f.first_name, sala: { id: f.sala_id, nombre: f.nombre }, sesion,
        cifras: { mensajes7: f.mensajes7, integrantes: f.integrantes, nuevos7: f.nuevos7 },
      }, { siteUrl: sitio, ...links }));
    }),
  ];
  for (const vuelta of vueltas) {
    const r = await vuelta();
    if (r === 'tope' || r === 'falla') break;
  }
  return { modo, personas, enviados, porCorreo: cuentas(c) };
}

const cuentas = (c) => Object.fromEntries(Object.entries(c).map(([k, l]) => [k, l.length]));

/* ── Convocatorias ──────────────────────────────────────────── */

/** Quiénes reciben la convocatoria de cada iniciativa abierta. Solo lee. */
export async function audienciaDeConvocatorias(db, { now = new Date(), tope = CONVOCATORIAS.tope } = {}) {
  return many(db, `
    SELECT i.*, lower(x.correo) AS correo,
           (SELECT u.first_name FROM aula_users u WHERE lower(u.email) = x.correo AND u.deleted_at IS NULL LIMIT 1) AS first_name
      FROM aula_iniciativas i
      JOIN aula_iniciativas_interes x ON x.linea = i.linea AND x.retirado_at IS NULL
     WHERE i.estado = 'convocatoria' AND i.inicia_at > $1
       AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = x.correo AND b.created_at >= x.created_at)
       AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE b.correo = x.correo AND b.origen IN ('rebote', 'queja'))
       AND NOT EXISTS (SELECT 1 FROM aula_users u WHERE lower(u.email) = x.correo AND u.role = 'admin')
       AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = x.correo AND ec.plantilla = $2 AND ec.clave = i.id::text)
     ORDER BY i.inicia_at, x.created_at
     LIMIT $3`, [now, CONVOCATORIAS.plantilla, tope]);
}

const vistaDeFila = (r) => ({
  id: Number(r.id), linea: r.linea, titulo: r.titulo, descripcion: r.descripcion, modalidad: r.modalidad, lugar: r.lugar, municipio: r.municipio,
  departamento: r.departamento, iniciaEl: r.inicia_at, horas: r.horas === null ? null : Number(r.horas), cupos: r.cupos, requisitos: r.requisitos,
  aliado: r.aliado, responsable: r.responsable,
});

/** Una vuelta de las convocatorias. Devuelve solo números. */
export async function correrConvocatorias(db, mailer, {
  modo = null, now = new Date(), siteUrl = 'https://edvanta.co', secreto = null, apiUrl = process.env.API_URL, tope = CONVOCATORIAS.tope,
} = {}) {
  if (!modo) return { modo: 'apagado', personas: 0, enviados: 0 };
  const personas = await audienciaDeConvocatorias(db, { now, tope });
  if (modo === 'simular' || !mailer || !secreto || !enHorario(now)) return { modo, personas: personas.length, enviados: 0 };
  const sitio = sinBarra(siteUrl);
  const base = sinBarra(apiUrl || siteUrl);
  let enviados = 0;
  for (const p of personas) {
    // Se vuelve a mirar: cerrar o cancelar detiene la tanda en curso.
    const sigue = await one(db, "SELECT 1 AS si FROM aula_iniciativas WHERE id = $1 AND estado = 'convocatoria'", [p.id]);
    if (!sigue) continue;
    const r = await enviarUno(db, mailer, {
      correo: p.correo, plantilla: CONVOCATORIAS.plantilla, clave: p.id, base, secreto, conInteres: false,
      armarCon: ({ bajaUrl }) => correoConvocatoria({ nombre: p.first_name, iniciativa: vistaDeFila(p) }, { siteUrl: sitio, bajaUrl }),
    });
    if (r === null) break;
    if (r) enviados += 1;
  }
  return { modo, personas: personas.length, enviados };
}
