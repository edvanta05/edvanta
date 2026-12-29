/**
 * ============================================================
 *  presentacionDeCurso.js — Cómo se presenta cada curso en su ficha
 *
 *  · La escuela a la que pertenece (los cursos propios llegan con su
 *    categoría, no con su área).
 *  · La foto del héroe: la portada editorial del curso, sin el título
 *    pintado (public/img/cursos/heroe/, scripts/heroes-de-portadas.py), para
 *    que el título y los botones vayan en HTML encima, como en la portada.
 *    Sin portada editorial, la foto hecha para el curso; si no, la de su área.
 *  · DESTACADOS: lo que el diseño aprobado escribió para un curso en
 *    concreto. Un curso sin entrada usa los textos de la base de datos.
 * ============================================================
 */
import { escuelaPorSlug } from './escuelas.js';
import { HEROES_DE_PORTADA } from './heroesDePortada.js';

const POR_CATEGORIA = [
  [/^(farmacoterapia|farmacolog[ií]a|servicio farmac[eé]utico)/i, 'salud-y-farmacia-clinica'],
  [/^(calidad|gesti[oó]n empresarial y calidad|iso y auditor[ií]a|gesti[oó]n de calidad|mejora de procesos)/i, 'calidad-y-produccion-farmaceutica'],
  [/^asuntos regulatorios/i, 'asuntos-regulatorios'],
  [/^(comunicaci[oó]n interpersonal|liderazgo|oratoria|servicio al paciente|habilidades blandas)/i, 'habilidades-blandas'],
  // Solo los cursos propios de la escuela: los de Edutin llegan como «Marketing».
  [/^marketing farmac[eé]utico/i, 'marketing-y-comunicacion-farmaceutica'],
];

/** La escuela del curso, o null si no es de ninguna. */
export function escuelaDeCurso(ficha) {
  for (const texto of [ficha?.area, ficha?.categoria]) {
    const regla = texto && POR_CATEGORIA.find(([re]) => re.test(texto));
    if (regla) return escuelaPorSlug(regla[1]);
  }
  return null;
}

const FOTO_POR_ESCUELA = {
  'salud-y-farmacia-clinica': { src: '/img/recursos/area-farmacologia.webp', chica: '/img/recursos/area-farmacologia-640.webp', ancho: 920, alt: 'Química farmacéutica explica un medicamento a un paciente' },
  'calidad-y-produccion-farmaceutica': { src: '/img/recursos/area-calidad.webp', chica: '/img/recursos/area-calidad-640.webp', ancho: 820, alt: 'Químico farmacéutico examina una muestra en el laboratorio' },
  'asuntos-regulatorios': { src: '/img/recursos/regulacion.webp', chica: '/img/recursos/regulacion-640.webp', ancho: 860, alt: 'Profesional de asuntos regulatorios revisa un expediente en su escritorio' },
  'habilidades-blandas': { src: '/img/recursos/area-habilidades.webp', chica: '/img/recursos/area-habilidades-640.webp', ancho: 880, alt: 'Profesional de la salud conversa con dos colegas' },
  // La foto de la página de la escuela (24-dic-2026): sin ella, los cinco
  // cursos de marketing salían con la foto general del sitio.
  'marketing-y-comunicacion-farmaceutica': { src: '/img/escuelas/marketing.webp', chica: '/img/escuelas/marketing-640.webp', ancho: 1200, alt: 'Equipo de comunicación farmacéutica revisa piezas educativas para pacientes frente a una pantalla' },
};

/**
 * El ancho de la portada en tarjeta (edvanta-curso.css, .u-pz). Lo usan
 * FotoDeCurso y la precarga: si no coincidieran, el navegador se bajaría
 * dos archivos distintos.
 */
export const SIZES_TARJETA = '(max-width: 900px) 90vw, 620px';

/** Foto ancha con espacio para el texto: ocupa todo el héroe. */
const FOTO_GENERAL = { ancha: true, src: '/img/inicio/aprende-a-tu-ritmo', movil: '/img/inicio/aprende-a-tu-ritmo-movil.webp', alt: 'Mujer con audífonos al cuello estudia en su computador en una sala con biblioteca' };

