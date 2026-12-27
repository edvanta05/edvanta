/**
 * ============================================================
 *  portadasDeLaRed.js — Las seis portadas del perfil de la red
 *
 *  Diseño «Edvanta, rediseño de landings - Red de Químicos
 *  Farmacéuticos» (dic-2026). Se recortaron del PDF del diseño y viven en
 *  public/img/red/portadas/<clave>{,-800,-mosaico,-alta,-cuadro}.webp:
 *    <clave>.webp           1600×400, la portada del perfil (4:1).
 *    <clave>-800.webp       800×200, tarjetas de Colegas y del muro.
 *    <clave>-mosaico.webp   720×264, el mosaico de «Elige tu portada».
 *    <clave>-alta.webp      476×516, la franja de /red.
 *    <clave>-cuadro.webp    160×160, los círculos del selector de /red.
 *
 *  La clave se guarda en aula_perfiles.portada_lista (migración 309). La
 *  usan /red, el perfil del aula, Colegas y la API, que solo acepta estas
 *  claves: no cambiar una clave que ya se usa.
 * ============================================================
 */

export const PORTADAS_DE_LA_RED = [
  { clave: 'moleculas', nombre: 'Moléculas', alt: 'Moléculas de papel en relieve sobre un fondo lila' },
  { clave: 'botanica', nombre: 'Botánica', alt: 'Plantas medicinales prensadas sobre un fondo verde' },
  { clave: 'capsulas', nombre: 'Cápsulas', alt: 'Filas de cápsulas rojas y blancas sobre un fondo rosado' },
  { clave: 'laboratorio', nombre: 'Laboratorio', alt: 'Material de vidrio de laboratorio con líquidos de colores' },
  { clave: 'escritorio', nombre: 'Escritorio', alt: 'Cuadernos, café y gafas sobre un escritorio amarillo' },
  { clave: 'planta', nombre: 'Planta', alt: 'Viales en la línea de envasado de una planta farmacéutica' },
];

export const CLAVES_DE_PORTADA = PORTADAS_DE_LA_RED.map((p) => p.clave);

export const esPortadaDeLaRed = (clave) => CLAVES_DE_PORTADA.includes(clave);

const BASE = '/img/red/portadas';

/** Las rutas de una portada. Una clave que no existe da null. */
export function imagenesDePortada(clave) {
  if (!esPortadaDeLaRed(clave)) return null;
  return {
    ancha: `${BASE}/${clave}.webp`,
    media: `${BASE}/${clave}-800.webp`,
    mosaico: `${BASE}/${clave}-mosaico.webp`,
    alta: `${BASE}/${clave}-alta.webp`,
    cuadro: `${BASE}/${clave}-cuadro.webp`,
    srcSet: `${BASE}/${clave}-800.webp 800w, ${BASE}/${clave}.webp 1600w`,
  };
}
