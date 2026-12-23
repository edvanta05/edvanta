/**
 * Referencias de la unidad 1 del Curso de Marketing Digital Farmacéutico.
 * Los artículos se copiaron de PubMed el 23-dic-2026; las normas se leyeron
 * completas en la compilación jurídica del INVIMA ese mismo día. Las que ya
 * citan los cursos de Fundamentos y de Publicidad se reutilizan con la misma
 * cita. Cada clase importa las que cita y las numera según su propio orden.
 */
export { RES1896, DEC334 } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Cómo buscan información de salud. */
export const ARRUDA = r('Arruda RM, Ayoub IA, Nunes R, Azevedo Neto RS, Nunes MDPT. Consulting "Dr. Google": how the digital search for internet health information influences doctor-patient relationship. Cad Saude Publica. 2025;41(7):e00153623.', '10.1590/0102-311XEN153623');
export const TAN = r('Tan SS, Goonawardene N. Internet Health Information Seeking and the Patient-Physician Relationship: A Systematic Review. J Med Internet Res. 2017;19(1):e9.', '10.2196/jmir.5729');
export const LU = r('Lu Q, Schulz PJ. Physician Perspectives on Internet-Informed Patients: Systematic Review. J Med Internet Res. 2024;26:e47620.', '10.2196/47620');
export const KRITZ = r('Kritz M, Gschwandtner M, Stefanov V, Hanbury A, Samwald M. Utilization and perceived problems of online medical resources and search tools among different groups of European physicians. J Med Internet Res. 2013;15(6):e122.', '10.2196/jmir.2436');
export const LEEMM = r('Lee MM, Tang WE, Smith HE, Tudor Car L. Identifying primary care clinicians\' preferences for, barriers to, and facilitators of information-seeking in clinical practice in Singapore: a qualitative study. BMC Prim Care. 2024;25(1):172.', '10.1186/s12875-024-02429-x');

/* Calidad de la información y desinformación. */
export const INFODEMIA = { cita: 'Organización Mundial de la Salud. Infodemic. Temas de salud. Ginebra: OMS; consultado el 23 de diciembre de 2026.', url: 'https://www.who.int/health-topics/infodemic' };
export const SUAREZ = r('Suarez-Lledo V, Alvarez-Galvez J. Prevalence of Health Misinformation on Social Media: Systematic Review. J Med Internet Res. 2021;23(1):e17187.', '10.2196/17187');
export const OSMAN = r('Osman W, Mohamed F, Elhassan M, Shoufan A. Is YouTube a reliable source of health-related information? A systematic review. BMC Med Educ. 2022;22(1):382.', '10.1186/s12909-022-03446-z');
export const MACKEY = r('Mackey TK, Liang BA. Global reach of direct-to-consumer advertising using social media for illicit online drug sales. J Med Internet Res. 2013;15(5):e105.', '10.2196/jmir.2610');
export const CHARNOCK = r('Charnock D, Shepperd S, Needham G, Gann R. DISCERN: an instrument for judging the quality of written consumer health information on treatment choices. J Epidemiol Community Health. 1999;53(2):105-11.', '10.1136/jech.53.2.105');
export const WALTER = r('Walter N, Brooks JJ, Saucier CJ, Suresh S. Evaluating the Impact of Attempts to Correct Health Misinformation on Social Media: A Meta-Analysis. Health Commun. 2021;36(13):1776-1784.', '10.1080/10410236.2020.1794553');

/* Datos de salud y privacidad. */
export const LEY1581 = norma('Congreso de la República de Colombia. Ley Estatutaria 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales. Diario Oficial 48587; 18 de octubre de 2012.', 'ley_1581_2012');
export const ABDELHAMID = r('Abdelhamid M, Gaia J, Sanders GL. Putting the Focus Back on the Patient: How Privacy Concerns Affect Personal Health Information Sharing Intentions. J Med Internet Res. 2017;19(9):e169.', '10.2196/jmir.6877');
export const TANGARI = r('Tangari G, Ikram M, Ijaz K, Kaafar MA, Berkovsky S. Mobile health and privacy: cross sectional study. BMJ. 2021;373:n1248.', '10.1136/bmj.n1248');
export const GRUNDY = r('Grundy Q, Chiu K, Held F, Continella A, Bero L, Holz R. Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis. BMJ. 2019;364:l920.', '10.1136/bmj.l920');
export const NI = r('Ni Z, Wang Y, Qian Y. Privacy Policy Compliance of Chronic Disease Management Apps in China: Scale Development and Content Evaluation. JMIR Mhealth Uhealth. 2021;9(1):e23409.', '10.2196/23409');
