/**
 * Imágenes con copias en varios anchos para srcset (21-dic-2026).
 *
 * PageSpeed (móvil) medía 728 KiB de portadas de cursos en el inicio: los
 * archivos miden 1440×810 y la tarjeta los muestra a unos 515×290 píxeles
 * reales. scripts/variantes-de-imagenes.mjs genera, para cada archivo de
 * estas carpetas, <nombre>-480.webp, <nombre>-640.webp y <nombre>-960.webp.
 * Una prueba (src/__tests__/imagenes-responsivas.test.js) exige que existan
 * todas, así que una portada nueva sin sus copias no pasa el build.
 *
 * Para sumar una carpeta: se agrega aquí con el ancho de sus originales, se
 * corre el script y se usa srcsetDe() en la tarjeta.
 */

export const CARPETAS_RESPONSIVAS = [
  // Portadas editoriales de los cursos propios (migración 118): 1440×810.
  { carpeta: '/img/cursos/portadas-2026/', original: 1440 },
  // Portadas de las rutas profesionales (imagenes.js): 1200×800.
  { carpeta: '/img/rutas/', original: 1200 },
  // Portadas de los cursos curados (23-dic-2026): 960×540. PageSpeed las
  // medía a 250–392 px en la tarjeta, con el archivo de 960 descargado.
  { carpeta: '/img/cursos/', original: 960 },
  // Portadas de los cursos propios de la escuela de calidad: 1200×675.
  { carpeta: '/img/cursos/edvanta/', original: 1200 },
  // Fotos de los temas del catálogo: 1200×600.
  { carpeta: '/img/temas/', original: 1200 },
];

export const ANCHOS_RESPONSIVOS = [480, 640, 960];

const COPIA = /-(?:\d{3,4})\.webp$/;

const carpetaDe = (ruta) => (typeof ruta === 'string' && /\.webp$/.test(ruta) && !COPIA.test(ruta)
  ? CARPETAS_RESPONSIVAS.find((c) => ruta.startsWith(c.carpeta) && !ruta.slice(c.carpeta.length).includes('/'))
  : undefined);

/** La copia de un ancho dado: /img/x/foto.webp → /img/x/foto-640.webp. */
export const copiaDe = (ruta, ancho) => ruta.replace(/\.webp$/, `-${ancho}.webp`);

/**
 * srcset de una imagen de las carpetas de arriba, o undefined si no tiene
 * copias (imágenes externas, de la API o de otras carpetas): en ese caso la
 * etiqueta queda solo con src, como antes.
 */
export function srcsetDe(ruta) {
  const c = carpetaDe(ruta);
  if (!c) return undefined;
  return [...ANCHOS_RESPONSIVOS.map((a) => `${copiaDe(ruta, a)} ${a}w`), `${ruta} ${c.original}w`].join(', ');
}

/**
 * sizes de las tarjetas en las filas del catálogo (FilaDeCatalogo,
 * src/components/edvanta/catalogo.jsx). Salen de ANCHOS y del contenedor
 * (max-w-7xl con px-4 / sm:px-6 / lg:px-8): si cambian esas clases, cambian
 * estos valores.
 */
export const SIZES_DE_FILA = {
  // w-[78%] sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.667rem)] lg:w-[calc(25%-0.75rem)]
  curso: '(min-width: 1280px) 292px, (min-width: 1024px) calc(25vw - 28px), (min-width: 768px) calc(33.3vw - 27px), (min-width: 640px) calc(50vw - 32px), calc(78vw - 25px)',
  // w-[84%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]
  ruta: '(min-width: 1280px) 395px, (min-width: 1024px) calc(33.3vw - 32px), (min-width: 640px) calc(50vw - 32px), calc(84vw - 27px)',
};

/**
 * sizes de las tarjetas de FilasDeCursos.jsx. Salen de los anchos de
 * .fdc-p>.cd en edvanta-encabezado.css: si cambian allá, cambian aquí.
 */
export const SIZES_DE_DESLIZABLE = '(min-width: 1445px) 310px, (min-width: 1021px) calc(22.5vw - 15px), (min-width: 641px) 44vw, 72vw';
