/**
 * Referencias de la unidad 2 del Curso de Visita Médica y Comunicación
 * Basada en Evidencia. Los datos bibliográficos se copiaron de Europe PMC el
 * 23-dic-2026. Las referencias que ya citan otros cursos de la escuela se
 * reutilizan con la misma cita. Cada clase importa las que cita y las numera
 * según su propio orden.
 */
export { RES1896 } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Clase 2.1: leer un ensayo clínico. */
export const CONSORT = r('Hopewell S, Chan AW, Collins GS, Hróbjartsson A, Moher D, Schulz KF, et al. CONSORT 2025 statement: Updated guideline for reporting randomised trials. PLoS Med. 2025;22(4):e1004587.', '10.1371/journal.pmed.1004587');
export const BERO = r('Bero L, Oostvogel F, Bacchetti P, Lee K. Factors associated with findings of published trials of drug-drug comparisons: why some statins appear more efficacious than others. PLoS Med. 2007;4(6):e184.', '10.1371/journal.pmed.0040184');
export const ITO = r('Ito C, Hashimoto A, Uemura K, Oba K. Misleading Reporting (Spin) in Noninferiority Randomized Clinical Trials in Oncology With Statistically Not Significant Results: A Systematic Review. JAMA Netw Open. 2021;4(12):e2135765.', '10.1001/jamanetworkopen.2021.35765');

/* Clase 2.2: riesgo relativo, riesgo absoluto y número necesario a tratar. */
export const BEHROUZI = r('Behrouzi B, Bhatt DL, Cannon CP, Vardeny O, Lee DS, Solomon SD, et al. Association of Influenza Vaccination With Cardiovascular Risk: A Meta-analysis. JAMA Netw Open. 2022;5(4):e228873.', '10.1001/jamanetworkopen.2022.8873');
export const CARLING2009 = r('Carling CL, Kristoffersen DT, Montori VM, Herrin J, Schünemann HJ, Treweek S, et al. The effect of alternative summary statistics for communicating risk reduction on decisions about taking statins: a randomized trial. PLoS Med. 2009;6(8):e1000134.', '10.1371/journal.pmed.1000134');
export const CARLING2010 = r('Carling CL, Kristoffersen DT, Oxman AD, Flottorp S, Fretheim A, Schünemann HJ, et al. The effect of how outcomes are framed on decisions about whether to take antihypertensive medication: a randomized trial. PLoS One. 2010;5(3):e9469.', '10.1371/journal.pone.0009469');
export const OTHMAN = r('Othman N, Vitry AI, Roughead EE. Quality of claims, references and the presentation of risk results in medical journal advertising: a comparative study in Australia, Malaysia and the United States. BMC Public Health. 2010;10:294.', '10.1186/1471-2458-10-294');

/* Clase 2.3: seguridad y farmacovigilancia en la conversación con el médico. */
export const RES15321 = { cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución 2024015321 de 2024, por la cual se establece el reglamento relativo al contenido y periodicidad de los reportes de eventos adversos y los programas de farmacovigilancia para titulares de registro sanitario y fabricantes. Artículos 2, 3, 6, 8 y 23.', url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_invima_15321_2024.htm' };
export const MINTZES2013 = r('Mintzes B, Lexchin J, Sutherland JM, Beaulieu MD, Wilkes MS, Durrieu G, et al. Pharmaceutical sales representatives and patient safety: a comparative prospective study of information quality in Canada, France and the United States. J Gen Intern Med. 2013;28(10):1368-75.', '10.1007/s11606-013-2411-7');
export const MOOGHALI = r('Mooghali M, Wallach JD, Mitchell AP, Ross JS, Ramachandran R. Postmarket Safety Actions for Novel Oncology Drugs Granted FDA\'s Accelerated Approval. JAMA Netw Open. 2026;9(1):e2553764.', '10.1001/jamanetworkopen.2025.53764');
export const ONAKPOYA = r('Onakpoya IJ, Heneghan CJ, Aronson JK. Post-marketing withdrawal of 462 medicinal products because of adverse drug reactions: a systematic review of the world literature. BMC Med. 2016;14:10.', '10.1186/s12916-016-0553-2');
export const STROBEL = r('Strobel FA, Stammschulte T, Beeler PE. Practice, knowledge and attitude of physicians and pharmacists towards the spontaneous reporting system of adverse drug reactions in Switzerland. Br J Clin Pharmacol. 2026;92(8):2797-808.', '10.1002/bcp.70543');
