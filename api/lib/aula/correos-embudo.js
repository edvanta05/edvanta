/**
 * ============================================================
 *  correos-embudo.js — Los correos automáticos del embudo
 *
 *  Ciclo de vida de una persona en Edvanta:
 *
 *   registro-*         al llenar una página /unete (o una encuesta):
 *                      la respuesta con su enlace gratis. Uno por público
 *                      (profesional, cursos, guías, paciente, institución,
 *                      asesoría).
 *   inscripcion-curso  al inscribirse en un curso: «ya estás dentro».
 *   bienvenida-curso   al día siguiente: la carta de bienvenida.
 *   recordatorio-curso a los 5 días, si aún no avanzó.
 *   certificado-pagado cuando se aprueba el pago del certificado.
 *   novedades          cada 30 días, solo a quien aceptó novedades.
 *
 *  Venta automática (desde el 19-nov-2026, embudo-programado.js):
 *   pago-pendiente     empezó a pagar el certificado y no terminó (2 h).
 *   curso-completado   terminó el curso y aún no tiene el certificado.
 *   reactivacion-curso lleva 10 días quieto a mitad de curso.
 *
 *  Escrito y APAGADO (correo-clases.js):
 *   clase-semana       una clase por semana a quien está inscrito. Solo
 *                      sale con CORREO_CLASE_SEMANAL=enviar.
 *
 *  El diseño (rediseño de la dueña, dic-2026) vive en correo-diseno.js y
 *  es el mismo de las campañas y los correos de venta. Los ocho correos
 *  entregados y su plantilla: 1 bienvenida → inscripcion-curso; 2 clase de
 *  la semana → clase-semana; 3 carrito → pago-pendiente; 4 precio →
 *  certificado-por-vencer; 5 retomar → reactivacion-curso; 6 certificado →
 *  certificado-emitido y curso-completado; 7 pacientes → registro-paciente;
 *  8 instituciones → registro-institucion y campana-instituciones.js.
 *
 *  Todos cierran con la franja «Tus opciones»: estudiar con certificado y
 *  escribir por WhatsApp. Si el correo ya trata del certificado, esa fila
 *  no se repite (`opciones.certificado: null`).
 *
 *  Las clases, las duraciones, la portada, el avance y el precio de un
 *  curso los busca correo-datos.js en la base al enviar. Lo que falte no
 *  se inventa: el bloque no sale.
 *
 *  `enviarCorreoEmbudo` nunca manda dos veces el mismo correo: reserva
 *  (correo, plantilla, clave) en embudo_correos antes de enviar.
 *
 *  Nada de precios inventados ni urgencias falsas: el precio del
 *  certificado sale del curso y de la inscripción
 *  (lib/precio-certificado.js), la oferta sale de promocion.js y, en
 *  salud, todo es educativo.
 * ============================================================
 */

import { tutoraParaCorreo } from './avatares.js';
import { PROMOCION, promoActiva } from './promocion.js';
import { GRUPOS, GRUPOS_WHATSAPP } from './comunidades.js';
import {
  banda, beneficio, boton, cartaCorreo, cita, conUtm, destacado, divisor, dosCifras, enlace, enlaceEnTexto, esc, etiqueta, filas, lista, nota,
  parrafo, pasos, portada, posdata, precioConLista, recuadro, saludo, segmentos, subtitulo, titular,
} from './correo-diseno.js';
import { datosDelCurso, duracion } from './correo-datos.js';
import { PLANTILLAS_EQUIPO } from './plantillas-equipo.js';
import { enlaceDeBaja, secretoDeBajas } from './bajas.js';
import { CATALOG } from '../catalog.js';
import { OFERTA_CERTIFICADO, PRECIO_DESDE, precioDelCertificado } from '../precio-certificado.js';

export const WA_NUMERO = '573006332244';
const wa = (mensaje) => `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(mensaje)}`;
const primerNombre = (n) => String(n || '').trim().split(/\s+/)[0] || '';
const pesos = (n) => `COP ${Number(n).toLocaleString('es-CO')}`;
const cifra = (n) => `$${Number(n).toLocaleString('es-CO')}`;

/* ── Áreas: escuela y guía recomendada ─────────────────────── */

const AREAS = [
  [/calidad|bpm|validaci|auditor|capa/i, { escuela: 'calidad-y-produccion-farmaceutica', guia: 'claude-aseguramiento-de-calidad-farmaceutica', guiaTitulo: 'Claude para químicos farmacéuticos en aseguramiento de la calidad' }],
  [/control de calidad|laboratorio/i, { escuela: 'calidad-y-produccion-farmaceutica', guia: 'claude-control-de-calidad-farmaceutica', guiaTitulo: 'Claude para control de calidad farmacéutica' }],
  [/farmacia cl[ií]nica|atenci[oó]n farmac|seguimiento|farmacovigilancia/i, { escuela: 'salud-y-farmacia-clinica', guia: 'claude-farmacia-asistencial', guiaTitulo: '20 prompts de Claude para químicos farmacéuticos asistenciales' }],
  [/farmacolog|farmacocin|oncolog/i, { escuela: 'salud-y-farmacia-clinica', guia: 'farmacocinetica-clinica-aplicada', guiaTitulo: 'Farmacocinética clínica aplicada' }],
  [/regulator|invima|registro sanitario/i, { escuela: 'asuntos-regulatorios', guia: null }],
  [/datos|ia\b|inteligencia|automatiz|gesti[oó]n|liderazgo/i, { escuela: null, guia: 'claude-automatizacion-de-tareas-farmaceuticas', guiaTitulo: 'Automatización de tareas para químicos farmacéuticos' }],
  [/marketing|linkedin|empleo|carrera/i, { escuela: 'marketing-y-comunicacion-farmaceutica', guia: 'metodo-linkedin-edutin', guiaTitulo: 'Método LinkedIn × Edutin' }],
  [/habilidades|comunicaci|oratoria/i, { escuela: 'habilidades-blandas', guia: null }],
];
export function recomendacionDeArea(area) {
  const hallado = AREAS.find(([re]) => re.test(String(area || '')));
  return hallado ? hallado[1] : { escuela: null, guia: null };
}

/** Portadas en JPG (Outlook no muestra WebP), por guía. */
const PORTADA_DE_GUIA = {
  'claude-aseguramiento-de-calidad-farmaceutica': 'claude-aseguramiento-de-calidad',
  'claude-control-de-calidad-farmaceutica': 'claude-control-de-calidad',
  'claude-farmacia-asistencial': 'claude-farmacia-asistencial',
  'claude-automatizacion-de-tareas-farmaceuticas': 'claude-automatizacion-de-tareas',
  'metodo-linkedin-edutin': 'metodo-linkedin-edutin',
};
const portadaGuia = (siteUrl, slug, url) => (PORTADA_DE_GUIA[slug] ? portada(`${siteUrl}/img/guias/correo/${PORTADA_DE_GUIA[slug]}.jpg`, url) : '');

// El precio más bajo con descuento en Colombia y su condición
// (lib/precio-certificado.js), para quien todavía no está inscrito en
// ningún curso. Cada curso tiene su nivel: por eso «desde».
const OFERTA_NUEVOS = (() => {
  const o = precioDelCertificado({ certificate_price: PRECIO_DESDE }, { pais: 'CO' });
  return { precio: o.precio, condicion: o.conDescuento && OFERTA_CERTIFICADO.diasDeLaOferta ? ` si lo compras en tus primeros ${OFERTA_CERTIFICADO.diasDeLaOferta} días` : '' };
})();
const CURSO_COMPLETO = `el curso completo con certificado verificable cuesta desde ${pesos(OFERTA_NUEVOS.precio)} en Colombia${OFERTA_NUEVOS.condicion}, en un solo pago`;
const fechaLarga = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });
const pdOferta = (siteUrl, contenido) => (promoActiva()
  ? posdata(`Este mes, todas las guías tienen ${PROMOCION.porcentaje}&nbsp;% de descuento con el cupón ${destacado(PROMOCION.codigo)}, hasta el ${PROMOCION.fechaTexto}. ${enlaceEnTexto('Ver la colección', conUtm(`${siteUrl}/ofertas`, 'ciclo', contenido))}.`)
  : '');

