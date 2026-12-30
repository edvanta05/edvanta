/**
 * La portada del inicio: una sola, con un solo botón (pedido de Karla,
 * 30-dic-2026). Antes era un carrusel de seis láminas.
 *
 * La usan React (src/components/Hero.jsx) y el inicio estático del build
 * (scripts/lib/enlaces-del-inicio.mjs): el HTML la trae con el mismo srcset
 * y sizes, para que el navegador pida la imagen desde el primer byte. Si las
 * dos versiones no coinciden se descargan dos archivos y la página salta: lo
 * compara src/__tests__/inicio-nuevo.test.jsx.
 */

/** Imagen de una lámina: 1920×815, copia de 1280 y recorte vertical para el celular. */
const imagen = (nombre, alt) => ({
  src: `/img/inicio/${nombre}.webp`,
  srcSet: `/img/inicio/${nombre}-1280.webp 1280w, /img/inicio/${nombre}.webp 1920w`,
  sizes: '(max-width: 900px) 940px, 100vw',
  movil: `/img/inicio/${nombre}-movil.webp`,
  ancho: 1920,
  alto: 815,
  alt,
});

/** Hasta este ancho se usa el recorte vertical (1000×815), con la persona centrada. */
export const MEDIA_MOVIL = '(max-width: 560px)';

/** El trazo turquesa debajo de la palabra destacada. */
export const TRAZO = 'M3 17Q116 -5 263 5Q294 7 299 13Q298 17 290 16Q166 7 16 23Q-3 25 3 17Z';

/** Una clase abierta real (está en src/data/clases-abiertas.json). */
export const CLASE_DE_MUESTRA = '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/introduccion-al-curso-la-hipertension-arterial-en-colombia';

/**
 * «Estudiar gratis»: crea la cuenta y, al terminar, abre el aula con todos
 * los cursos. Quien ya tiene cuenta entra desde la misma página, y quien ya
 * tiene la sesión abierta pasa directo.
 */
export const ESTUDIAR_GRATIS = '/cuenta?modo=registro&next=%2Faula';

// titulo: [antes, palabra subrayada, después]
export const PORTADA = {
  imagen: imagen('estudia-online', 'Profesional de la salud con bata blanca sonríe con una tableta en una clínica luminosa'),
  titulo: ['Estudia ', 'gratis', ' y obtén un certificado de capacitación oficial.'],
  texto: 'Para químicos farmacéuticos, regentes y auxiliares. La primera unidad es gratis y el curso completo incluye certificado verificable.',
  boton: ['Estudiar gratis', ESTUDIAR_GRATIS],
};

/** La imagen principal del inicio: la de la portada. */
export const HERO_INICIO = PORTADA.imagen;