const DESTACADOS = {
  // Curso de Edutin (sh-9949 → su «Curso de gestión de calidad», 12938).
  // La portada es la oficial del CDN de Edutin, sin retoques (29-dic-2026).
  '/curso-de-gestion-de-calidad-iii': {
    foto: {
      tarjeta: true,
      src: '/img/cursos/edutin/12938.jpg',
      ancho: 800,
      alto: 484,
      grande: '/img/cursos/edutin/12938-1280.jpg',
      anchoGrande: 1280,
      alt: 'Portada oficial del curso de gestión de calidad de Edutin Academy, con el logo de la norma ISO 9001:2015',
      credito: 'Portada oficial del curso en Edutin Academy',
    },
    corto: 'Gestión de calidad',
    accion: 'Estudiar gratis',
    lead: 'Diseña, implementa y mejora un sistema de gestión de calidad con la norma ISO 9001:2015, paso a paso y con un proyecto práctico de principio a fin. Sin conocimientos previos.',
    nota: 'Gratis en Edutin Academy, a tu ritmo. El certificado es opcional y lo expide Edutin. Edvanta seleccionó el curso; no lo imparte.',
    practicas: ['Ciclo PHVA', 'Contexto y partes interesadas', 'Caracterización de procesos', 'Riesgos y oportunidades', 'Control documental', 'Auditoría interna', 'No conformidades', 'Mejora continua'],
  },
  '/curso-de-farmacoterapia-de-la-hipertension-arterial': {
    foto: { ancha: true, src: '/img/recursos/curso-hipertension', movil: '/img/recursos/curso-hipertension-800.webp', alt: 'Química farmacéutica de cabello castaño ajusta el manguito en el brazo descubierto de un paciente' },
    corto: 'Hipertensión arterial',
    publico: ['Químicos farmacéuticos de servicios hospitalarios y ambulatorios', 'Equipos de programas de riesgo cardiovascular', 'Profesionales de EPS e IPS', 'Personal de droguerías y regencia', 'Estudiantes de últimos semestres de Química Farmacéutica'],
    lead: 'Mide bien la presión, define la meta de cada paciente y haz seguimiento a su tratamiento, con un caso clínico en cada unidad.',
    practicas: ['Medición de la presión arterial', 'MAPA y AMPA', 'Riesgo cardiovascular', 'Reacciones adversas', 'Interacciones', 'Seguimiento farmacoterapéutico', 'Adherencia', 'Farmacovigilancia'],
    // [lo que va en negrilla, el resto]
    aprenderas: [
      ['Confirmar el diagnóstico,', 'estratificar el riesgo y definir la meta de presión arterial.'],
      ['Detectar reacciones adversas', 'e interacciones en pacientes con IECA y calcioantagonistas, y saber documentarlas y comunicarlas.'],
      ['Analizar la seguridad de las tiazidas', 'y elegir un betabloqueador cuando tiene una indicación preferente.'],
      ['Evaluar una hipertensión que parece resistente', 'en pacientes con diabetes y enfermedad renal crónica.'],
      ['Acompañar el caso completo', 'desde la sospecha diagnóstica hasta el seguimiento y la farmacovigilancia.'],
    ],
    clase: {
      slug: 'medicion-correcta-de-la-presion-arterial-consultorio-mapa',
      foto: '/img/recursos/clase-video-mapa.webp',
      texto: 'Una paciente llega con 150/92 mmHg. Habló durante la medición, tenía la vejiga llena y el manguito era pequeño. Se repite la toma con técnica correcta.',
      cambio: ['150/92', '138/86'],
    },
  },
};

export const destacadoDeCurso = (ficha) => DESTACADOS[ficha?.url] || null;

/** «/img/cursos/portadas-2026/vacunas.webp» (con o sin «?v=…») → «vacunas». */
const PORTADA_EDITORIAL = /^\/img\/cursos\/portadas-2026\/([a-z0-9-]+)\.webp(?:\?.*)?$/;