/** «Ana, tu curso te espera» o, sin nombre, «Tu curso te espera». */
const conNombre = (nombre, frase) => {
  const n = primerNombre(nombre);
  return n ? `${n}, ${frase}` : `${frase.charAt(0).toLocaleUpperCase('es')}${frase.slice(1)}`;
};
/** El inicio de un mensaje de WhatsApp: se presenta solo si hay nombre. */
const soy = (nombre, extra = '') => (primerNombre(nombre) ? `Hola, soy ${primerNombre(nombre)}${extra}.` : 'Hola.');

/** «Curso de Farmacología Renal» → «Farmacología Renal». Los demás, enteros. */
export const temaDelCurso = (titulo) => {
  const t = String(titulo || '').trim();
  const tema = t.replace(/^Curso de(l)? (?=[A-ZÁÉÍÓÚÑ])/, '');
  return tema || t;
};
const NUMEROS = ['cero', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
const enPalabras = (n) => NUMEROS[n] || String(n);
const formatoDeClases = (aula) => (aula.conVideo && aula.conTexto ? ', en video y en texto' : aula.conVideo ? ', en video' : '');
const foto = (siteUrl, archivo) => `${siteUrl}/img/correos/${archivo}`;

/**
 * El texto del certificado en la franja «Tus opciones» de un curso, con el
 * precio real de esa inscripción si se conoce.
 */
function certificadoDelCurso({ cursoUrl, precio, precioLista, venceEl }, extra = {}) {
  let texto = 'Certificado de aprobación de Edvanta, verificable con código y QR, con revisión de tus actividades.';
  if (precio && precioLista && venceEl) texto = `Un docente revisa tus actividades y resuelve tus dudas por WhatsApp. Curso completo y certificado verificable con código y QR: ${pesos(precio)} en Colombia hasta el ${fechaLarga(venceEl)} (precio de lista ${pesos(precioLista)}), en un solo pago.`;
  else if (precio) texto = `Un docente revisa tus actividades y resuelve tus dudas por WhatsApp. Curso completo y certificado verificable con código y QR por ${pesos(precio)} en Colombia, en un solo pago.`;
  return { titulo: 'Estudia con un docente a tu lado', texto, accion: 'Estudiar con certificado', url: cursoUrl, ...extra };
}

/** Desde otros países el precio es el mismo o menor (descuento regional): se dice así. */
const desdeOtroPais = () => (Object.keys(OFERTA_CERTIFICADO.descuentoPorPais || {}).length ? ' En algunos países de la región el precio es menor: lo ves al pagar.' : '');

/**
 * El Kit de Atención Farmacéutica del diseño 3, solo en cursos de tema
 * clínico. Está APAGADO: su enlace de descarga (DOWNLOADS, en
 * lib/descargas.js) aún no está puesto y quien lo compre no
 * recibiría el archivo. Al poner el enlace, cambiar a true; una prueba
 * impide encenderlo antes.
 */
export const KIT_CON_ENTREGA = false;
const CURSO_CLINICO = /farmacoterap|farmacolog|atenci[oó]n farmac|farmacia cl[ií]nica|cl[ií]nic|hipertensi|diabetes|asma|epoc|insuficiencia|oncol|tiroides/i;
function bandaDelKit(siteUrl, curso, contenido, conKit) {
  const kit = CATALOG['atencion-farmaceutica'];
  if (!conKit || !kit?.price || !CURSO_CLINICO.test(String(curso || ''))) return '';
  const url = conUtm(`${siteUrl}/guias`, 'ciclo', `${contenido}-kit`);
  return banda({
    imagen: foto(siteUrl, 'kit-atencion-farmaceutica.jpg'), alt: 'Portada del Kit de Atención Farmacéutica Pro', url,
    html: [
      subtitulo('Llévalo a tu servicio'),
      parrafo(`El ${esc(kit.name)} trae los formatos en Word, Excel y PDF, por ${pesos(kit.price)}.`, 'margin:0;font-size:16px;line-height:25px;'),
      enlace('Ver el kit', url),
    ].join(''),
  });
}

/** Las cuatro propuestas para instituciones (src/data/edvanta/servicios.js). */
export const FORMAS_DE_TRABAJAR = [
  { slug: 'equipo-que-cuida', titulo: 'Equipo que Cuida', texto: 'Actualiza a tu equipo en servicio farmacéutico, calidad, regulatorio o farmacoterapia.' },
  { slug: 'ruta-contigo', titulo: 'Ruta Contigo', texto: 'Educa a los pacientes de una condición sin recargar al equipo asistencial.' },
  { slug: 'biblioteca-contigo', titulo: 'Biblioteca Contigo', texto: 'Acceso ordenado a cursos y guías, sin comprar uno por uno.' },
  { slug: 'comunicacion-con-evidencia', titulo: 'Comunicación con Evidencia', texto: 'Materiales educativos y comerciales con referencias verificables.' },
];
export const cuatroFormas = (siteUrl, campana, contenido) => [
  titular('Cuatro formas de trabajar juntos'),
  filas(FORMAS_DE_TRABAJAR.map((f) => ({
    titulo: f.titulo, texto: f.texto,
    enlace: { texto: 'Ver', para: `Ver ${f.titulo}`, url: conUtm(`${siteUrl}/instituciones/paquetes/${f.slug}`, campana, contenido) },
  }))),
].join('');

/** El grupo de apoyo que corresponde a cada tema del registro de pacientes. */
const GRUPO_DE_AREA = [
  [/tiroid/i, 'tiroides'], [/diabet/i, 'diabetes-tipo-2'], [/coraz|presi[oó]n|cardio|hipert/i, 'hipertension-arterial'],
  [/renal|ri[ñn]/i, 'enfermedad-renal-cronica'], [/asma|epoc|respir/i, 'asma'], [/digest|gastr/i, 'gastritis-y-reflujo'], [/emoci|ansied/i, 'ansiedad-e-insomnio'],
];
const NOMBRE_DE_GRUPO = { 'hipertension-arterial': 'Hipertensión arterial' };
function gruposPara(area) {
  const suyo = GRUPO_DE_AREA.find(([re]) => re.test(String(area || '')))?.[1];
  return [...new Set([suyo, 'tiroides', 'diabetes-tipo-2', 'hipertension-arterial'].filter((g) => g && GRUPOS[g]))].slice(0, 3)
    .map((slug) => ({ slug, nombre: NOMBRE_DE_GRUPO[slug] || `${GRUPOS[slug].charAt(0).toLocaleUpperCase('es')}${GRUPOS[slug].slice(1)}` }));
}
const EDUCATIVO = 'Este contenido es educativo. No cambies tu tratamiento sin hablar con tu médico o tu químico farmacéutico.';

/**
 * El certificado, dibujado con sus datos reales. Sin imagen: la de la
 * maqueta era una muestra de otro curso y con otro nombre.
 */
const tarjetaDeCertificado = ({ titular: quien, curso, codigo }) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 8px;"><tr><td align="center" bgcolor="#FFFFFF" style="background:#FFFFFF;border:1px solid #CFC9E8;border-radius:12px;padding:30px 24px;">
  <p style="margin:0 0 14px;font-family:Inter,'Segoe UI',Arial,sans-serif;font-size:15px;line-height:22px;font-weight:600;color:#1F666C;">Certificado de aprobación</p>
  ${quien ? `<p style="margin:0 0 8px;font-family:Manrope,'Segoe UI',Arial,sans-serif;font-size:26px;line-height:33px;font-weight:700;color:#152D60;">${esc(quien)}</p>` : ''}
  <p style="margin:0;font-family:Inter,'Segoe UI',Arial,sans-serif;font-size:17px;line-height:26px;color:#33455F;">${esc(curso)}</p>
  ${codigo ? `<p style="margin:16px 0 0;font-family:Inter,'Segoe UI',Arial,sans-serif;font-size:15px;line-height:23px;color:#55667C;">Código de verificación<br><strong style="font-size:18px;line-height:28px;color:#152D60;">${esc(codigo)}</strong></p>` : ''}
</td></tr></table>`;

const QUE_HACER_CON_EL = [
  `${destacado('Agregarlo a LinkedIn')} desde tu aula, en «Licencias y certificaciones».`,
  `${destacado('Descargarlo en PDF')} para tu hoja de vida.`,
  `${destacado('Compartir su código:')} cualquiera lo verifica en edvanta.co/certificados.`,
];

/* ── Plantillas ─────────────────────────────────────────────── */

/**
 * Cada plantilla devuelve lo que necesita cartaCorreo. En las de un curso,
 * `aula` trae lo que se encontró en la base (correo-datos.js); lo que no
 * esté ahí no se dice.
 */
export const PLANTILLAS = {
  'registro-profesional': ({ nombre, area, siteUrl }) => {
    const r = recomendacionDeArea(area);
    const destino = r.escuela ? `${siteUrl}/escuelas/${r.escuela}` : `${siteUrl}/cursos`;
    const u = (x) => conUtm(x, 'ciclo', 'registro-profesional');
    return {
      asunto: conNombre(nombre, 'aquí están tus cursos'),
      pre: `Tus cursos${area ? ` de ${area}` : ''}: a tu ritmo, con certificado verificable y la primera unidad abierta.`,
      hero: {
        tono: 'lila', titulo: area ? `Tus cursos de ${esc(area)}` : 'Cursos para tu práctica farmacéutica',
        texto: 'La primera unidad de cada curso es abierta. Entra, prueba y decide con calma.',
        accion: { texto: 'Entrar a mis cursos', url: u(destino) },
      },
      imagen: { src: foto(siteUrl, 'bienvenida-estudio.jpg'), alt: 'Química farmacéutica con una tableta en una biblioteca' },
      cuerpo: [
        saludo(primerNombre(nombre)),
        parrafo('Gracias por unirte a Edvanta. Estudias en el aula, a tu ritmo, con casos reales y quices que te indican qué repasar.'),
        lista([
          `${destacado('Prueba primero.')} La primera unidad de cada curso es abierta.`,
          `${destacado('Con práctica.')} Casos reales, quices y foros.`,
          `${destacado('Curso completo con certificado.')} Verificable en línea; desde ${pesos(OFERTA_NUEVOS.precio)} en Colombia${OFERTA_NUEVOS.condicion}.`,
        ]),
        r.guia ? recuadro([etiqueta('Para tu trabajo diario'), subtitulo(esc(r.guiaTitulo)), parrafo('Técnicas aplicables e instrucciones listas para copiar, con lo que debes verificar en cada caso.', 'margin:0;'), enlace('Conocer la guía', u(`${siteUrl}/guia/${r.guia}`))].join('')) : '',
        pdOferta(siteUrl, 'registro-profesional'),
      ].join(''),
      opciones: {
        certificado: { url: destino },
        whatsapp: { url: wa(`${soy(nombre)} Quiero que me recomienden un curso${area ? ` de ${area}` : ''}.`) },
      },
    };
  },

  'registro-guia': ({ nombre, area, siteUrl }) => {
    const r = recomendacionDeArea(area);
    const url = conUtm(r.guia ? `${siteUrl}/guia/${r.guia}` : `${siteUrl}/ofertas`, 'ciclo', 'registro-guia');
    return {
      asunto: conNombre(nombre, 'tu guía recomendada'),
      pre: 'La guía que elegimos para tu área: qué incluye y cómo recibirla hoy.',
      hero: { tono: 'menta', antes: 'Selección para tu área', titulo: r.guiaTitulo ? esc(r.guiaTitulo) : 'Una guía para tu día a día' },
      cuerpo: [
        saludo(primerNombre(nombre)),
        parrafo(`Nos contaste que te interesa ${area ? esc(area) : 'mejorar tu práctica'}. Por eso elegimos esta guía: técnicas aplicables, instrucciones listas para copiar y lo que debes verificar antes de usar cada resultado.`),
        portadaGuia(siteUrl, r.guia, url),
        cita('Un prompt resuelve un documento. Un método resuelve cientos.'),
        beneficio(siteUrl, 'ciclo', 'registro-guia'),
        boton(promoActiva() ? `Obtener la guía con ${PROMOCION.porcentaje}&nbsp;% de descuento` : 'Conocer la guía', url),
        nota(promoActiva() ? `Pago seguro en Hotmart, con su garantía de reembolso. El cupón vence el ${PROMOCION.fechaTexto} a las 11:59 p. m. (hora de Colombia).` : 'Pago seguro en Hotmart, con su garantía de reembolso.'),
      ].join(''),
      opciones: {
        certificado: { texto: `Mientras tanto, prueba la primera unidad de un curso del aula; ${CURSO_COMPLETO}.`, accion: 'Ver los cursos', url: `${siteUrl}/cursos` },
        whatsapp: { titulo: '¿Dudas antes de comprar?', url: wa(`${soy(nombre)} ¿Qué guía me recomiendan?`) },
      },
    };
  },

  // Diseño 7 · Pacientes. La guía de levotiroxina va en la portada solo si
  // el tema es la tiroides o no se sabe; para los demás, sus recursos.
  'registro-paciente': ({ nombre, area, siteUrl }) => {
    const u = (x) => conUtm(x, 'ciclo', 'registro-paciente');
    const deTiroides = !area || /tiroid/i.test(area);
    const guia = u(`${siteUrl}/recurso/levotiroxina`);
    const total = Object.keys(GRUPOS).length;
    return {
      asunto: deTiroides ? 'Cómo tomar la levotiroxina, explicado en una guía gratis' : conNombre(nombre, 'tus recursos gratis ya están aquí'),
      pre: deTiroides ? 'Y grupos de apoyo por WhatsApp para no vivir el proceso a solas.' : `Hay ${total} grupos de apoyo por WhatsApp, gratis, y recursos en lenguaje claro.`,
      hero: {
        tono: 'menta', titulo: 'Tu salud merece una comunidad',
        texto: deTiroides
          ? 'Entender tu tratamiento es más fácil en compañía. Empieza por esta guía gratuita, en lenguaje claro.'
          : 'Entender tu tratamiento es más fácil en compañía. Aquí tienes grupos, guías y recursos gratis, en lenguaje claro.',
        accion: deTiroides ? { texto: 'Descargar la guía', url: guia } : { texto: 'Ver mis recursos gratis', url: u(`${siteUrl}/contigo#gratis`) },
        lateral: deTiroides ? { src: foto(siteUrl, 'guia-levotiroxina.jpg'), alt: 'Portada de la guía gratuita Cómo tomar la levotiroxina correctamente', url: guia } : null,
      },
      imagen: { src: foto(siteUrl, 'contigo-comunidad.jpg'), alt: 'Tres mujeres de distintas edades conversan y sonríen' },
      cuerpo: [
        saludo(primerNombre(nombre)),
        titular('Un espacio para cada enfermedad'),
        parrafo(`Hay ${total} grupos de apoyo por WhatsApp, gratis.`),
        filas(gruposPara(area).map((g) => ({
          titulo: esc(g.nombre), enlace: { texto: 'Unirme', para: `Unirme al grupo de ${g.nombre}`, url: u(`${siteUrl}/comunidades/${g.slug}#inscripcion`) },
        }))),
        enlace(`Ver los ${total} grupos`, u(`${siteUrl}/comunidades`)),
        deTiroides ? enlace('Ver mis recursos gratis', u(`${siteUrl}/contigo#gratis`)) : '',
        nota(EDUCATIVO),
        divisor(),
        recuadro([etiqueta('Si quieres ir más a fondo'), subtitulo('Colección Bienestar Tiroideo desde 0'), parrafo('Entiende y cuida tu tiroides paso a paso, desde cero.', 'margin:0;'), enlace('Conocer la colección', u(`${siteUrl}/guia/coleccion-bienestar-tiroideo`))].join('')),
        beneficio(siteUrl, 'ciclo', 'registro-paciente', { titulo: 'Guías de Feliz Sin Tiroides' }),
      ].join(''),
      firmado: false,
      motivo: 'Recibes este correo porque te registraste en los recursos para pacientes de Edvanta.',
      opciones: {
        certificado: { titulo: 'Aprende con certificado', texto: 'Cursos en el aula, con certificado verificable y la primera unidad abierta, para cuidadores y profesionales.', accion: 'Ver los cursos', url: `${siteUrl}/cursos` },
        whatsapp: { titulo: '¿Tienes una pregunta?', texto: 'Escríbenos por WhatsApp: te orientamos sobre los recursos para pacientes.', url: wa(`${soy(nombre)} Quiero orientación sobre los recursos para pacientes.`) },
      },
    };
  },

  // Bienvenida al grupo de apoyo, después de la inscripción con encuesta
  // (/comunidades/:slug#inscripcion). Sin datos de salud: solo el grupo.
  'bienvenida-comunidad': ({ nombre, comunidad, siteUrl }) => {
    const grupo = GRUPOS[comunidad] || 'tu enfermedad';
    const pagina = conUtm(`${siteUrl}/comunidades/${GRUPOS[comunidad] ? comunidad : ''}`, 'ciclo', 'bienvenida-comunidad');
    const entrar = wa(`Hola Karla${primerNombre(nombre) ? `, soy ${primerNombre(nombre)}` : ''}. Me inscribí en el grupo de apoyo de ${grupo} en edvanta.co y quiero entrar. ¿Me compartes las reglas?`);
    // Si el grupo ya tiene enlace de invitación, la persona entra directo;
    // si no, le escribe a Karla para recibir las reglas y el acceso.
    const invitacion = Object.hasOwn(GRUPOS_WHATSAPP, comunidad) ? GRUPOS_WHATSAPP[comunidad] : null;
    return {
      asunto: conNombre(nombre, `tu inscripción al grupo de apoyo de ${grupo} está lista`),
      pre: 'Último paso: entra al grupo por WhatsApp. Es gratis y dentro del grupo no se vende nada.',
      hero: {
        tono: 'menta', titulo: `Grupo de apoyo de ${esc(grupo)}`,
        texto: invitacion ? 'Tu inscripción está lista. Falta un paso: entrar al grupo de WhatsApp.' : 'Tu inscripción está lista. Falta un paso: escribir por WhatsApp para entrar.',
        accion: { texto: 'Entrar al grupo de WhatsApp', url: invitacion || entrar },
      },
      imagen: { src: foto(siteUrl, 'contigo-comunidad.jpg'), alt: 'Tres mujeres de distintas edades conversan y sonríen' },
      cuerpo: [
        saludo(primerNombre(nombre)),
        parrafo('Gracias por inscribirte. Con tus respuestas preparamos los temas, los artículos y las charlas del grupo.'),
        titular('Las reglas, en corto'),
        lista([
          `${destacado('Sin dosis por chat.')} No se ajustan ni se cambian tratamientos en el grupo.`,
          `${destacado('Con privacidad.')} No se comparten datos ni exámenes de otras personas.`,
          `${destacado('Sin reemplazar la consulta.')} Ante signos de alarma, a urgencias.`,
        ]),
        enlace('Ver la página del grupo: reglas y artículos para empezar', pagina),
        invitacion ? enlace('¿No abre el enlace? Escríbele a Karla por WhatsApp', entrar) : '',
        nota('Este contenido es educativo: no reemplaza la valoración, el diagnóstico ni el tratamiento de tu equipo de salud.'),
      ].join(''),
      despedida: 'Con cariño,',
      motivo: 'Recibes este correo porque te inscribiste en un grupo de apoyo de Edvanta Contigo.',
      opciones: {
        certificado: { titulo: 'Aprende a fondo', texto: 'Guías prácticas y cursos con certificado para pacientes, cuidadores y profesionales.', accion: 'Ver los cursos', url: `${siteUrl}/cursos` },
        whatsapp: { titulo: '¿Tienes una pregunta?', texto: 'Escríbenos por WhatsApp y te orientamos.', url: entrar },
      },
    };
  },

  // Diseño 8 · Instituciones, como respuesta a su solicitud. La campaña con
  // el mismo diseño vive en campana-instituciones.js (apagada).
  'registro-institucion': ({ nombre, institucion, siteUrl }) => {
    const conversar = wa(`Hola, equipo Edvanta.${primerNombre(nombre) ? ` Soy ${primerNombre(nombre)}${institucion ? ` de ${institucion}` : ''}.` : ''} Quiero avanzar con la propuesta de capacitación.`);
    return {
      asunto: conNombre(nombre, 'recibimos tu solicitud'),
      pre: 'Conversamos antes de cotizar: así la propuesta responde a tu operación.',
      hero: {
        tono: 'ciruela', antes: 'Recibimos tu solicitud',
        titulo: institucion ? `Una propuesta para ${esc(institucion)}` : 'Una propuesta a la medida de tu equipo',
        texto: 'Te contactaremos para entender las áreas, los perfiles y el número de personas. Con eso diseñamos el programa.',
        accion: { texto: 'Adelantar la conversación', url: conversar },
      },
      imagen: { src: foto(siteUrl, 'instituciones-equipo.jpg'), alt: 'Tres profesionales de la salud caminan por un edificio luminoso' },
      cuerpo: [
        saludo(primerNombre(nombre)),
        parrafo('Gracias por pensar en Edvanta para la formación de tu equipo. Puede ser en el aula virtual, en sesiones en vivo o combinada, para regentes, auxiliares, equipos técnicos y dirección.'),
        cuatroFormas(siteUrl, 'ciclo', 'registro-institucion'),
        enlace('Conocer la oferta para instituciones', conUtm(`${siteUrl}/instituciones`, 'ciclo', 'registro-institucion')),
      ].join(''),
      firmado: false,
      motivo: 'Recibes este correo porque pediste una propuesta de formación para tu equipo.',
      opciones: {
        certificado: { titulo: 'Certifica a tu equipo', texto: 'Cada colaborador recibe su certificado de aprobación, verificable con código y QR.', accion: 'Ver la oferta', url: `${siteUrl}/instituciones` },
        whatsapp: { titulo: '¿Prefieres hablarlo?', texto: 'Escríbenos por WhatsApp al 300 633 2244 con las áreas y el número de personas.', url: conversar },
      },
    };
  },

  'registro-asesoria': ({ nombre, area, siteUrl }) => {
    const agendar = wa(`${soy(nombre)} Quiero agendar una asesoría${area ? ` de ${area}` : ''}.`);
    return {
      asunto: conNombre(nombre, 'agendemos tu asesoría'),
      pre: 'Escríbenos por WhatsApp y buscamos el mejor horario para ti.',
      hero: {
        tono: 'menta', titulo: 'Agendemos tu asesoría',
        texto: `Recibimos tu solicitud${area ? ` de ${esc(area)}` : ''}. Escríbenos por WhatsApp: te preguntamos lo esencial y buscamos un horario que te sirva.`,
        accion: { texto: 'Agendar por WhatsApp', url: agendar },
      },
      cuerpo: [
        saludo(primerNombre(nombre)),
        titular('Antes de la sesión'),
        parrafo('Ten a mano tus preguntas y, si aplica, la lista de medicamentos o los documentos que quieres revisar. Por seguridad, no envíes datos de salud por correo.'),
        enlace('Conocer AtenFarmaClinic', conUtm(`${siteUrl}/atenfarmaclinic`, 'ciclo', 'registro-asesoria')),
      ].join(''),
      opciones: { whatsapp: { url: agendar } },
    };
  },

  // Diseño 1 · Bienvenida. Sale al inscribirse. Las clases y sus minutos
  // son los de la primera unidad de ese curso.
  'inscripcion-curso': ({ nombre, curso, cursoUrl, siteUrl, precio, precioLista, venceEl, aula = {} }) => {
    const n = primerNombre(nombre);
    const u = (x) => conUtm(x, 'ciclo', 'inscripcion-curso');
    const clases = aula.unidad?.clases || [];
    const cortas = aula.enOrden ? [] : clases.filter((c) => c.minutos).sort((a, b) => a.minutos - b.minutos);
    const muestra = clases.slice(0, 8);
    const quedan = clases.length - muestra.length;
    return {
      asunto: `Ya estás dentro: ${curso}`,
      pre: 'Tu primera unidad ya está abierta. Empieza cuando quieras.',
      hero: {
        tono: 'lila', titulo: n ? `Hola, ${esc(n)}. Tu primera unidad ya está abierta` : 'Tu primera unidad ya está abierta',
        texto: clases.length
          ? `${clases.length === 1 ? 'Es una clase' : `Son ${enPalabras(clases.length)} clases`} de ${esc(temaDelCurso(curso))}${formatoDeClases(aula)}.${cortas.length > 1 ? ` Puedes empezar por la más corta: ${duracion(cortas[0].minutos, { larga: true })}.` : ''}`
          : `Tu lugar en ${esc(temaDelCurso(curso))} está confirmado. Lo estudias a tu ritmo, desde el celular o el computador.`,
        accion: { texto: 'Empezar mi primera clase', url: u(clases[0]?.url || cursoUrl) },
      },
      imagen: { src: foto(siteUrl, 'bienvenida-estudio.jpg'), alt: 'Química farmacéutica con una tableta en una biblioteca' },
      cuerpo: [
        muestra.length ? titular('Lo que vas a estudiar') : '',
        muestra.length ? filas(muestra.map((c) => ({ titulo: esc(c.titulo), dato: duracion(c.minutos) }))) : '',
        quedan > 0 ? parrafo(`Y ${quedan} ${quedan === 1 ? 'clase más' : 'clases más'} en esta unidad.`) : '',
        enlace('Ver el curso en el aula', u(cursoUrl)),
        parrafo('Si algo no te abre, responde este correo y te ayudamos.', 'margin:14px 0 0;'),
      ].join(''),
      firmado: false,
      motivo: 'Recibes este correo porque te inscribiste en un curso.',
      opciones: {
        certificado: certificadoDelCurso({ cursoUrl: aula.certificadoUrl || cursoUrl, precio, precioLista, venceEl }),
        whatsapp: { url: wa(`${n ? `Hola, soy ${n} y me` : 'Hola. Me'} inscribí en ${temaDelCurso(curso)}. Tengo una pregunta.`) },
      },
    };
  },

  'bienvenida-curso': ({ nombre, curso, cursoUrl, precio, precioLista, venceEl, aula = {} }) => ({
    asunto: `Te damos la bienvenida a ${temaDelCurso(curso)}`,
    pre: 'Cómo sacarle el máximo al curso, con acompañamiento y certificado.',
    hero: { tono: 'lila', antes: 'Te damos la bienvenida', titulo: esc(curso) },
    imagen: aula.portada ? { src: aula.portada, alt: `Portada: ${curso}`, url: conUtm(cursoUrl, 'ciclo', 'bienvenida-curso') } : null,
    cuerpo: [
      saludo(primerNombre(nombre)),
      parrafo('Es un gusto tenerte en el curso. Estas tres prácticas te ayudan a sacarle el máximo:'),
      lista([
        `${destacado('Avanza por clases cortas')} y resuelve el caso de cada una.`,
        `${destacado('Haz los quices:')} te dicen qué repasar antes de seguir.`,
        `${destacado('Participa en el foro')} y contrasta tu respuesta con otros profesionales.`,
      ]),
      boton('Continuar el curso', conUtm(aula.siguiente?.url || cursoUrl, 'ciclo', 'bienvenida-curso')),
    ].join(''),
    motivo: 'Recibes este correo porque te inscribiste en un curso.',
    opciones: {
      certificado: certificadoDelCurso({ cursoUrl: aula.certificadoUrl || cursoUrl, precio, precioLista, venceEl }),
      whatsapp: { titulo: '¿Tienes una pregunta?', url: wa(`${soy(nombre, ` y estoy en el curso ${curso}`)} Tengo una pregunta.`) },
    },
  }),

  // Diseño 4 · Precio. Faltan 48 horas o menos para que venza el descuento
  // de ESTA inscripción (lib/precio-certificado.js). Fecha y precios reales.
  'certificado-por-vencer': ({ nombre, curso, cursoUrl, precio, precioLista, venceEl, aula = {} }) => {
    const real = precio && precioLista && venceEl;
    const comprar = conUtm(aula.certificadoUrl || cursoUrl, 'ciclo', 'certificado-por-vencer');
    // Quien ya tiene el curso abierto compra el certificado; los demás, el curso completo.
    const que = aula.accesoCompleto ? `de tu certificado de ${esc(temaDelCurso(curso))}` : `del curso completo con certificado, ${esc(temaDelCurso(curso))},`;
    return {
      asunto: real ? `Tu precio de ${cifra(precio)} termina el ${fechaLarga(venceEl)}` : conNombre(nombre, `estudia ${temaDelCurso(curso)} con certificado`),
      pre: real ? `Después, ${aula.accesoCompleto ? 'el certificado' : 'el curso'} cuesta ${cifra(precioLista)}.` : 'Estudia con certificado, revisión de actividades y acompañamiento.',
      hero: real ? {
        tono: 'menta', antes: `Hasta el ${fechaLarga(venceEl)}`, cifra: cifra(precio),
        texto: `Es el precio ${que} durante los ${OFERTA_CERTIFICADO.diasDeLaOferta} días siguientes a tu inscripción: ${pesos(precio)} en Colombia. Después cuesta ${pesos(precioLista)}.${desdeOtroPais(precio)}`,
        accion: { texto: aula.accesoCompleto ? 'Obtener mi certificado' : 'Completar mi curso', url: comprar, variante: 'marino' },
      } : {
        tono: 'menta', titulo: esc(curso), texto: 'Puedes estudiarlo con certificado cuando quieras.',
        accion: { texto: 'Estudiar con certificado', url: comprar, variante: 'marino' },
      },
      cuerpo: [
        titular('Lo que incluye'),
        lista([
          aula.totalClases ? destacado(`Las ${aula.totalClases} clases${formatoDeClases(aula)}`) : destacado('Todas las clases del curso'),
          destacado('Un docente revisa tus actividades'),
          destacado('Acompañamiento por WhatsApp, en 48 horas hábiles'),
          destacado('Certificado con código y QR para verificarlo'),
        ]),
        parrafo(`Es un pago único con Mercado Pago: tarjeta, PSE, Nequi o Efecty.${aula.accesoCompleto === false ? ' Si prefieres seguir con la unidad gratis, no tienes que hacer nada.' : ''}`, 'margin:0;'),
      ].join(''),
      firmado: false,
      motivo: 'Recibes este correo porque te inscribiste en un curso.',
      opciones: {
        certificado: null,
        whatsapp: { titulo: '¿Tienes dudas?', url: wa(`${soy(nombre)} Tengo una pregunta sobre el certificado de ${temaDelCurso(curso)}.`) },
      },
    };
  },

  'recordatorio-curso': ({ nombre, curso, cursoUrl, precio, precioLista, venceEl, aula = {} }) => {
    const clases = aula.unidad?.clases || [];
    const corta = aula.enOrden ? clases[0] : clases.filter((c) => c.minutos).sort((a, b) => a.minutos - b.minutos)[0];
    const min = duracion(corta?.minutos, { larga: true });
    return {
      asunto: conNombre(nombre, 'tu curso te espera'),
      pre: min ? `Empieza con una clase de ${min}.` : 'Una clase hoy es suficiente para empezar.',
      hero: {
        tono: 'marino', titulo: 'Tu primera clase te espera',
        texto: `${primerNombre(nombre) ? `${esc(primerNombre(nombre))}, te` : 'Te'} inscribiste en ${esc(temaDelCurso(curso))} y aún no has comenzado.${min ? ` Puedes empezar con una clase de ${min}: ${esc(corta.titulo)}.` : ' No necesitas una tarde libre: puedes empezar con una sola clase.'}`,
        accion: { texto: 'Empezar ahora', url: conUtm(corta?.url || cursoUrl, 'ciclo', 'recordatorio-curso') },
      },
      imagen: aula.portada ? { src: aula.portada, alt: `Portada: ${curso}`, url: conUtm(cursoUrl, 'ciclo', 'recordatorio-curso') } : null,
      cuerpo: [
        clases.length > 1 ? titular('La primera unidad está abierta') : '',
        clases.length > 1 ? filas(clases.slice(0, 5).map((c) => ({ titulo: esc(c.titulo), dato: duracion(c.minutos) }))) : '',
        enlace('Ver el curso en el aula', conUtm(cursoUrl, 'ciclo', 'recordatorio-curso')),
      ].join(''),
      firmado: false,
      motivo: 'Recibes este correo porque te inscribiste en un curso.',
      opciones: {
        certificado: certificadoDelCurso({ cursoUrl: aula.certificadoUrl || cursoUrl, precio, precioLista, venceEl }),
        whatsapp: { titulo: '¿Algo te frena?', texto: 'Cuéntanos por WhatsApp y te ayudamos a organizar tu avance.', url: wa(`${soy(nombre)} Quiero ayuda para avanzar en ${temaDelCurso(curso)}.`) },
      },
    };
  },

  // Diseño 6 · Certificado. Se emitió solo: curso completado y pagado
  // (certificado-automatico.js). El nombre y el código son los del documento.
  'certificado-emitido': ({ nombre, curso, codigo = '', siteUrl, cursoUrl = siteUrl, verificarUrl = `${siteUrl}/certificados${codigo ? `/${codigo}` : ''}`, aula = {} }) => ({
    asunto: conNombre(nombre, `tu certificado de ${temaDelCurso(curso)} ya está emitido`),
    pre: `${codigo ? `Código ${codigo}: compártelo` : 'Compártelo'} y agrégalo a LinkedIn.`,
    hero: {
      tono: 'lila', centro: true, titulo: primerNombre(nombre) ? `Lo lograste, ${esc(primerNombre(nombre))}` : 'Lo lograste',
      texto: `Completaste ${esc(temaDelCurso(curso))}. Tu certificado ya está emitido.`,
      extra: tarjetaDeCertificado({ titular: aula.titular, curso, codigo }),
      accion: { texto: 'Ver mi certificado', url: conUtm(verificarUrl, 'ciclo', 'certificado-emitido') },
    },
    cuerpo: [
      titular('Qué puedes hacer con él'),
      lista(QUE_HACER_CON_EL),
      enlace('Elegir mi próximo curso', conUtm(`${siteUrl}/cursos`, 'ciclo', 'certificado-emitido')),
      nota(`¿Quieres que tu número de documento aparezca en el certificado? Escríbenos por WhatsApp y lo agregamos. ${enlaceEnTexto('Ir a mi curso', conUtm(cursoUrl, 'ciclo', 'certificado-emitido-aula'))}.`),
      pdOferta(siteUrl, 'certificado-emitido'),
    ].join(''),
    firmado: false,
    motivo: 'Recibes este correo porque completaste un curso y se emitió tu certificado.',
    opciones: {
      certificado: { titulo: 'Suma otro certificado', texto: 'Sigue con otro curso de tu área y agrega un certificado más a tu perfil profesional.', accion: 'Ver más cursos', url: `${siteUrl}/cursos` },
      whatsapp: { url: wa(`${soy(nombre)} Recibí mi certificado de ${temaDelCurso(curso)} y tengo una pregunta.`) },
    },
  }),

  'certificado-pagado': ({ nombre, curso, cursoUrl, siteUrl, aula = {} }) => {
    // Quien acaba de comprar es quien más compra: la guía de su tema, si la hay.
    const r = recomendacionDeArea(curso);
    const urlGuia = r.guia ? conUtm(`${siteUrl}/guia/${r.guia}`, 'ciclo', 'certificado-pagado-guia') : null;
    return {
      asunto: `Tu certificado de ${temaDelCurso(curso)} ya está pagado`,
      pre: 'Así lo emites, lo verificas y lo agregas a LinkedIn.',
      hero: {
        tono: 'menta', antes: 'Pago aprobado', titulo: primerNombre(nombre) ? `Gracias, ${esc(primerNombre(nombre))}. Tu certificado ya está pagado` : 'Tu certificado ya está pagado',
        texto: `Recibimos el pago de ${esc(temaDelCurso(curso))}. Cuando cumplas los requisitos del curso, emites tu certificado desde el aula.`,
        accion: { texto: 'Ir a mi curso', url: conUtm(aula.siguiente?.url || cursoUrl, 'ciclo', 'certificado-pagado') },
      },
      imagen: aula.portada ? { src: aula.portada, alt: `Portada: ${curso}`, url: conUtm(cursoUrl, 'ciclo', 'certificado-pagado') } : null,
      cuerpo: [
        titular('Qué puedes hacer con él'),
        lista([`${destacado('Emitirlo')} desde la pestaña del certificado, en el aula.`, ...QUE_HACER_CON_EL]),
        urlGuia ? portadaGuia(siteUrl, r.guia, urlGuia) : '',
        urlGuia ? recuadro([etiqueta('Llévalo a la práctica'), subtitulo(esc(r.guiaTitulo)), enlace('Conocer la guía', urlGuia)].join('')) : '',
        pdOferta(siteUrl, 'certificado-pagado'),
      ].join(''),
      firmado: false,
      motivo: 'Recibes este correo porque pagaste un certificado en Edvanta.',
      opciones: {
        certificado: { titulo: 'Suma otro certificado', texto: 'Sigue con otro curso de tu área y agrega un certificado más a tu perfil profesional.', accion: 'Ver más cursos', url: `${siteUrl}/cursos` },
        whatsapp: { url: wa(`${soy(nombre)} Pagué el certificado de ${temaDelCurso(curso)} y tengo una pregunta.`) },
      },
    };
  },

  // Diseño 3 · Carrito. Empezó el pago y no lo terminó. Sin presión: puede
  // haber fallado la tarjeta o el banco. Si ya pagó, la confirmación tarda.
  'pago-pendiente': ({ nombre, curso, cursoUrl, siteUrl, pagarUrl = cursoUrl, precio, precioLista, venceEl, conKit = KIT_CON_ENTREGA, aula = {} }) => {
    const pagar = conUtm(pagarUrl, 'ciclo', 'pago-pendiente');
    const que = [
      aula.totalClases ? `${aula.totalClases} clases${formatoDeClases(aula).replace(/^,/, '')}` : 'Curso completo',
      'revisión docente y certificado verificable',
    ].join(', ');
    return {
      asunto: conNombre(nombre, `tu certificado de ${temaDelCurso(curso)} quedó a un paso`),
      pre: 'Tu pago no se completó. Lo retomas cuando quieras, en un minuto.',
      hero: { tono: 'blanco', centro: true, titulo: 'Tu compra quedó a&nbsp;un&nbsp;paso' },
      imagen: aula.portada ? { src: aula.portada, alt: `Portada: ${curso}`, url: pagar } : null,
      cuerpo: [
        titular(esc(temaDelCurso(curso))),
        parrafo(`${que}.`, 'margin:0 0 14px;'),
        precio ? precioConLista(cifra(precio), precioLista ? cifra(precioLista) : null) : '',
        precio ? parrafo(`${pesos(precio)} en Colombia${precioLista && venceEl ? `, hasta el ${fechaLarga(venceEl)}` : ''}, en un solo pago.`, 'margin:0 0 14px;font-size:15px;line-height:23px;') : '',
        boton('Completar mi compra', pagar),
        nota('Empezaste el pago y no se completó. Suele pasar: la tarjeta, el banco o la conexión. Si ya lo pagaste, no hagas nada: la confirmación puede tardar unos minutos.'),
      ].join(''),
      bandas: bandaDelKit(siteUrl, curso, 'pago-pendiente', conKit),
      firmado: false,
      motivo: 'Recibes este correo porque empezaste a pagar un curso y no terminaste.',
      opciones: {
        certificado: null,
        whatsapp: { titulo: '¿Problemas con el pago?', texto: 'Escríbenos por WhatsApp y te ayudamos a completarlo.', url: wa(`${soy(nombre)} Intenté pagar el certificado de ${temaDelCurso(curso)} y no se completó.`) },
      },
    };
  },

  // Diseño 6, para quien terminó (todas sus clases y requisitos) y aún no
  // tiene certificado. El precio y la fecha son los de ESTA inscripción.
  'curso-completado': ({ nombre, curso, siteUrl, cursoUrl, certificadoUrl = cursoUrl, precio, precioLista, venceEl }) => ({
    asunto: `Terminaste ${temaDelCurso(curso)}: tu certificado te espera`,
    pre: precio
      ? (venceEl ? `Llévate el certificado verificable por ${pesos(precio)} en Colombia, hasta el ${fechaLarga(venceEl)}.` : `Llévate el certificado verificable por ${pesos(precio)} en Colombia.`)
      : 'Llévate el certificado verificable de tu curso.',
    hero: {
      tono: 'lila', centro: true, titulo: primerNombre(nombre) ? `Lo lograste, ${esc(primerNombre(nombre))}` : 'Lo lograste',
      texto: `Completaste ${esc(temaDelCurso(curso))}. Falta un paso: tu certificado.`,
      accion: { texto: 'Obtener mi certificado', url: conUtm(certificadoUrl, 'ciclo', 'curso-completado') },
    },
    cuerpo: [
      precio ? precioConLista(cifra(precio), precioLista ? cifra(precioLista) : null) : '',
      parrafo(precio
        ? (precioLista && venceEl
          ? `${pesos(precio)} en Colombia hasta el ${destacado(fechaLarga(venceEl))}, en un solo pago. Después cuesta ${pesos(precioLista)}.${desdeOtroPais(precio)}`
          : `${pesos(precio)} en Colombia, en un solo pago.`)
        : 'Lo pides desde el aula.'),
      titular('Qué puedes hacer con él'),
      lista(QUE_HACER_CON_EL),
      siteUrl ? enlace('Elegir mi próximo curso', conUtm(`${siteUrl}/cursos`, 'ciclo', 'curso-completado')) : '',
    ].join(''),
    firmado: false,
    motivo: 'Recibes este correo porque terminaste un curso.',
    opciones: {
      certificado: null,
      whatsapp: { titulo: '¿Tienes dudas?', url: wa(`${soy(nombre)} Terminé ${temaDelCurso(curso)} y tengo una pregunta sobre el certificado.`) },
    },
  }),

  // Diseño 5 · Retomar. Iba a mitad de curso y lleva 10 días sin entrar.
  // La clase, sus minutos y el caso son los de la clase que le sigue.
  'reactivacion-curso': ({ nombre, curso, cursoUrl, avance, precio, precioLista, venceEl, aula = {} }) => {
    const n = primerNombre(nombre);
    const sigue = aula.siguiente || null;
    const donde = sigue && aula.posicion && aula.totalClases ? `la clase ${aula.posicion} de ${aula.totalClases}` : null;
    const min = duracion(sigue?.minutos, { larga: true });
    const seguir = conUtm(sigue?.url || cursoUrl, 'ciclo', 'reactivacion-curso');
    return {
      asunto: min
        ? `Tu próxima clase dura ${min}`
        : Number.isFinite(avance) ? conNombre(nombre, `vas en el ${avance} % de ${temaDelCurso(curso)}`) : conNombre(nombre, `tu avance en ${temaDelCurso(curso)} te espera`),
      pre: donde ? `Sigue donde quedaste, en ${donde}.` : 'Retoma donde quedaste: lo que ya avanzaste sigue guardado.',
      hero: {
        tono: 'marino', titulo: donde ? `Quedaste en la clase&nbsp;${aula.posicion} de&nbsp;${aula.totalClases}` : Number.isFinite(avance) ? `Vas en el ${avance} % del curso` : 'Tu avance te espera',
        previo: donde ? segmentos(aula.posicion, aula.totalClases) : '',
        texto: `${n ? `${esc(n)}, tu` : 'Tu'} avance en ${esc(temaDelCurso(curso))} está guardado.${min ? ` La clase que sigue dura ${min}${sigue.caso ? ' y termina con un caso para decidir' : ''}.` : ' Retomas exactamente donde quedaste.'}`,
        accion: { texto: 'Seguir mi clase', url: seguir },
      },
      imagen: aula.portada ? { src: aula.portada, alt: `Portada: ${curso}`, url: seguir } : null,
      cuerpo: [
        sigue?.caso ? titular('El caso que te espera') : sigue ? titular(esc(sigue.titulo)) : '',
        sigue?.caso ? parrafo(`${esc(sigue.caso.contexto)} ${esc(sigue.caso.pregunta)}`, 'margin:0;') : '',
        sigue?.caso ? enlace('Responder en la clase', seguir) : '',
        sigue && !sigue.caso && sigue.gancho ? parrafo(esc(sigue.gancho.texto), 'margin:0;') : '',
        sigue && !sigue.caso ? enlace('Abrir la clase', seguir) : '',
      ].join(''),
      firmado: false,
      motivo: 'Recibes este correo porque te inscribiste en un curso.',
      opciones: {
        certificado: certificadoDelCurso({ cursoUrl: aula.certificadoUrl || cursoUrl, precio, precioLista, venceEl }),
        whatsapp: { titulo: '¿Algo te frena?', texto: 'Cuéntanos por WhatsApp y te ayudamos a terminar.', url: wa(`${soy(nombre)} Quiero ayuda para terminar ${temaDelCurso(curso)}.`) },
      },
    };
  },

  // Diseño 2 · Clase de la semana. APAGADO por defecto: solo sale con
  // CORREO_CLASE_SEMANAL=enviar (correo-clases.js). El contenido es el de
  // la clase publicada; si no hay clase, no hay correo.
  'clase-semana': ({ nombre, curso, cursoUrl, siteUrl, clase, precio, precioLista, venceEl, aula = {} }) => {
    if (!clase?.titular) throw new Error('El correo de la clase de la semana necesita una clase con contenido.');
    const ver = conUtm(clase.url, 'ciclo', 'clase-semana');
    return {
      asunto: clase.asunto || clase.titular,
      pre: clase.pre || `De la clase «${clase.titulo}».`,
      hero: {
        tono: 'marino', titulo: esc(clase.titular), texto: esc(clase.texto),
        extra: clase.cifras ? dosCifras(clase.cifras.map((c) => ({ cifra: esc(c.cifra), texto: esc(c.texto) }))) : '',
        accion: clase.pasos ? null : { texto: 'Ver la clase completa', url: ver },
      },
      cuerpo: clase.pasos ? [
        titular(esc(clase.tituloPasos || 'Paso a paso')),
        pasos(clase.pasos.map((p) => ({ titulo: esc(p.titulo), texto: esc(p.texto) }))),
        boton('Ver la clase completa', ver),
      ].join('') : [titular(esc(clase.titulo)), parrafo(`Es la clase que sigue en ${esc(temaDelCurso(curso))}${duracion(clase.minutos) ? ` y dura ${duracion(clase.minutos, { larga: true })}` : ''}.`, 'margin:0;')].join(''),
      bandas: clase.imagen ? `<tr><td style="font-size:0;line-height:0;"><a href="${esc(ver)}" target="_blank"><img src="${esc(foto(siteUrl, clase.imagen.archivo))}" width="640" alt="${esc(clase.imagen.alt)}" style="display:block;width:100%;max-width:640px;height:auto;border:0;"></a></td></tr>` : '',
      firmado: false,
      marketing: true,
      motivo: 'Recibes este correo porque te inscribiste en un curso.',
      opciones: {
        certificado: certificadoDelCurso({ cursoUrl: aula.certificadoUrl || cursoUrl, precio, precioLista, venceEl }),
        whatsapp: { titulo: '¿Tienes una pregunta?', url: wa(`${soy(nombre, ` y estoy en el curso ${curso}`)} Tengo una pregunta.`) },
      },
    };
  },

  // Pedir la calificación. Apagado hasta que administración lo encienda en el
  // panel (correo-opiniones.js). La estrella abre la ficha con esa nota
  // marcada; la opinión se guarda cuando la persona la envía allí.
  'opinion-curso': ({ nombre, curso, termino, fichaUrl }) => {
    const n = primerNombre(nombre);
    const opinar = (nota) => conUtm(`${fichaUrl}${nota ? `?estrellas=${nota}` : ''}#opiniones`, 'ciclo', 'opinion-curso');
    const estrella = (i) => `<td align="center" style="padding:0 5px;"><a href="${esc(opinar(i))}" target="_blank" aria-label="${i === 1 ? '1 estrella' : `${i} estrellas`}" style="display:block;font-family:Arial,sans-serif;font-size:40px;line-height:48px;color:#B7791F;text-decoration:none;">&#9733;</a><span class="e-g" style="font-family:Arial,sans-serif;font-size:14px;line-height:20px;color:#55667C;">${i}</span></td>`;
    return {
      asunto: conNombre(nombre, `¿cómo te fue con ${temaDelCurso(curso)}?`),
      pre: 'Califícalo con una a cinco estrellas. Toma un minuto.',
      hero: {
        tono: 'lila', centro: true, titulo: '¿Cómo te fue con el curso?',
        texto: `${n ? `${esc(n)}, ${termino ? 'terminaste' : 'ya hiciste más de la mitad de'}` : termino ? 'Terminaste' : 'Ya hiciste más de la mitad de'} ${esc(temaDelCurso(curso))}. Tu opinión le ayuda a otra persona a decidir si es para ella.`,
      },
      cuerpo: [
        titular('Elige tus estrellas', { centro: true }),
        `<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 22px;"><tr>${[1, 2, 3, 4, 5].map(estrella).join('')}</tr></table>`,
        parrafo('Se abre la página del curso con tu nota marcada. Allí escribes, si quieres, qué aprendiste y qué mejorarías, y la envías con tu cuenta.'),
        parrafo('Publicamos las buenas y las malas. Las críticas nos dicen qué clase hay que arreglar.', 'margin:0 0 20px;'),
        boton('Escribir mi opinión', opinar()),
      ].join(''),
      firmado: true,
      marketing: true,
      motivo: 'Recibes este correo porque estudias un curso en Edvanta.',
      opciones: {
        certificado: null,
        whatsapp: { titulo: '¿Algo no funcionó?', texto: 'Cuéntanos por WhatsApp y lo revisamos.', url: wa(`${soy(nombre)} Tengo un comentario sobre el curso ${curso}.`) },
      },
    };
  },

  novedades: ({ nombre, area, siteUrl }) => {
    const r = recomendacionDeArea(area);
    const u = (x) => conUtm(x, 'ciclo', 'novedades');
    const cursos = r.escuela ? `${siteUrl}/escuelas/${r.escuela}` : `${siteUrl}/cursos`;
    return {
      asunto: conNombre(nombre, 'lo nuevo en Edvanta para ti'),
      pre: r.guia ? 'Un curso y una guía seleccionada para tu área.' : 'Un curso para tu área, con la primera unidad abierta.',
      hero: { tono: 'lila', antes: 'Novedades del mes', titulo: area ? `Lo nuevo en ${esc(area)}` : 'Lo nuevo para tu práctica' },
      cuerpo: [
        saludo(primerNombre(nombre)),
        parrafo(`Esta es nuestra selección del mes para ti: ${r.guia ? 'un curso con la primera unidad abierta y una guía práctica para tu día a día' : 'cursos con la primera unidad abierta'}.`),
        recuadro([etiqueta('Curso recomendado'), parrafo(`Estudias en el aula, a tu ritmo; ${CURSO_COMPLETO}.`, 'margin:0;'), enlace('Ver los cursos', u(cursos))].join('')),
        r.guia ? portadaGuia(siteUrl, r.guia, u(`${siteUrl}/guia/${r.guia}`)) : '',
        r.guia ? recuadro([etiqueta('Guía seleccionada'), subtitulo(esc(r.guiaTitulo)), enlace('Conocer la guía', u(`${siteUrl}/guia/${r.guia}`))].join('')) : '',
        beneficio(siteUrl, 'ciclo', 'novedades'),
      ].join(''),
      marketing: true,
      opciones: {
        certificado: { url: cursos },
        whatsapp: { titulo: '¿Quieres una recomendación?', texto: 'Cuéntanos tu cargo y tu meta, y te sugerimos el curso indicado.', url: wa(`${soy(nombre)} Quiero una recomendación para este mes.`) },
      },
    };
  },
};

