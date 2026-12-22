/**
 * ============================================================
 *  coleccion.js — La landing /coleccion (tráfico de TikTok Ads)
 *
 *  De dónde sale cada dato:
 *   · Precio: preciosGuias.js (Hotmart). No se escribe a mano.
 *   · 11 guías, grupo de WhatsApp, actualizaciones y garantía de 15 días:
 *     ficha y página de pago de Hotmart (C99303085S), leídas el 22-dic-2026.
 *   · Títulos: la imagen de la colección (img/port-coleccion.jpg). Las
 *     descripciones, de fst.js y de la portada de cada guía.
 *
 *  Reglas de TikTok para salud: nada de curar, sanar, tratar o bajar de
 *  peso; ningún resultado prometido; ningún testimonio sin autorización.
 *  Lo comprueba src/__tests__/coleccion-landing.test.jsx.
 * ============================================================
 */
import { PRECIOS_GUIAS } from './preciosGuias.js';
import { conOrigen } from '../lib/hotmart.js';

const SLUG = 'coleccion-bienestar-tiroideo';
const PRECIO = PRECIOS_GUIAS[SLUG];

export const COLECCION = {
  slug: SLUG,
  nombre: 'Colección Bienestar Tiroideo desde 0',
  pago: 'https://pay.hotmart.com/C99303085S',
  valor: PRECIO.valor,
  moneda: PRECIO.moneda,
  precio: `$${PRECIO.valor.toLocaleString('es-CO')}`,
  garantiaDias: 15,
  portada: '/img/portadas/coleccion-bienestar-tiroideo.webp',
};

/** Lo que se le cuenta a TikTok: sin mencionar la condición. */
export const PRODUCTO_TIKTOK = { id: 'coleccion-fst', nombre: 'Colección de guías digitales', valor: PRECIO.valor, moneda: PRECIO.moneda };

export const META_COLECCION = {
  titulo: 'Colección Bienestar Tiroideo: 11 guías digitales',
  descripcion: `11 guías digitales sobre exámenes, medicamentos y alimentación, escritas por una química farmacéutica que vive sin tiroides. ${COLECCION.precio} ${COLECCION.moneda}.`,
  imagen: '/img/unete/og-guias.jpg',
};

export const GUIAS = {
  niveles: { titulo: 'Controlando tus niveles', texto: 'TSH, T4, T3 y anticuerpos: qué mide cada examen y cómo llevar el seguimiento.' },
  sintomas: { titulo: 'Manejo de síntomas', texto: 'Estrategias para el cansancio, el frío y la niebla mental del día a día.', portada: 'maneja-los-sintomas-de-la-tiroides' },
  vivir: { titulo: 'Vivir sin tiroides', texto: 'Medicación, hábitos y calidad de vida después de la tiroidectomía.' },
  postoperatorio: { titulo: 'Postoperatorio', texto: 'Los primeros pasos tras la cirugía: cuidados y señales de alarma.' },
  yodo: { titulo: 'Yodoterapia I-131', texto: 'Qué esperar, cómo prepararte y qué cuidados tener.', portada: 'guia-yodoterapia-i-131' },
  nutricional: { titulo: 'Guía nutricional', texto: 'Las bases para organizar tu alimentación con enfoque antiinflamatorio.' },
  comer: { titulo: 'Aprende a comer antiinflamatorio', texto: 'Comida variada y sencilla, con ideas para organizar tus platos.', portada: 'alimentacion-antiinflamatoria' },
  ayunos: { titulo: 'Guía de ayunos', texto: 'Tipos de ayuno, claves y cuidados que debes conocer antes de intentarlo.', portada: 'guia-completa-de-ayunos' },
  jugos: { titulo: 'Jugos digestivos', texto: 'Recetas de jugos y bebidas para variar tu semana.', portada: 'jugos-digestivos-para-tu-tiroides' },
  snacks: { titulo: 'Snacks ricos en selenio', texto: 'Opciones de menos de un dólar.' },
  leches: { titulo: 'Leches vegetales', texto: 'Bebidas vegetales para preparar en casa.' },
};

