/**
 * Imagen principal del inicio (src/components/Hero.jsx).
 *
 * La usan React y el inicio estático del build
 * (scripts/lib/enlaces-del-inicio.mjs): el HTML trae la misma imagen, con
 * el mismo srcset y sizes, para que el navegador la pida desde el primer
 * byte y no espere a la aplicación. Si las dos versiones no coinciden, el
 * celular descarga dos archivos distintos. Es el elemento LCP del inicio
 * (PageSpeed, 21-dic-2026).
 */

export const HERO_INICIO = {
  src: '/img/hero/estudia-online-certifica.webp',
  // Los anchos son los reales de cada archivo (900×446 y 1440×714).
  srcSet: '/img/hero/estudia-online-certifica-900.webp 900w, /img/hero/estudia-online-certifica.webp 1440w',
  sizes: '(max-width: 1672px) 100vw, 1672px',
  // Proporción de la pieza original (1672×829): la misma de los dos archivos.
  ancho: 1672,
  alto: 829,
  alt: 'Una química farmacéutica estudia en su portátil y un colega toma apuntes en una biblioteca luminosa.',
  // Clases del contenedor y de la imagen: las mismas en React y en el HTML estático.
  claseContenedor: 'relative mx-auto max-w-[1672px] overflow-hidden min-[1700px]:rounded-b-[32px]',
  claseImagen: 'block h-auto w-full select-none',
};
