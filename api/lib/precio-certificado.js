/**
 * ============================================================
 *  precio-certificado.js — Cuánto paga cada persona por su certificado
 *
 *  Una sola fuente para la ficha, el carrito, el aula y Mercado Pago.
 *  El cobro es siempre en pesos colombianos (la cuenta de Mercado Pago
 *  es colombiana); el país solo cambia el monto.
 *
 *  Regla legal (Ley 1480 de 2011, arts. 29, 30 y 33; Circular Única de
 *  la SIC): un «precio antes» solo se anuncia si de verdad se cobra. Por
 *  eso el descuento no existe sin un precio de lista y sin una condición
 *  real que lo limite:
 *   · `diasDeLaOferta`: el descuento rige desde la inscripción durante N
 *     días; después se paga el precio de lista.
 *   · `hasta`: la campaña termina en una fecha; después, precio de lista.
 *  Si no hay precio de lista, se cobra el precio por país sin anunciar
 *  descuento alguno. Nunca hay contadores que se reinician.

 * ============================================================
 */

/**
 * Niveles de precio (decisión de la propietaria, 27-dic-2026). El precio
 * de cada curso es `aula_courses.certificate_price`: lo que paga en
 * Colombia quien compra con la oferta de bienvenida. Lo pone la migración
 * 294 según el área y el nivel del curso; se cambia curso por curso desde
 * la administración del aula.
 */
export const NIVELES_DE_PRECIO = Object.freeze([
  Object.freeze({ id: 'especializado', nombre: 'Especializado', precio: 120000, para: 'Calidad farmacéutica: gestión de calidad, BPM, BPL, auditoría, validaciones, central de mezclas.' }),
  Object.freeze({ id: 'avanzado', nombre: 'Avanzado', precio: 100000, para: 'Asuntos regulatorios, farmacología y farmacoterapia.' }),
  Object.freeze({ id: 'profesional', nombre: 'Profesional', precio: 80000, para: 'Habilidades blandas, marketing farmacéutico y visita médica de nivel intermedio o avanzado.' }),
  Object.freeze({ id: 'esencial', nombre: 'Esencial', precio: 60000, para: 'Cursos básicos o cortos: habilidades blandas y marketing básicos, visita médica básica, manipulación de alimentos.' }),
]);

/** El nivel de un precio, o null si es un precio fuera de la tabla. */
export const nivelDePrecio = (precio) => NIVELES_DE_PRECIO.find((n) => n.precio === Number(precio)) || null;

/**
 * La oferta, igual para todos los cursos (decisión de la propietaria,
 * 27-dic-2026):
 *  · Bienvenida: quien compra al inscribirse o en sus primeros 7 días paga
 *    el precio del curso, que es el precio de lista con el 30 % de
 *    descuento. Después rige el precio de lista, que SÍ se cobra (Ley 1480):
 *    precio ÷ 0,70, redondeado a mil, con tope de 180.000. Así:
 *    120.000 → 171.000; 100.000 → 143.000; 80.000 → 114.000; 60.000 → 86.000.
 *  · Por país: un descuento regional, según el poder adquisitivo, que baja
 *    el precio y la lista de ese país (la lista de cada país es la que se
 *    le cobra allí: el «antes» sigue siendo real). Los países que no están
 *    en la tabla pagan lo mismo que Colombia. Ya no hay recargo por ser de
 *    otro país (antes, 65.000 en vez de 60.000).
 *  · La comisión de Mercado Pago o PayPal va incluida en el precio: no se
 *    le suma al comprador. Finanzas registra el bruto, la comisión y el neto.
 * Quien se inscribió antes del lanzamiento cuenta sus 7 días desde él.
 */
export const OFERTA_CERTIFICADO = {
  /** % de descuento de bienvenida sobre la lista. 0 o null: no se anuncia descuento. */
  descuentoDeBienvenidaPct: 30,
  /** Tope del precio de lista, en COP. Incluye la comisión del medio de pago. */
  listaMaxima: 180000,
  /** Descuento regional en %, por país (ISO de 2 letras). */
  descuentoPorPais: {
    // 15 %: ingreso por persona algo menor que el de Colombia.
    PE: 15, EC: 15, PY: 15, GT: 15, SV: 15,
    // 30 %: ingreso por persona bastante menor.
    BO: 30, HN: 30, NI: 30, VE: 30, CU: 30, HT: 30,
  },
  /** Días desde la inscripción en que rige el precio de bienvenida. null: sin plazo. */
  diasDeLaOferta: 7,
  /** Las inscripciones anteriores cuentan su plazo desde esta fecha. */
  lanzamiento: '2026-11-18T00:00:00-05:00',
  /** Fin de la campaña (ISO con zona). null: sin fecha. */
  hasta: null,
  /** País que se asume si Cloudflare no lo dice (el precio de Colombia). */
  paisPorDefecto: 'CO',
  /**
   * Promesa anterior (Ley 1480, art. 33: una oferta anunciada se respeta
   * mientras dure). Quien se inscribió ANTES de `desde` recibió correos con
   * «$60.000 hasta el <fecha>» (65.000 desde otros países): hasta esa fecha
   * paga lo menor entre eso y el precio nuevo. Después, la lista nueva, que
   * es menor que la lista anterior de 199.000. `desde` es el día en que los
   * precios nuevos entran en producción.
   */
  // Los precios nuevos entraron en producción el 27-dic-2026 (hora de Colombia).
  promesaAnterior: { desde: '2026-12-27T04:00:00-05:00', porPais: { CO: 60000 }, resto: 65000 },
};

