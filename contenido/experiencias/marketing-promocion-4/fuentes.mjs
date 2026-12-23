/**
 * Referencias de la unidad 4 del Curso de Publicidad y Promoción Ética de
 * Medicamentos. Los artículos se copiaron de PubMed y Europe PMC el
 * 23-dic-2026 y se leyeron en su texto completo de PMC; las normas, en la
 * compilación jurídica del INVIMA, ese mismo día. Las que ya citan otros
 * cursos de la escuela se reutilizan con la misma cita. Cada clase importa
 * las que cita y las numera según su propio orden.
 */
export { RES1896, OMS1988, ZETTERQVIST, LEY9_SANCIONES } from '../marketing-promocion-1/fuentes.mjs';
export { DEC334 } from '../marketing-fundamentos-1/fuentes.mjs';
export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

// 4.1 Redes sociales, influenciadores y publicidad digital de medicamentos
export const AMOOZEGAR = r('Amoozegar JB, Williams P, Giombi KC, Richardson C, Shenkar E, Watkins RL, et al. Consumer Engagement With Risk Information on Prescription Drug Social Media Pages: Findings From In-Depth Interviews. J Med Internet Res. 2025;27:e67361.', '10.2196/67361');
export const YEUNG = r('Yeung AWK, Hammerle FP, Behrens S, Matin M, Mickael ME, Litvinova O, et al. Online Information About Side Effects and Safety Concerns of Semaglutide: Mixed Methods Study of YouTube Videos. JMIR Infodemiology. 2025;5:e59767.', '10.2196/59767');
export const BLOOM = r('Bloom BE, Bragg MA, Jay MR, Harel D, Cline C, Crowe M, et al. How Glucagon-Like Peptide-1 Medications Are Depicted in Instagram Posts Regarding Women’s Health, Nontraditional Access, and Barriers to Access: Content Analysis. J Med Internet Res. 2025;27:e66400.', '10.2196/66400');
export const DEANDREA = r('DeAndrea DC, Vendemia MA. How Affiliation Disclosure and Control Over User-Generated Comments Affects Consumer Health Knowledge and Behavior: A Randomized Controlled Experiment of Pharmaceutical Direct-to-Consumer Advertising on Social Media. J Med Internet Res. 2016;18(7):e189.', '10.2196/jmir.5972');
export const RES15321 = norma('Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución 2024015321 de 2024, por la cual se establece el reglamento relativo al contenido y periodicidad de los reportes de eventos adversos y los programas de farmacovigilancia para titulares de registro sanitario y fabricantes. Artículos 3 y 6. Diario Oficial 52731; 18 de abril de 2024.', 'resolucion_invima_15321_2024');

// 4.2 Vigilancia, quejas y sanciones: cómo actúa la autoridad
export const NGUYENFDA = r('Nguyen D, Seoane-Vazquez E, Rodriguez-Monguio R, Montagne M. Changes in FDA enforcement activities following changes in federal administration: the case of regulatory letters released to pharmaceutical companies. BMC Health Serv Res. 2013;13:27.', '10.1186/1472-6963-13-27');
export const VILHELMSSON = r('Vilhelmsson A, Davis C, Mulinari S. Pharmaceutical Industry Off-label Promotion and Self-regulation: A Document Analysis of Off-label Promotion Rulings by the United Kingdom Prescription Medicines Code of Practice Authority 2003-2012. PLoS Med. 2016;13(1):e1001945.', '10.1371/journal.pmed.1001945');
export const LEY9_MEDIDAS = norma('Congreso de la República de Colombia. Ley 9 de 1979, por la cual se dictan medidas sanitarias. Artículo 576, medidas de seguridad. Diario Oficial 35308; 16 de julio de 1979.', 'ley_0009_1979');

// 4.3 Proyecto final: auditoría de cumplimiento de una campaña
export const BARLAGE = r('Barlage L, Seifert R. Insufficient compliance of the German Therapeutic Products Advertising Act in product catalogues of online pharmacies. Naunyn Schmiedebergs Arch Pharmacol. 2025;398(2):1925-1947.', '10.1007/s00210-024-03370-7');
export const CHIMUKUCHE = r('Chimukuche RS, Ndlazi J, Mtolo LT, Bird K, Seeley J. Evaluation of Drug and Herbal Medicinal Promotions on Social Media During the COVID-19 Pandemic in Relation to World Health Organization Ethical Criteria and South African Health Products Regulatory Authority Guidelines in South Africa: Cross-Sectional Content Analysis. Online J Public Health Inform. 2024;16:e58378.', '10.2196/58378');
