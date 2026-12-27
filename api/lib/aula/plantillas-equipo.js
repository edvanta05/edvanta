/**
 * ============================================================
 *  plantillas-equipo.js — Los correos al equipo de una institución
 *
 *  Son de servicio: acompañan la capacitación que la institución pagó.
 *  No llevan precios, catálogo, ofertas ni afiliados
 *  (docs/aula/PROFESIONALES-E-INSTITUCIONES.md). El certificado va
 *  incluido y así se dice.
 *
 *   equipo-bienvenida    su institución le asignó un curso.
 *   equipo-sin-empezar   4 días después, si no ha abierto ninguna clase.
 *   equipo-fecha-limite  faltan 3 días o menos para su fecha límite.
 *   equipo-retomar       empezó y lleva una semana sin entrar.
 *   equipo-certificado   emitió su certificado (sustituye al del
 *                        profesional, que invita a comprar otro curso).
 *   empresa-resumen      cada lunes, a quien administra la capacitación:
 *                        cómo va su equipo y cómo sumar más.
 *
 *  Quién los recibe y cuándo: correos-equipo.js.
 * ============================================================
 */
import {
  boton, conUtm, destacado, dosCifras, enlace, esc, lista, nota, parrafo, pasos, recuadro, segmentos, titular,
} from './correo-diseno.js';

