/**
 * ============================================================
 *  presentacionDeCurso.js — Cómo se presenta cada curso en su ficha
 *
 *  · La escuela a la que pertenece (los cursos propios llegan con su
 *    categoría, no con su área).
 *  · La foto del héroe: la del curso si tiene una hecha para él; si no,
 *    la de su área.
 *  · DESTACADOS: lo que el diseño aprobado escribió para un curso en
 *    concreto. Un curso sin entrada usa los textos de la base de datos.
 * ============================================================
 */
import { escuelaPorSlug } from './escuelas.js';

const POR_CATEGORIA = [
  [/^(farmacoterapia|farmacolog[ií]a|servicio farmac[eé]utico)/i, 'salud-y-farmacia-clinica'],
  [/^(calidad|gesti[oó]n empresarial y calidad|iso y auditor[ií]a|gesti[oó]n de calidad|mejora de procesos)/i, 'calidad-y-produccion-farmaceutica'],
  [/^asuntos regulatorios/i, 'asuntos-regulatorios'],
  [/^(comunicaci[oó]n interpersonal|liderazgo|oratoria|servicio al paciente|habilidades blandas)/i, 'habilidades-blandas'],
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
};

/** Foto ancha con espacio para el texto: ocupa todo el héroe. */
const FOTO_GENERAL = { ancha: true, src: '/img/inicio/aprende-a-tu-ritmo', movil: '/img/inicio/aprende-a-tu-ritmo-movil.webp', alt: 'Mujer con audífonos al cuello estudia en su computador en una sala con biblioteca' };

const DESTACADOS = {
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

export function fotoDeCurso(ficha) {
  return destacadoDeCurso(ficha)?.foto || FOTO_POR_ESCUELA[escuelaDeCurso(ficha)?.slug] || FOTO_GENERAL;
}