export const GRUPOS = [
  { titulo: 'Entender tu tiroides y tu tratamiento', guias: ['niveles', 'sintomas', 'vivir', 'postoperatorio', 'yodo'] },
  { titulo: 'Organizar lo que comes', guias: ['nutricional', 'comer', 'ayunos', 'jugos', 'snacks', 'leches'] },
];

/** Por dónde empezar. La elección se queda en la pantalla: no se mide ni se guarda. */
export const NECESIDADES = [
  { id: 'examenes', texto: 'Entender mis exámenes', guias: ['niveles', 'sintomas'], consejo: 'Lee la primera con tu último examen al lado y anota las preguntas para tu consulta.' },
  { id: 'comer', texto: 'Saber qué comer', guias: ['nutricional', 'comer', 'snacks'], consejo: 'Empieza por las bases y deja las recetas para después: así eliges con criterio.' },
  { id: 'energia', texto: 'Llevar mejor mis síntomas', guias: ['sintomas', 'niveles'], consejo: 'Registra tus síntomas unos días antes de tu cita. A tu médico le sirve verlos en orden.' },
  { id: 'cirugia', texto: 'Prepararme para la cirugía', guias: ['postoperatorio', 'vivir', 'niveles'], consejo: 'Lee la del postoperatorio antes de la cirugía y ten a la mano las señales de alarma.' },
  { id: 'yodo', texto: 'Prepararme para el yodo', guias: ['yodo', 'vivir'], consejo: 'Tu centro de medicina nuclear tiene la última palabra sobre la preparación.' },
];

export const INCLUYE = [
  'Las 11 guías en formato digital',
  'Menús y recetas con enfoque antiinflamatorio',
  'Grupo de WhatsApp con acompañamiento farmacéutico',
  'Actualizaciones sin costo',
];

export const PASOS = [
  ['Pagas en Hotmart', 'Con tarjeta, Nequi u otros medios. Ves el total antes de pagar.'],
  ['Te llega el acceso', 'Al correo que escribas en la compra, apenas se aprueba el pago.'],
  ['Empiezas por lo tuyo', 'Lees en el celular o el computador, en el orden que necesites.'],
];

export const PREGUNTAS = [
  ['¿Me sirve si tengo hipotiroidismo, hipertiroidismo o Hashimoto?', 'Sí. La colección está escrita para esas tres condiciones y para quienes viven sin tiroides. No tienes que leerlo todo: empieza por la guía que responde lo que necesitas hoy.'],
  ['¿Reemplaza la consulta con mi médico?', 'No. Es material educativo y no reemplaza a tu equipo de salud. Te ayuda a entender tu condición y a llegar con mejores preguntas. No cambies ni suspendas un medicamento por tu cuenta.'],
  ['¿Es un libro impreso?', 'No. Son guías digitales. El acceso llega a tu correo y puedes leerlas en el celular, la tableta o el computador.'],
  ['¿Y si no es lo que esperaba?', `Tienes ${COLECCION.garantiaDias} días de garantía. Pides el reembolso en Hotmart, según sus condiciones.`],
  ['¿Puedo comprar desde otro país?', 'Sí. Hotmart te muestra el precio en tu moneda y los medios de pago disponibles antes de pagar.'],
];

export const LIMITE = 'Aquí no vas a encontrar curas, dietas milagro ni cambios de dosis. Tu tratamiento lo decides con tu médico. Las guías te ayudan a entenderlo.';

const limpio = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28);

/**
 * Enlace de pago con el origen de la venta:
 *   src  qué botón vendió (edv-<guía>-landing-<botón>), como las demás guías.
 *   sck  qué anuncio vendió: fuente_campaña_anuncio, tomado de los utm.
 *   ttclid y utm_*  siguen a Hotmart para que su píxel reconozca el anuncio.
 */
export function enlaceDePago(boton, busqueda = '') {
  const u = new URL(conOrigen(COLECCION.pago, SLUG, `landing-${boton}`));
  const q = new URLSearchParams(busqueda);
  const sck = ['utm_source', 'utm_campaign', 'utm_content'].map((k) => limpio(q.get(k))).filter(Boolean).join('_');
  if (sck) u.searchParams.set('sck', sck);
  for (const k of ['ttclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const v = q.get(k);
    if (v) u.searchParams.set(k, v.slice(0, 500));
  }
  return u.toString();
}
