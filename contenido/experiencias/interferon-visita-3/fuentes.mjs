/**
 * Referencias de la unidad 3 del Curso de interferón alfa-2b en colirio para
 * visitadores médicos. Las citas se armaron con los datos de PubMed el
 * 27-dic-2026; la norma se leyó ese mismo día en la compilación jurídica del
 * INVIMA. Cada clase importa las que cita y las numera según su propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* De las unidades 1 y 2. */
export { YEOH, KOZMA, MONROY } from '../interferon-visita-1/fuentes.mjs';
export { SRIPAWADKUL, GHAFFARI, SHIELDS, VILALTELLA, SAN_ROMAN, ALVAREZ } from '../interferon-visita-2/fuentes.mjs';

/* Farmacovigilancia en Colombia. */
export const RES15321 = norma('Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución 2024015321 de 2024, por la cual se establece el reglamento relativo al contenido y periodicidad de los reportes de eventos adversos y los programas de farmacovigilancia. Artículos 1, 2, 6, 8 y 16.', 'resolucion_invima_15321_2024');

/* El programa de farmacovigilancia de quien elabora la preparación magistral. */
export const RES444_FV = norma('Ministerio de la Protección Social. Resolución 444 de 2008, por la cual se adopta el Instrumento de Verificación de Cumplimiento de Buenas Prácticas de Elaboración de preparaciones magistrales. Anexo técnico, numeral 14.2, farmacovigilancia. Diario Oficial 46902; 14 de febrero de 2008.', 'resolucion_minproteccion_0444_2008');

/* Comparaciones entre los tres medicamentos tópicos. */
export const CORGIOLU = r('Corgiolu L, Giannaccare G, Cuccu A. Topical chemotherapy for ocular surface squamous neoplasia: a review of adverse effects and their clinical management. Oncol Res. 2025;33(10):2725-2740.', '10.32604/or.2025.067221');
export const ALVARADO = r('Alvarado-Castillo B, Santa Cruz-Pavlovich FJ, Gonzalez-Castillo C, Vidal-Paredes IA, Garcia-Benavides L, Rosales-Gradilla ME, et al. Safety and efficacy of topical interferon alpha 2B and mitomycin C for localized conjunctival intraepithelial neoplasia: long-term report of their pharmacological safety and efficacy. BMC Ophthalmol. 2023;23(1):335.', '10.1186/s12886-023-03092-z');
export const GREENFIELD_2024 = r('Greenfield JA, Cohen AK, Galor A, Chodosh J, Stone D, Karp CL. Ocular surface squamous neoplasia: changes in the standard of care 2003 to 2022. Cornea. 2024;43(8):942-949.', '10.1097/ICO.0000000000003461');
export const KATO = r('Kato JM, Ballalai PL, de Lima PP, Santo RM. Efficacy and safety of topical 0.5% 5-fluorouracil as primary treatment of ocular surface squamous neoplasia. Can J Ophthalmol. 2024;59(5):e510-e514.', '10.1016/j.jcjo.2024.03.021');

/* Reacciones adversas poco frecuentes del interferón en gotas. */
export const NARAVANE = r('Naravane AV, Weber J, Barucha G, Hou JH. Acute anterior uveitis after topical interferon for conjunctival intraepithelial neoplasia (CIN). GMS Ophthalmol Cases. 2021;11:Doc11.', '10.3205/oc000184');
export const DEL_PINAL = r('Del-Piñal M, Klein-Burgos C, Martín-Ucero AM, Larrañaga-Cores M, de la Hoz A, López-Vázquez A, et al. Acute fibrinous anterior uveitis in a patient treated with topical interferon-α2b for ocular surface squamous neoplasia with uveitis susceptibility. Cornea. 2023;42(5):648-650.', '10.1097/ICO.0000000000003254');
export const FEIZI = r('Feizi S, Zare M, Esfandiari H. Presumed reactivation of herpes simplex virus-associated endothelial keratitis after treatment with topical interferon-α 2b for ocular surface squamous neoplasia. BMC Ophthalmol. 2025;25(1):191.', '10.1186/s12886-025-04039-2');

/* Por qué se reporta poco y cómo mejorarlo. */
export const CERVANTES = r('Cervantes-Arellano MJ, Castelán-Martínez OD, Marín-Campos Y, Chávez-Pacheco JL, Morales-Ríos O, Ubaldo-Reyes LM. Educational interventions in pharmacovigilance to improve the knowledge, attitude and the report of adverse drug reactions in healthcare professionals: systematic review and meta-analysis. Daru. 2024;32(1):421-434.', '10.1007/s40199-024-00508-z');
