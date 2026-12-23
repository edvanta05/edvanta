/**
 * Referencias de la unidad 3 del Curso de Fundamentos del Marketing
 * Farmacéutico. Los artículos se leyeron en PubMed y en el texto completo de
 * PMC el 23-dic-2026. Los Decretos 2085 de 2002 y 1782 de 2014 y la
 * Resolución 1124 de 2016 se leyeron completos en la compilación jurídica del
 * INVIMA; la Circular 03 de 2013 y el ABECÉ de regulación de precios, en los
 * PDF del Ministerio de Salud, ese mismo día. Cada clase importa las que cita
 * y las numera según su propio orden.
 */
export { LEY1751 } from '../marketing-droguerias-2/fuentes.mjs';
export { RES1896 } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });
const minsalud = (cita, ruta) => ({ cita, url: `https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/${ruta}` });

/* Normas colombianas. */
export const DEC2085 = norma('Ministerio de Salud. Decreto 2085 de 2002, por el cual se reglamentan aspectos relacionados con la información suministrada para obtener registro sanitario respecto a nuevas entidades químicas en el área de medicamentos. Diario Oficial 44940; 21 de septiembre de 2002.', 'decreto_2085_2002');
export const DEC1782 = norma('Ministerio de Salud y Protección Social. Decreto 1782 de 2014, por el cual se establecen los requisitos y el procedimiento para las evaluaciones farmacológica y farmacéutica de los medicamentos biológicos en el trámite del registro sanitario. Diario Oficial 49278; 18 de septiembre de 2014.', 'decreto_1782_2014');
export const RES1124 = norma('Ministerio de Salud y Protección Social. Resolución 1124 de 2016, por la cual se establece la guía que contiene los criterios y requisitos para el estudio de biodisponibilidad y bioequivalencia de medicamentos. Diario Oficial 49836; 6 de abril de 2016.', 'resolucion_minsaludps_1124_2016');
export const CIRC03 = minsalud('Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos. Circular 03 de 2013, por la cual se establece la metodología para la aplicación del régimen de control directo de precios para los medicamentos que se comercialicen en el territorio nacional. Bogotá: CNPMDM; 2013.', 'DE/DIJ/circular-03-de-2013.pdf');
export const ABECE = minsalud('Ministerio de Salud y Protección Social, Secretaría Técnica de la Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos. ABECÉ: regulación de precios de medicamentos. Bogotá: Ministerio de Salud y Protección Social; 26 de julio de 2019.', 'VS/MET/abece-regulacion-precios-medicamentos.pdf');

/* Clase 3.1: ciclo de vida. */
export const GRONDE = r('van der Gronde T, Uyl-de Groot CA, Pieters T. Addressing the challenge of high-priced prescription drugs in the era of precision medicine: A systematic review of drug life cycles, therapeutic drug markets and regulatory frameworks. PLoS One. 2017;12(8):e0182613.', '10.1371/journal.pone.0182613');
export const DICKSON = r('Dickson SR, Kent T. Association of Generic Competition With Price Decreases in Physician-Administered Drugs and Estimated Price Decreases for Biosimilar Competition. JAMA Netw Open. 2021;4(11):e2133451.', '10.1001/jamanetworkopen.2021.33451');
export const WOUTERS = r('Wouters OJ, Kanavos PG, McKee M. Comparing Generic Drug Markets in Europe and the United States: Prices, Volumes, and Spending. Milbank Q. 2017;95(3):554-601.', '10.1111/1468-0009.12279');
export const SONG = r('Song CH, Han JW. Patent cliff and strategic switch: exploring strategic design possibilities in the pharmaceutical industry. Springerplus. 2016;5(1):692.', '10.1186/s40064-016-2323-1');

/* Clase 3.2: genéricos, biosimilares y marcas. */
export const BINDER = r('Binder L, Zeitlinger M. Perception of pharmacological equivalence of generics or biosimilars in healthcare professionals in Vienna. Eur J Clin Pharmacol. 2024;80(3):355-66.', '10.1007/s00228-023-03603-3');
export const DUNNE = r('Dunne S, Shannon B, Dunne C, Cullen W. A review of the differences and similarities between generic drugs and their originator counterparts, including economic benefits associated with usage of generic medicines, using Ireland as a case study. BMC Pharmacol Toxicol. 2013;14:1.', '10.1186/2050-6511-14-1');
export const BOONE = r('Boone NW, Liu L, Romberg-Camps MJ, Duijsens L, Houwen C, van der Kuy PHM, et al. The nocebo effect challenges the non-medical infliximab switch in practice. Eur J Clin Pharmacol. 2018;74(5):655-61.', '10.1007/s00228-018-2418-4');

/* Clase 3.3: precio y acceso. */
export const LEON = r('Leon G, Carbonel C, Rampuria A, Rajpoot RS, Joshi P, Kanavos P. An assessment of the implications of distribution remuneration and taxation policies on the final prices of prescription medicines: evidence from 35 countries. Eur J Health Econ. 2025;26(3):513-36.', '10.1007/s10198-024-01706-x');
export const PRADA = r('Prada SI, Soto VE, Andia TS, Vaca CP, Morales ÁA, Márquez SR, et al. Higher pharmaceutical public expenditure after direct price control: improved access or induced demand? The Colombian case. Cost Eff Resour Alloc. 2018;16:8.', '10.1186/s12962-018-0092-0');
export const RAMIREZ = r('Ramirez-Agudelo JL, Pinilla-Roncancio M. What are the factors associated with catastrophic health expenditure in Colombia? A multi-level analysis. PLoS One. 2023;18(7):e0288973.', '10.1371/journal.pone.0288973');