/** Qué correo de registro corresponde a cada página /unete o encuesta. */
// Los correos al equipo de una institución: de servicio, sin venta (plantillas-equipo.js).
Object.assign(PLANTILLAS, PLANTILLAS_EQUIPO);

export function plantillaDeRegistro({ publico, interes }) {
  if (interes === 'asesoria') return 'registro-asesoria';
  if (publico === 'institucion') return 'registro-institucion';
  if (publico === 'paciente') return 'registro-paciente';
  if (interes === 'guia') return 'registro-guia';
  return 'registro-profesional';
}

export function armarCorreo(plantilla, datos) {
  const fn = PLANTILLAS[plantilla];
  if (!fn) throw new Error(`No existe la plantilla ${plantilla}`);
  const siteUrl = String(datos.siteUrl || 'https://edvanta.co').replace(/\/+$/, '');
  const { asunto, ...carta } = fn({ ...datos, siteUrl });
  if (COMERCIALES[plantilla]) {
    carta.marketing = true;
    carta.motivo = carta.motivo || COMERCIALES[plantilla];
  }
  const cursoUrl = datos.cursoUrl || String(datos.pagarUrl || datos.certificadoUrl || '').replace(/\/certificado$/, '');
  const tutora = CON_TUTORA.has(plantilla) ? tutoraParaCorreo(cursoUrl) : null;
  if (tutora) carta.tutora = { ...tutora, curso: datos.curso, url: `${cursoUrl}?tutora=1` };
  const correo = {
    subject: asunto,
    html: cartaCorreo({ ...carta, siteUrl, asunto, campana: 'ciclo', contenido: plantilla, bajaUrl: datos.bajaUrl }),
  };
  // La baja de un clic del propio programa de correo (RFC 8058).
  if (carta.marketing && datos.bajaUrl) {
    correo.headers = { 'List-Unsubscribe': `<${datos.bajaUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' };
  }
  return correo;
}

/**
 * Correos automáticos que invitan a seguir o a pagar. Nadie los pidió, así
 * que llevan enlace de baja y no salen a quien ya se dio de baja (Ley 1581
 * de 2012). El texto dice por qué le llegan. La inscripción, el pago y el
 * certificado no están aquí: responden a algo que la persona hizo.
 */
const COMERCIALES = {
  'certificado-por-vencer': 'Recibes este correo porque te inscribiste en un curso de Edvanta.',
  'recordatorio-curso': 'Recibes este correo porque te inscribiste en un curso de Edvanta.',
  'reactivacion-curso': 'Recibes este correo porque te inscribiste en un curso de Edvanta.',
  'curso-completado': 'Recibes este correo porque terminaste un curso de Edvanta.',
  'pago-pendiente': 'Recibes este correo porque empezaste el pago de un certificado en Edvanta.',
};
const respetaLaBaja = (plantilla) => Boolean(COMERCIALES[plantilla]) || ['novedades', 'clase-semana', 'opinion-curso'].includes(plantilla);

/** Los correos de un curso que presentan a su tutora virtual (avatares.js). */
const CON_TUTORA = new Set([
  'inscripcion-curso', 'bienvenida-curso', 'certificado-por-vencer', 'recordatorio-curso',
  'pago-pendiente', 'curso-completado', 'reactivacion-curso', 'clase-semana',
]);

/** Los correos de un curso: su `clave` empieza por el id del curso. */
const DE_CURSO = new Set([
  'inscripcion-curso', 'bienvenida-curso', 'certificado-por-vencer', 'recordatorio-curso', 'certificado-emitido', 'certificado-pagado',
  'pago-pendiente', 'curso-completado', 'reactivacion-curso', 'clase-semana',
]);

/**
 * Completa los datos de un correo de curso con lo que hay en la base
 * (correo-datos.js). Lo que ya trae quien envía manda; si el curso no es
 * el mismo, no se agrega nada.
 */
async function completarDatos(db, { correo, plantilla, clave, datos, siteUrl, now }) {
  if (!DE_CURSO.has(plantilla) || datos.aula) return datos;
  const cursoUrl = datos.cursoUrl || String(datos.pagarUrl || datos.certificadoUrl || '').replace(/\/certificado$/, '');
  const aula = await datosDelCurso(db, { correo, cursoId: /^\d+/.exec(String(clave))?.[0], cursoUrl, siteUrl, now });
  if (aula.titulo !== datos.curso) return datos;
  const todo = { ...datos, cursoUrl, aula };
  const { oferta } = aula;
  if (oferta && (!datos.precio || Number(datos.precio) === Number(oferta.precio))) {
    todo.precio = oferta.precio;
    if (datos.precioLista === undefined) todo.precioLista = oferta.precioLista;
    if (datos.venceEl === undefined) todo.venceEl = oferta.venceEl;
  }
  return todo;
}

/**
 * Envía un correo del embudo una sola vez por (correo, plantilla, clave).
 * Nunca lanza: si falla, la acción de la persona ya quedó hecha.
 */
export async function enviarCorreoEmbudo(db, mailer, { correo, plantilla, clave = '', datos, now = new Date() }) {
  if (!mailer || !correo) return false;
  try {
    const { rows } = await db.query(
      `INSERT INTO embudo_correos (correo, plantilla, clave) VALUES (lower($1), $2, $3)
       ON CONFLICT (correo, plantilla, clave) DO NOTHING RETURNING id`,
      [correo, plantilla, String(clave)],
    );
    if (!rows.length) return false;
    // La fila queda anotada como no enviada: así no se vuelve a intentar.
    if (respetaLaBaja(plantilla)) {
      const { rows: bajas } = await db.query('SELECT 1 FROM correos_bajas WHERE correo = lower($1)', [correo]);
      if (bajas.length) return false;
    }
    const siteUrl = String(datos.siteUrl || 'https://edvanta.co').replace(/\/+$/, '');
    const secreto = secretoDeBajas();
    const completos = await completarDatos(db, { correo, plantilla, clave, datos, siteUrl, now });
    // El enlace de baja lleva el id de este envío: un clic, sin escribir nada.
    const mensaje = armarCorreo(plantilla, { ...completos, bajaUrl: datos.bajaUrl || (secreto ? enlaceDeBaja(siteUrl, rows[0].id, secreto) : undefined) });
    // El mailer devuelve el id de Resend (o true) si salió: el id une el
    // envío con sus eventos en el CRM.
    const enviado = await mailer.send({ to: correo, ...mensaje });
    const ok = Boolean(enviado);
    await db.query(
      'UPDATE embudo_correos SET enviado = $2, resend_id = $3 WHERE id = $1',
      [rows[0].id, ok, typeof enviado === 'string' ? enviado : null],
    );
    return ok;
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', msg: 'No salió el correo del embudo', plantilla, error: err.message }));
    return false;
  }
}
