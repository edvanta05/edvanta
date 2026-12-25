/**
 * ============================================================
 *  condiciones/ — Contenido de las rutas de Contigo por condición
 *  (/contigo/diabetes, /contigo/enfermedad-renal-cronica, …)
 *
 *  Un archivo por ruta. La página (ContigoCondicion.jsx) y el HTML
 *  prerenderizado salen de estos mismos datos.
 *
 *  REVISIÓN CLÍNICA: una ruta se publica con noindex y fuera del mapa
 *  del sitio hasta que un profesional la lea completa. Al terminar la
 *  revisión se agrega aquí su línea; con eso pasa a index, entra al mapa
 *  del sitio y muestra quién la revisó. Nunca antes.
 *
 *    diabetes: { revisor: 'Nombre Apellido, Química Farmacéutica', reviewedAt: 'AAAA-MM-DD' },
 * ============================================================
 */
import { tieneRevisionClinica } from '../../../lib/seo/indexabilidad.js';
import cardiovascular from './cardiovascular.js';
import diabetes from './diabetes.js';
import oncologica from './oncologica.js';
import renal from './renal.js';
import respiratoria from './respiratoria.js';

export const REVISION_DE_RUTAS = {};

/** Día en que se consultaron las fuentes y se escribió el contenido. */
export const RUTAS_CONSULTADAS = '2026-12-25';

const conRevision = (c) => ({ ...c, ...(REVISION_DE_RUTAS[c.id] || {}) });

/** Por el identificador estable de la ruta (contigo.js: ruta.id). */
export const CONDICIONES = Object.fromEntries(
  [diabetes, renal, cardiovascular, respiratoria, oncologica].map((c) => [c.id, conRevision(c)]),
);

export const robotsDeCondicion = (c) => (tieneRevisionClinica(c) ? 'index,follow' : 'noindex,follow');

/** Categorías de la filtración (TFG, ml/min/1,73 m²) y mapa de riesgo de KDIGO. */
export const ETAPAS_RENALES = [
  { id: 'G5', desde: 0, nombre: 'Falla renal', texto: 'La función es muy baja. Es momento de definir con nefrología el tratamiento que la reemplaza: diálisis, trasplante u otras opciones.' },
  { id: 'G4', desde: 15, nombre: 'Descenso grave', texto: 'Conviene estar en control con nefrología y prepararse con tiempo para las opciones de tratamiento.' },
  { id: 'G3b', desde: 30, nombre: 'Descenso moderado a grave', texto: 'Hay que revisar las dosis de los medicamentos y buscar complicaciones como la anemia.' },
  { id: 'G3a', desde: 45, nombre: 'Descenso leve a moderado', texto: 'Es una etapa clave para frenar el avance: presión, glucosa y medicamentos seguros.' },
  { id: 'G2', desde: 60, nombre: 'Descenso leve', texto: 'Puede ser normal para tu edad. Solo es enfermedad renal si hay otra señal de daño, como albúmina en la orina.' },
  { id: 'G1', desde: 90, nombre: 'Filtración normal', texto: 'Tus riñones filtran bien. Si hay albúmina en la orina, puede haber daño aunque el número sea bueno.' },
];
export const ALBUMINA = [
  { id: 'A1', nombre: 'A1: menos de 30 mg/g' },
  { id: 'A2', nombre: 'A2: de 30 a 300 mg/g' },
  { id: 'A3', nombre: 'A3: más de 300 mg/g' },
];
export const NIVELES_RIESGO = [
  { nombre: 'Riesgo bajo', tono: 'verde' },
  { nombre: 'Riesgo moderado', tono: 'ambar' },
  { nombre: 'Riesgo alto', tono: 'naranja' },
  { nombre: 'Riesgo muy alto', tono: 'rojo' },
];
const MAPA = { G1: [0, 1, 2], G2: [0, 1, 2], G3a: [1, 2, 3], G3b: [2, 3, 3], G4: [3, 3, 3], G5: [3, 3, 3] };

export const etapaRenal = (tfg) => ETAPAS_RENALES.filter((e) => tfg >= e.desde).pop();
export const riesgoRenal = (tfg, albumina) => (
  NIVELES_RIESGO[MAPA[etapaRenal(tfg).id][ALBUMINA.findIndex((a) => a.id === albumina)]]
);

/** Rangos de la presión en casa (promedio), guía ESC 2024. */
export const RANGOS_PRESION = [
  { sis: 0, dia: 0, nombre: 'Presión no elevada', tono: 'verde', texto: 'Tu promedio está por debajo de 120/70. Sigue con tus hábitos y tu tratamiento. Si te mareas o te sientes débil, coméntalo en la consulta.' },
  { sis: 120, dia: 70, nombre: 'Presión elevada', tono: 'ambar', texto: 'Aún no es hipertensión en casa, pero es una señal para cuidar la sal, el peso, el movimiento y el sueño. Si ya tomas tratamiento, pregunta cuál es tu meta.' },
  { sis: 135, dia: 85, nombre: 'Presión alta en casa', tono: 'naranja', texto: 'Un promedio de 135/85 o más se considera alto. Pide una cita y lleva tu registro. No cambies la dosis por tu cuenta.' },
  { sis: 180, dia: 110, nombre: 'Presión muy alta', tono: 'rojo', texto: 'Descansa 5 minutos y vuelve a medir. Si sigue así, habla con tu médico hoy mismo. Si tienes dolor en el pecho, falta de aire, debilidad de un lado o dificultad para hablar, llama al 123.' },
];
/** Manda la cifra que quede en el rango más alto. */
export const rangoPresion = (sis, dia) => RANGOS_PRESION.filter((r, i) => i === 0 || sis >= r.sis || dia >= r.dia).pop();

export const zonaDe = (prueba, valor) => prueba.zonas.find((z) => valor <= z.hasta);
