/**
 * Referencias de la unidad 1 del Curso de Marketing en Droguerías y
 * Farmacias. Los artículos se leyeron en PubMed y en el texto completo de PMC
 * el 23-dic-2026; las normas, completas en la compilación jurídica del INVIMA
 * ese mismo día; los documentos de la OMS, en su repositorio IRIS. Las que ya
 * citan otros cursos de la escuela se reutilizan con la misma cita. Cada clase
 * importa las que cita y las numera según su propio orden.
 */
export { RES886, RES1896, VACCA } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Normas y documentos de referencia. */
export const DEC2200SF = norma('Ministerio de la Protección Social. Decreto 2200 de 2005, por el cual se reglamenta el servicio farmacéutico. Artículos 3, 4, 6, 11, 19 y 20, compilados en el Decreto 780 de 2016. Diario Oficial 45954; 29 de junio de 2005.', 'decreto_2200_2005');
export const OMSAUTO = { cita: 'Organización Mundial de la Salud. The role of the pharmacist in self-care and self-medication. Informe del cuarto Grupo Consultivo de la OMS sobre el papel del farmacéutico; La Haya, 26 a 28 de agosto de 1998. Ginebra: OMS; 1998. WHO/DAP/98.13.', url: 'https://iris.who.int/handle/10665/65860' };
export const OMSOTC = { cita: 'Organización Mundial de la Salud. Guidelines for the regulatory assessment of medicinal products for use in self-medication. Ginebra: OMS; 2000. WHO/EDM/QSM/00.1.', url: 'https://iris.who.int/handle/10665/66154' };

/* La droguería y cómo la ve el público. */
export const HINDI = r('Hindi AMK, Schafheutle EI, Jacobs S. Patient and public perspectives of community pharmacies in the United Kingdom: A systematic review. Health Expect. 2018;21(2):409-428.', '10.1111/hex.12639');
export const AZIZ = r('Aziz MM, Masood I, Yousaf M, Saleem H, Ye D, Fang Y. Pattern of medication selling and self-medication practices: A study from Punjab, Pakistan. PLoS One. 2018;13(3):e0194240.', '10.1371/journal.pone.0194240');

/* Cómo se decide la compra. */
export const PIETRUSIEWICZ = r('Pietrusiewicz M, Kopa-Stojak PN, Pawliczak R. Pharmacist\'s recommendations of over-the-counter treatments for the common cold - analysis of prospective cases in Poland. BMC Fam Pract. 2021;22(1):216.', '10.1186/s12875-021-01561-2');
export const HEIKKILA = r('Heikkilä R, Mäntyselkä P, Ahonen R. Price, familiarity, and availability determine the choice of drug - a population-based survey five years after generic substitution was introduced in Finland. BMC Clin Pharmacol. 2011;11:20.', '10.1186/1472-6904-11-20');

/* Automedicación y consejo en el mostrador. */
export const LANGER = r('Langer B, Kunow C, Dethloff T, George S. Medication Recommendation, Counseling, and Pricing for Nasal Sprays in German Community Pharmacies: A Simulated Patient Investigation. Adv Respir Med. 2025;93(3):18.', '10.3390/arm93030018');
export const KUANG = r('Kuang L, Liu Y, Wei W, Song X, Li X, Liu Q, et al. Non-prescription sale of antibiotics and service quality in community pharmacies in Guangzhou, China: A simulated client method. PLoS One. 2020;15(12):e0243555.', '10.1371/journal.pone.0243555');
