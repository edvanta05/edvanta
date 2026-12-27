/**
 * Marca de las infografías: paleta, temas de lámina, formatos de salida y
 * acento por producto.
 *
 * Los colores son los del rediseño vigente de Edvanta, el de las landings de
 * medicamentos y las piezas de redes: azul 152D60, verde azulado 1F666C,
 * menta, lavanda, salmón, amarillo y papel crema. Las piezas se rinden fuera
 * del sitio, así que la paleta se repite aquí; si el rediseño cambia, se
 * cambia aquí también.
 *
 * ACENTO POR PRODUCTO
 * El acento es el único color que cambia entre productos. Hoy todos usan el
 * acento de Edvanta. Para cargar la paleta de un laboratorio hay que cumplir
 * las dos condiciones de `docs/infografias/DISENO.md`: manual de marca del
 * titular y canal restringido. Nunca se escribe una paleta de memoria.
 */

export const TOKENS = {
  navy: '#152D60',
  navyDeep: '#0D1F47',
  tinta: '#2B3350',
  tinta2: '#4A5068',
  crema: '#F5F4EF',
  lavanda: '#E9E5F3',
  lavandaSuave: '#F3F0FB',
  menta: '#A9DBDE',
  mentaSuave: '#F0F7F7',
  salmon: '#FFB9AB',
  salmonSuave: '#FFE6E0',
  amarillo: '#FFE9A8',
  amarilloFuerte: '#FEE077',
  teal: '#1F666C',
  tealClaro: '#2F8A8F',
  blanco: '#FFFFFF',
  linea: '#E3E1DA',
  lineaFuerte: '#CFCCC2',
};

/** Fondos de pieza. El tema cambia el aire de la lámina, no la marca. */
export const TEMAS = {
  crema: { fondo: '#F5F4EF', textura: 'cuadricula', trama: 'rgba(21,45,96,0.07)', chip: '#FFE9A8', chipTexto: '#152D60' },
  lavanda: { fondo: '#F0EDF9', textura: 'cuadricula', trama: 'rgba(21,45,96,0.08)', chip: '#FFE9A8', chipTexto: '#152D60' },
  menta: { fondo: '#EAF5F4', textura: 'cuadricula', trama: 'rgba(31,102,108,0.10)', chip: '#1F666C', chipTexto: '#FFFFFF' },
  salmon: { fondo: '#FFE6E0', textura: 'puntos', trama: 'rgba(21,45,96,0.10)', chip: '#FFFFFF', chipTexto: '#152D60' },
  navy: { fondo: '#152D60', textura: 'puntos', trama: 'rgba(255,255,255,0.14)', chip: '#A9DBDE', chipTexto: '#152D60', oscuro: true },
  /* Tema de la marca LIRATIDA. Solo para piezas de canal restringido. */
  liratida: {
    fondo: '#F6F5FB', textura: 'puntos', trama: 'rgba(51,40,119,0.08)',
    chip: '#332877', chipTexto: '#FFFFFF', familia: 'liratida',
    titulo: '#332877', tinta: '#2F3446', tinta2: '#4A4F5C', linea: '#E2E0EE',
    cabeza: 'linear-gradient(120deg, #5A1F6E 0%, #332877 52%, #0371B0 100%)',
  },
};

/** Acento de Edvanta: el que usan todas las piezas mientras no haya manual de marca. */
export const ACENTO_EDVANTA = {
  nombre: 'Edvanta',
  origen: 'Paleta del rediseño de landings de medicamentos: azul 152D60, verde azulado 1F666C y menta A9DBDE.',
  fuerte: TOKENS.teal,
  medio: TOKENS.tealClaro,
  suave: TOKENS.menta,
};

/**
 * Productos. `acento: null` significa «usa el de Edvanta».
 * Para poner el de un laboratorio: { nombre, origen, fuerte, medio, suave },
 * donde `origen` cita el manual de marca y su fecha, y la pieza que lo usa
 * tiene `canal: 'restringido'`.
 */
export const PRODUCTOS = {
  /**
   * LIRATIDA de Pharmarket AI S.A.S.: material de marca, solo canal
   * restringido. Los colores son los del sitio de marca y de la ficha
   * comercial del titular; no se escriben de memoria.
   */
  liratida: {
    molecula: 'LIRATIDA® (liraglutida) 6 mg/mL',
    titulo: 'LIRATIDA',
    titular: 'Pharmarket AI S.A.S.',
    linea: 'Línea metabólica',
    contacto: {
      rotulo: 'Atención al profesional y farmacovigilancia',
      telefono: '+57 315 310 6663',
      sitio: 'pharmarket.co',
      ciudad: 'Medellín, Colombia · Reg. San. INVIMA [N.º]',
    },
    acento: {
      nombre: 'LIRATIDA',
      origen: 'Tokens del sitio de marca de LIRATIDA y ficha comercial PM-CO-000001 de Pharmarket AI S.A.S., recibidas el 27-dic-2026.',
      fuerte: '#332877',
      medio: '#72277A',
      suave: '#22C3B8',
    },
    nota: 'Reg. San. INVIMA por definir en el material del titular: las piezas llevan el pie tal como lo trae la ficha.',
  },
  liraglutida: {
    molecula: 'Liraglutida',
    titulo: 'Liraglutida',
    acento: null,
    nota: 'Sin registro INVIMA al 27-dic-2026: las piezas nombran la molécula, nunca una marca.',
  },
};

export const FORMATOS = {
  web: { ancho: 1600, alto: 900, columnas: 2, escala: 0.78, nombre: 'Web y descarga' },
  cuadrado: { ancho: 1080, alto: 1080, columnas: 1, escala: 0.92, nombre: 'Redes, cuadrado' },
  vertical: { ancho: 1080, alto: 1350, columnas: 1, escala: 1, nombre: 'Redes, vertical' },
  a4: { ancho: 1240, alto: 1754, columnas: 1, escala: 0.96, nombre: 'Carpeta de visita, A4 a 150 ppp' },
};

/** Pie legal por público. El de pacientes nunca se puede quitar. */
export const AVISOS = {
  pacientes: 'Material educativo de Edvanta. No reemplaza la consulta médica ni sustituye la información que entrega tu equipo de salud. No cambies tu dosis por tu cuenta.',
  profesionales: 'Información científica dirigida exclusivamente a profesionales de la salud. Distribución restringida; no es publicidad ni material para pacientes.',
};

export const acentoDe = (producto) => PRODUCTOS[producto]?.acento ?? ACENTO_EDVANTA;
