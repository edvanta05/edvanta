/**
 * Referencias de la unidad 1 del Curso de Visita Médica y Comunicación
 * Basada en Evidencia. Los artículos se copiaron de PubMed el 23-dic-2026.
 * Las referencias que ya citan los cursos de Fundamentos y de Publicidad se
 * reutilizan con la misma cita. Cada clase importa las que cita y las numera
 * según su propio orden.
 */
export { RES1896, RES2881, SPURLING, MINTZES, LEE } from '../marketing-fundamentos-1/fuentes.mjs';
export { OMS1988 } from '../marketing-promocion-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Qué es la visita y cómo ha cambiado. */
export const LARKIN = r('Larkin I, Ang D, Steinhart J, Chao M, Patterson M, Sah S, et al. Association Between Academic Medical Center Pharmaceutical Detailing Policies and Physician Prescribing. JAMA. 2017;317(17):1785-1795.', '10.1001/jama.2017.4039');
export const OBRIEN = r('O\'Brien MA, Rogers S, Jamtvedt G, Oxman AD, Odgaard-Jensen J, Kristoffersen DT, et al. Educational outreach visits: effects on professional practice and health care outcomes. Cochrane Database Syst Rev. 2007;2007(4):CD000409.', '10.1002/14651858.CD000409.pub2');
export const RB = r('R B, Mangalasserri K. Mapping the Influence of Commercial Detailing on Prescribing Decisions: A Scoping Review. Cureus. 2026;18(6):e111349.', '10.7759/cureus.111349');

/* Influencia en la prescripción. */
export const BRAX = r('Brax H, Fadlallah R, Al-Khaled L, Kahale LA, Nas H, El-Jardali F, et al. Association between physicians\' interaction with pharmaceutical companies and their clinical practices: A systematic review and meta-analysis. PLoS One. 2017;12(4):e0175493.', '10.1371/journal.pone.0175493');
export const FICKWEILER = r('Fickweiler F, Fickweiler W, Urbach E. Interactions between physicians and the pharmaceutical industry generally and sales representatives specifically and their association with physicians\' attitudes and prescribing habits: a systematic review. BMJ Open. 2017;7(9):e016408.', '10.1136/bmjopen-2017-016408');

/* Qué valora el médico. */
export const GAMEIRO = r('Gameiro GR, Gameiro GR, Silva RME, Guilloux AGA, Cassenote AJF, Scheffer MC. Physician\'s perceptions regarding the pharmaceutical industry: a Brazilian national study. Rev Assoc Med Bras (1992). 2024;70(5):e20231317.', '10.1590/1806-9282.20231317');
export const HAILU = r('Hailu AD, Workneh BD, Kahissay MH. Influence of pharmaceutical marketing mix strategies on physicians\' prescribing behaviors in public and private hospitals, Dessie, Ethiopia: a mixed study design. BMC Public Health. 2021;21(1):65.', '10.1186/s12889-020-10063-2');
export const SAITO = r('Saito S, Maeno T, Miyata Y, Maeno T. Medical students\' attitudes toward interactions with the pharmaceutical industry: a national survey in Japan. BMC Med Educ. 2018;18(1):286.', '10.1186/s12909-018-1394-9');