const WA = '573006332244';
const wa = (mensaje) => `https://wa.me/${WA}?text=${encodeURIComponent(mensaje)}`;
const primerNombre = (n) => String(n || '').trim().split(/\s+/)[0] || '';
const conNombre = (nombre, frase) => {
  const n = primerNombre(nombre);
  return n ? `${n}, ${frase}` : `${frase.charAt(0).toLocaleUpperCase('es')}${frase.slice(1)}`;
};
const soy = (nombre) => (primerNombre(nombre) ? `Hola, soy ${primerNombre(nombre)}.` : 'Hola.');
const fecha = (iso) => (!iso || Number.isNaN(new Date(iso).getTime()) ? 'pronto' : new Date(iso).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Bogota' }));
const horas = (min) => {
  const m = Number(min) || 0;
  if (!m) return '';
  if (m < 60) return `${m} minutos`;
  const h = Math.round(m / 6) / 10;
  return `${String(h).replace('.', ',')} ${h === 1 ? 'hora' : 'horas'}`;
};
const deLa = (empresa) => (empresa ? `de ${esc(empresa)}` : 'de tu institución');
const motivoDe = (empresa) => `Recibes este correo porque ${empresa ? esc(empresa) : 'tu institución'} te inscribió en su capacitación en Edvanta.`;
const utm = (url, contenido) => conUtm(url, 'equipo', contenido);

/** Lo mismo para todos: dudas por WhatsApp, sin la franja de certificados. */
const opcionesDelEquipo = (nombre, curso, empresa) => ({
  certificado: null,
  whatsapp: {
    titulo: '¿Algo no funciona?',
    texto: 'Si no puedes entrar o una clase no carga, escríbenos por WhatsApp y lo resolvemos.',
    url: wa(`${soy(nombre)} Soy del equipo de ${empresa || 'mi institución'} y tengo una duda con el curso ${curso}.`),
  },
});

const comoEntrar = (correo) => pasos([
  { titulo: 'Abre el curso', texto: 'Usa el botón de este correo.' },
  { titulo: 'Entra con tu correo de trabajo', texto: `${correo ? `Es ${esc(correo)}. ` : ''}Usa «Continuar con Google» o tu contraseña, no un correo personal.` },
  { titulo: 'Sigue las clases en orden', texto: 'Al terminar emites tu certificado: va incluido.' },
]);

export const PLANTILLAS_EQUIPO = {
  'equipo-bienvenida': ({ nombre, correo, curso, siteUrl, cursoUrl = `${siteUrl}/campus`, empresa, clases, duracionMin, venceEl, materialesUrl }) => ({
    asunto: conNombre(nombre, `tu capacitación ${empresa ? `en ${empresa} ` : ''}ya está lista`),
    pre: `${curso}: ${clases ? `${clases} clases` : 'tu curso'}, con certificado incluido.`,
    hero: {
      tono: 'menta', antes: empresa ? `Capacitación ${esc(empresa)}` : 'Tu capacitación',
      titulo: esc(curso),
      texto: `${primerNombre(nombre) ? `${esc(primerNombre(nombre))}, t` : 'T'}u institución te inscribió en este curso. Ya puedes empezar.`,
      accion: { texto: 'Empezar el curso', url: utm(cursoUrl, 'equipo-bienvenida') },
    },
    cuerpo: [
      titular('Lo que tienes'),
      lista([
        clases ? `${destacado(`${clases} clases`)}${horas(duracionMin) ? `, unas ${horas(duracionMin)} en total` : ''}, a tu ritmo.` : `${destacado('El curso completo')}, a tu ritmo.`,
        `${destacado('Certificado incluido')}: al terminar lo emites, verificable con código y QR. No pagas nada.`,
        venceEl ? `${destacado('Fecha límite')}: ${esc(fecha(venceEl))}.` : `${destacado('Sin fecha límite')}: avanza cuando puedas, mejor una clase por día.`,
        ...(materialesUrl ? [`${destacado('Material de campo')}: las piezas de tu institución para tu trabajo, en el aula.`] : []),
      ]),
      titular('Cómo entrar'),
      comoEntrar(correo),
      boton('Empezar el curso', utm(cursoUrl, 'equipo-bienvenida-boton')),
      ...(materialesUrl ? [enlace('Ver el material de campo', utm(materialesUrl, 'equipo-bienvenida-material'))] : []),
    ].join(''),
    firmado: true,
    marketing: false,
    motivo: motivoDe(empresa),
    opciones: opcionesDelEquipo(nombre, curso, empresa),
  }),

  'equipo-sin-empezar': ({ nombre, correo, curso, siteUrl, cursoUrl = `${siteUrl}/campus`, empresa, venceEl }) => ({
    asunto: conNombre(nombre, `tu curso ${empresa ? `de ${empresa}` : 'de tu institución'} te espera`),
    pre: 'La primera clase toma unos minutos. Empieza hoy.',
    hero: {
      tono: 'lila', titulo: 'Tu capacitación te espera',
      texto: `Aún no abres ${esc(curso)}. La primera clase toma unos minutos${venceEl ? ` y tienes hasta el ${esc(fecha(venceEl))}` : ''}.`,
      accion: { texto: 'Abrir la clase 1', url: utm(cursoUrl, 'equipo-sin-empezar') },
    },
    cuerpo: [
      parrafo('Si no has podido entrar, casi siempre es por la cuenta: entra con tu correo de trabajo, no con uno personal.'),
      comoEntrar(correo),
      nota('Si algo no funciona, respóndenos por WhatsApp desde el botón de abajo.'),
    ].join(''),
    firmado: true,
    marketing: false,
    motivo: motivoDe(empresa),
    opciones: opcionesDelEquipo(nombre, curso, empresa),
  }),

  'equipo-fecha-limite': ({ nombre, curso, siteUrl, cursoUrl = `${siteUrl}/campus`, empresa, venceEl, hechas = 0, total = 0 }) => {
    const faltan = Math.max(0, Number(total) - Number(hechas));
    return {
      asunto: conNombre(nombre, `tu curso ${curso} vence el ${fecha(venceEl)}`),
      pre: faltan ? `Te ${faltan === 1 ? 'falta 1 clase' : `faltan ${faltan} clases`}. Aún estás a tiempo.` : 'Aún estás a tiempo de terminar.',
      hero: {
        tono: 'ciruela', antes: 'Fecha límite', titulo: esc(fecha(venceEl)),
        texto: `${esc(curso)}: ${total ? `llevas ${hechas} de ${total} clases` : 'aún no terminas'}. Termínalo para emitir tu certificado.`,
        accion: { texto: 'Seguir el curso', url: utm(cursoUrl, 'equipo-fecha-limite') },
      },
      cuerpo: [
        total ? segmentos(hechas, total) : '',
        parrafo(`Tu institución definió esta fecha para su equipo. ${faltan ? `Con ${faltan === 1 ? 'una clase' : `${faltan} clases`} pendientes, una por día te alcanza.` : ''}`),
        recuadro(parrafo(`${destacado('Tu certificado va incluido')}: al terminar lo emites desde el curso, sin pagar nada.`, 'margin:0;')),
      ].join(''),
      firmado: true,
      marketing: false,
      motivo: motivoDe(empresa),
      opciones: opcionesDelEquipo(nombre, curso, empresa),
    };
  },

  'equipo-retomar': ({ nombre, curso, siteUrl, cursoUrl = `${siteUrl}/campus`, empresa, hechas = 0, total = 0, venceEl }) => ({
    asunto: conNombre(nombre, `sigue donde quedaste en ${curso}`),
    pre: total ? `Llevas ${hechas} de ${total} clases.` : 'Retoma tu capacitación.',
    hero: {
      tono: 'lila', titulo: 'Sigue donde quedaste',
      texto: `${total ? `Llevas ${hechas} de ${total} clases de ${esc(curso)}.` : `Vas avanzando en ${esc(curso)}.`} El aula te abre en la clase que sigue.`,
      accion: { texto: 'Seguir el curso', url: utm(cursoUrl, 'equipo-retomar') },
    },
    cuerpo: [
      total ? segmentos(hechas, total) : '',
      parrafo(venceEl ? `Tu fecha límite es el ${esc(fecha(venceEl))}.` : 'No tienes fecha límite, pero una clase por día te lleva al final sin esfuerzo.'),
    ].join(''),
    firmado: true,
    marketing: false,
    motivo: motivoDe(empresa),
    opciones: opcionesDelEquipo(nombre, curso, empresa),
  }),

  'equipo-certificado': ({ nombre, curso, codigo = '', empresa, siteUrl, cursoUrl = siteUrl, verificarUrl = `${siteUrl}/certificados${codigo ? `/${codigo}` : ''}` }) => ({
    asunto: conNombre(nombre, `tu certificado de ${curso} ya está emitido`),
    pre: `${codigo ? `Código ${codigo}. ` : ''}Incluido en la capacitación ${empresa ? `de ${empresa}` : 'de tu institución'}.`,
    hero: {
      tono: 'lila', centro: true, titulo: primerNombre(nombre) ? `Lo lograste, ${esc(primerNombre(nombre))}` : 'Lo lograste',
      texto: `Completaste ${esc(curso)}. Tu certificado ya está emitido${codigo ? ` con el código ${esc(codigo)}` : ''}.`,
      accion: { texto: 'Ver mi certificado', url: utm(verificarUrl, 'equipo-certificado') },
    },
    cuerpo: [
      parrafo(`Va incluido en la capacitación ${deLa(empresa)}: no tienes que pagar nada.`),
      lista([
        'Descárgalo en PDF desde el curso, cuando quieras.',
        'Cualquiera puede verificarlo con su código o su QR.',
        'Tu institución ve que lo completaste en su panel.',
      ]),
      enlace('Ir a mi curso', utm(cursoUrl, 'equipo-certificado-aula')),
    ].join(''),
    firmado: false,
    marketing: false,
    motivo: motivoDe(empresa),
    opciones: opcionesDelEquipo(nombre, curso, empresa),
  }),

  'empresa-resumen': ({ nombre, empresa, siteUrl, panelUrl = `${siteUrl}/campus/equipo`, personas = 0, avance = 0, completados = 0, inscripciones = 0, sinIniciar = 0, atrasados = 0, certificados = 0 }) => ({
    asunto: conNombre(nombre, `así va la capacitación ${empresa ? `de ${empresa}` : 'de tu equipo'} esta semana`),
    pre: `${completados} de ${inscripciones} cursos completados. Avance promedio: ${Math.round(avance)} %.`,
    hero: {
      tono: 'marino', antes: 'Resumen semanal', titulo: empresa ? esc(empresa) : 'Tu equipo',
      texto: `${personas === 1 ? '1 persona' : `${personas} personas`} en capacitación. Lo que ves aquí es lo que asignaste: lo que cada quien estudia por su cuenta no se muestra.`,
      accion: { texto: 'Abrir el panel de mi equipo', url: utm(panelUrl, 'empresa-resumen'), variante: 'claro' },
    },
    cuerpo: [
      dosCifras([
        { cifra: `${Math.round(avance)} %`, texto: 'Avance promedio' },
        { cifra: `${completados}/${inscripciones}`, texto: 'Cursos completados' },
      ]),
      lista([
        `${destacado(String(sinIniciar))} ${sinIniciar === 1 ? 'curso asignado sin empezar' : 'cursos asignados sin empezar'}.`,
        `${destacado(String(atrasados))} ${atrasados === 1 ? 'curso pasó su fecha límite' : 'cursos pasaron su fecha límite'} sin terminar.`,
        `${destacado(String(certificados))} ${certificados === 1 ? 'certificado emitido' : 'certificados emitidos'} en total.`,
      ]),
      parrafo('En el panel ves a cada persona, descargas el avance en Excel y respondes los pedidos de material de campo.'),
      titular('¿Quieres sumar más?'),
      parrafo('Otro curso, otro grupo o una sesión en vivo con tu equipo: lo armamos con una propuesta escrita, sin compromiso.'),
      boton('Conversar por WhatsApp', wa(`${soy(nombre)} Administro la capacitación de ${empresa || 'mi institución'} en Edvanta y quiero sumar otro curso o grupo.`), { variante: 'whatsapp' }),
    ].join(''),
    firmado: true,
    marketing: false,
    motivo: `Recibes este correo porque administras la capacitación ${empresa ? `de ${esc(empresa)}` : 'de tu institución'} en Edvanta.`,
    opciones: { certificado: null, whatsapp: { titulo: 'Habla con nosotros', texto: 'Ajustes al plan, nuevas personas o dudas del panel, por WhatsApp.', url: wa(`${soy(nombre)} Administro la capacitación de ${empresa || 'mi institución'} en Edvanta.`) } },
  }),
};