/** El precio más bajo de la tabla, para los textos «desde …». */
export const PRECIO_DESDE = Math.min(...NIVELES_DE_PRECIO.map((n) => n.precio));

const aMil = (n) => Math.round(Number(n) / 1000) * 1000;

/** Precio de lista para un precio con descuento de bienvenida, o null si no hay descuento. */
export function listaDe(precio, oferta = OFERTA_CERTIFICADO) {
  const pct = Number(oferta.descuentoDeBienvenidaPct) || 0;
  if (!(pct > 0 && pct < 100) || !(Number(precio) > 0)) return null;
  const tope = Number(oferta.listaMaxima) > 0 ? Number(oferta.listaMaxima) : Infinity;
  const lista = Math.min(aMil(Number(precio) / (1 - pct / 100)), tope);
  return lista > Number(precio) ? lista : null;
}

const PAIS = /^[A-Z]{2}$/;

/** País de quien pide, según Cloudflare (CF-IPCountry). null si no se sabe. */
export function paisDeSolicitud(req) {
  const raw = String(req?.headers?.['cf-ipcountry'] || '').trim().toUpperCase();
  // XX: desconocido; T1: Tor.
  return PAIS.test(raw) && raw !== 'XX' && raw !== 'T1' ? raw : null;
}

const DIA = 24 * 60 * 60 * 1000;

/**
 * Precio del certificado de un curso para una persona.
 *
 * @param {{certificate_price?: number}} curso
 * @param {{pais?: string|null, inscritoEl?: Date|string|null, ahora?: Date, oferta?: object}} ctx
 * @returns {{precio:number, lista:number|null, descuentoPct:number, conDescuento:boolean,
 *            pais:string|null, venceEl:string|null, moneda:'COP'}}
 */
export function precioDelCertificado(curso, { pais = null, inscritoEl = null, ahora = new Date(), oferta = OFERTA_CERTIFICADO } = {}) {
  const base = Number(curso?.certificate_price) || 0;
  const vacio = { precio: 0, lista: null, descuentoPct: 0, conDescuento: false, pais, venceEl: null, moneda: 'COP', nivel: null, descuentoPais: 0 };
  if (base <= 0) return vacio;

  // Descuento regional: baja el precio y, con él, la lista de ese país.
  const paisCobro = pais || oferta.paisPorDefecto || null;
  const descuentoPais = paisCobro ? Math.min(90, Math.max(0, Number(oferta.descuentoPorPais?.[paisCobro]) || 0)) : 0;
  let precio = descuentoPais > 0 ? aMil(base * (1 - descuentoPais / 100)) : base;
  const lista = listaDe(precio, oferta);
  const sinOferta = { ...vacio, nivel: nivelDePrecio(base)?.id || null, descuentoPais };

  if (!lista) return { ...sinOferta, precio };

  // La condición que hace real el descuento: un plazo o una fecha.
  const desde = (() => {
    let d = inscritoEl ? new Date(inscritoEl) : ahora;
    if (oferta.lanzamiento && d < new Date(oferta.lanzamiento)) d = new Date(oferta.lanzamiento);
    return d;
  })();
  const fechas = [];
  if (Number(oferta.diasDeLaOferta) > 0) fechas.push(new Date(desde.getTime() + Number(oferta.diasDeLaOferta) * DIA));
  if (oferta.hasta) fechas.push(new Date(oferta.hasta));
  // Sin plazo ni fecha, un «precio antes» sería permanente: no se anuncia.
  if (!fechas.length) return { ...sinOferta, precio };

  const vence = new Date(Math.min(...fechas.map((f) => f.getTime())));
  if (ahora >= vence) return { ...sinOferta, precio: lista, lista };

  // La promesa hecha antes del cambio de precios se cumple hasta que vence.
  const prom = oferta.promesaAnterior;
  if (prom?.desde && inscritoEl && new Date(inscritoEl) < new Date(prom.desde)) {
    const prometido = Number(prom.porPais?.[paisCobro] ?? prom.resto) || 0;
    if (prometido > 0 && prometido < precio) precio = prometido;
  }

  return {
    ...sinOferta,
    precio,
    lista,
    descuentoPct: Math.round((1 - precio / lista) * 100),
    conDescuento: true,
    venceEl: vence.toISOString(),
  };
}
