/**
 * Referencias de la unidad 4 del Curso de interferón alfa-2b en colirio para
 * visitadores médicos. Las citas se armaron con los datos de PubMed el
 * 27-dic-2026; las normas se leyeron ese mismo día en la compilación jurídica
 * del INVIMA. Cada clase importa las que cita y las numera según su propio
 * orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* De las unidades anteriores y del curso de marketing farmacéutico. */
export { YEOH, KOZMA } from '../interferon-visita-1/fuentes.mjs';
export { SRIPAWADKUL, VILALTELLA, ALVAREZ, SHIELDS, SAN_ROMAN, AKBARIAN } from '../interferon-visita-2/fuentes.mjs';
export { CORGIOLU, ALVARADO, NARAVANE, FEIZI, GREENFIELD_2024, RES15321 } from '../interferon-visita-3/fuentes.mjs';
export { RES2881, MINTZES } from '../marketing-fundamentos-1/fuentes.mjs';
export { LEY1438_DADIVAS } from '../marketing-promocion-3/fuentes.mjs';

/* Normas colombianas: prescripción, elaboración y comunicación. */
export const DEC2200_PRESC = norma('Ministerio de la Protección Social. Decreto 2200 de 2005, por el cual se reglamenta el servicio farmacéutico. Artículo 3, modificado por el artículo 1 del Decreto 2330 de 2006, y artículos 16, 17, 19 y 20, compilados en el Decreto 780 de 2016. Diario Oficial 45954; 29 de junio de 2005.', 'decreto_2200_2005');
export const RES444_CERT = norma('Ministerio de la Protección Social. Resolución 444 de 2008, por la cual se adopta el Instrumento de Verificación de Cumplimiento de Buenas Prácticas de Elaboración de preparaciones magistrales. Artículos 1 a 4. Diario Oficial 46902; 14 de febrero de 2008.', 'resolucion_minproteccion_0444_2008');
export const RES1896_MAG = norma('Ministerio de Salud y Protección Social. Resolución 1896 de 2023, por la cual se regula la información no publicitaria, promoción, publicidad y comercialización de medicamentos y productos fitoterapéuticos. Artículos 2, 3, 5, 13 y 37. Diario Oficial 52588; 23 de noviembre de 2023.', 'resolucion_minsaludps_1896_2023');
export const DEC334_PROM = norma('Ministerio de Salud y Protección Social. Decreto 334 de 2022, capítulo V: información, publicidad y promoción de medicamentos. Artículos 11, 16 y 17. Diario Oficial 51970; 8 de marzo de 2022.', 'decreto_0334_2022');

/* Literatura: preparaciones en farmacia, visita médica y visita académica. */
export const WOERDENBAG = r('Woerdenbag HJ, van Basten B, Oussoren C, Smeets OSNM, Annaciri-Donkers A, Crul M, et al. Extemporaneous compounding, pharmacy preparations and related product care in the Netherlands. Pharmaceutics. 2025;17(8):1005.', '10.3390/pharmaceutics17081005');
export const RB_2026 = r('R B, Mangalasserri K. Mapping the influence of commercial detailing on prescribing decisions: a scoping review. Cureus. 2026;18(6):e111349.', '10.7759/cureus.111349');
export const ROME = r('Rome BN, Dancel E, Chaitoff A, Trombetta D, Roy S, Fanikos P, et al. Academic detailing interventions and evidence-based prescribing: a systematic review. JAMA Netw Open. 2025;8(1):e2453684.', '10.1001/jamanetworkopen.2024.53684');
export const TANANUVAT = r('Tananuvat N, Niparugs M, Wiwatwongwana D, Lertprasertsuk N, Mahanupap P. Ocular surface squamous neoplasia in Northern Thailand: a 16-year review. BMC Ophthalmol. 2022;22(1):121.', '10.1186/s12886-022-02340-y');