/**
 * La clave del héroe hecho con la portada editorial del curso, o null.
 * Sale de la portada que declara el curso (aula_courses.cover_url,
 * migraciones 118 y 272): si mañana se cambia la portada en el aula por un
 * archivo subido, la ficha deja de usar este héroe y no muestra otra cara.
 */
export function claveDePortada(ficha) {
  const clave = PORTADA_EDITORIAL.exec(String(ficha?.portada || ''))?.[1];
  return clave && Object.hasOwn(HEROES_DE_PORTADA, clave) ? clave : null;
}

/**
 * La portada del curso como héroe: la misma persona y el mismo fondo que
 * ve quien llega desde la tarjeta del catálogo, con el título y los botones
 * en HTML a la derecha, donde la portada tenía el título pintado.
 */
function fotoDePortada(ficha) {
  const clave = claveDePortada(ficha);
  if (!clave) return null;
  const { fondo, arriba } = HEROES_DE_PORTADA[clave];
  return {
    ancha: true,
    portada: true,
    src: `/img/cursos/heroe/${clave}`,
    movil: `/img/cursos/heroe/${clave}-movil.webp`,
    alto: 720,
    fondo,
    arriba,
    // La persona es la de la portada, no alguien del curso: así se dice.
    alt: `Portada de «${String(ficha.titulo || '').trim()}»`,
  };
}

export function fotoDeCurso(ficha) {
  return fotoDePortada(ficha) || destacadoDeCurso(ficha)?.foto || FOTO_POR_ESCUELA[escuelaDeCurso(ficha)?.slug] || FOTO_GENERAL;
}

/**
 * La precarga de la foto del héroe, para el encabezado (23-dic-2026).
 *
 * PageSpeed marcaba «descubrimiento tardío» de la imagen del curso de
 * BPM en escritorio: la ficha llega escrita en el HTML, pero la foto la
 * pinta React, así que el navegador no sabía de ella hasta que la
 * aplicación arrancaba. Anunciada aquí, su descarga empieza con el
 * primer byte.
 *
 * Solo para escritorio, y es a propósito (medido el 23-dic-2026). En
 * escritorio el LCP de la ficha ES esa foto (2,3 s en producción), así
 * que adelantar su descarga adelanta su pintado. En celular el LCP es
 * el título, que ya llega escrito en el HTML: anunciar ahí una foto
 * grande solo le quitaría ancho de banda al resto y retrasaría el
 * pintado. Lo comprobamos en las portadas de /guias y /sobre-edvanta,
 * donde precargar la foto subió el LCP de 0,4 s a 4,9 s.
 *
 * El srcset y el sizes son exactamente los de FotoDeCurso
 * (src/components/curso/ficha/SeccionesDeCurso.jsx): si no coincidieran,
 * el navegador se bajaría dos archivos distintos. Lo compara
 * src/__tests__/velocidad.test.js.
 */
export function precargaDeFotoDeCurso(ficha) {
  const foto = fotoDeCurso(ficha);
  const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const soloEscritorio = 'media="not all and (max-width: 900px)"';
  // La portada en tarjeta: el mismo srcset y sizes que FotoDeCurso.
  if (foto.tarjeta) {
    const variantes = foto.grande
      ? ` imagesrcset="${esc(foto.src)} ${foto.ancho}w, ${esc(foto.grande)} ${foto.anchoGrande}w" imagesizes="${SIZES_TARJETA}"`
      : '';
    return `<link rel="preload" as="image" href="${esc(foto.src)}"${variantes} ${soloEscritorio} fetchpriority="high">`;
  }
  if (foto.ancha) {
    return `<link rel="preload" as="image" href="${esc(foto.src)}.webp"`
      + ` imagesrcset="${esc(foto.src)}-1280.webp 1280w, ${esc(foto.src)}.webp 1920w" imagesizes="100vw"`
      + ` ${soloEscritorio} fetchpriority="high">`;
  }
  return `<link rel="preload" as="image" href="${esc(foto.src)}"`
    + ` imagesrcset="${esc(foto.chica)} 640w, ${esc(foto.src)} ${foto.ancho}w"`
    + ` imagesizes="(max-width: 900px) 100vw, 60vw" ${soloEscritorio} fetchpriority="high">`;
}
