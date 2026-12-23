/**
 * Referencias de la unidad 3 del Curso de Publicidad y Promoción Ética de
 * Medicamentos. Los artículos se copiaron de Europe PMC el 23-dic-2026 y se
 * leyeron en su texto completo de PMC; las normas, en la compilación jurídica
 * del INVIMA, y los criterios de la OMS, en el repositorio IRIS, ese mismo
 * día. Las que ya citan otros cursos de la escuela se reutilizan con la misma
 * cita. Cada clase importa las que cita y las numera según su propio orden.
 */
export { RES1896, OMS1988 } from '../marketing-promocion-1/fuentes.mjs';
export { RES2881 } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Normas colombianas, con los artículos que cita esta unidad. */
export const DEC677_MUESTRAS = norma('Ministerio de Salud. Decreto 677 de 1995, por el cual se reglamenta el régimen de registros y licencias y el control de calidad de medicamentos. Artículos 76 y 77. Diario Oficial 41827; 28 de abril de 1995.', 'decreto_0677_1995');
export const LEY1438_DADIVAS = norma('Congreso de la República de Colombia. Ley 1438 de 2011, por medio de la cual se reforma el Sistema General de Seguridad Social en Salud y se dictan otras disposiciones. Artículo 106, modificado por el artículo 133 de la Ley 1474 de 2011. Diario Oficial 47957; 19 de enero de 2011.', 'ley_1438_2011');

/* Clase 3.1: material promocional para profesionales. */
export const MALI = r('Mali SN, Dudhgaonkar S, Bachewar NP. Evaluation of rationality of promotional drug literature using World Health Organization guidelines. Indian J Pharmacol. 2010;42(5):267-72.', '10.4103/0253-7613.70020');
export const CARDARELLI = r('Cardarelli R, Licciardone JC, Taylor LG. A cross-sectional evidence-based review of pharmaceutical promotional marketing brochures and their underlying studies: is what they tell us important and true? BMC Fam Pract. 2006;7:13.', '10.1186/1471-2296-7-13');
export const FADOUL = r('Fadoul Y, Haddad C, Habib J, Zoghbi M. Pharmaceutical brochures in Lebanon: do they meet WHO recommendations? BMC Prim Care. 2022;23(1):314.', '10.1186/s12875-022-01930-5');
export const ALTUHAIFI = r('Al-Tuhaifi TM, Awad AM, Abu-Zaid A, Eshaq AM, Mohammad N, Zebian SI, et al. Assessment of Consistency between Claims and References Referred to in Pharmaceutical Advertising Brochures in the Kingdom of Saudi Arabia. Cureus. 2019;11(1):e3907.', '10.7759/cureus.3907');

/* Clase 3.2: muestras, obsequios, eventos y patrocinio. */
export const ALI = r('Ali KE, Naser AY, Al-Rousan R, Alwafi H, AbuAlhommos AK, Alsairafi ZK, et al. The attitude and acceptability towards medical promotional tools and their influence on physicians\' prescribing practices in Jordan and Iraq: a cross-sectional study. BMC Health Serv Res. 2022;22(1):105.', '10.1186/s12913-022-07525-1');
export const INOUE = r('Inoue K, Tsugawa Y, Mangione CM, Duru OK. Association between industry payments and prescriptions of long-acting insulin: An observational study with propensity score matching. PLoS Med. 2021;18(6):e1003645.', '10.1371/journal.pmed.1003645');
export const GRUNDY = r('Grundy Q, Held F, MacIsaac M, Baugh CM, Campbell EG, Bero L. Quantifying Industry Spending on Promotional Events Using Open Payments Data. JAMA Health Forum. 2024;5(6):e241581.', '10.1001/jamahealthforum.2024.1581');

/* Clase 3.3: transferencias de valor y conflictos de interés. */
export const OZIERANSKI2023 = r('Ozieranski P, Saito H, Rickard E, Mulinari S, Ozaki A. International comparison of pharmaceutical industry payment disclosures in the UK and Japan: implications for self-regulation, public regulation, and transparency. Global Health. 2023;19(1):14.', '10.1186/s12992-022-00902-9');
export const OZIERANSKI2021 = r('Ozieranski P, Martinon L, Jachiet PA, Mulinari S. Accessibility and quality of drug company disclosures of payments to healthcare professionals and organisations in 37 countries: a European policy review. BMJ Open. 2021;11(12):e053138.', '10.1136/bmjopen-2021-053138');
export const FABBRI = r('Fabbri A, Santos A, Mezinska S, Mulinari S, Mintzes B. Sunshine Policies and Murky Shadows in Europe: Disclosure of Pharmaceutical Industry Payments to Health Professionals in Nine European Countries. Int J Health Policy Manag. 2018;7(6):504-9.', '10.15171/ijhpm.2018.20');
export const SAITO = r('Saito H, Ozaki A, Sawano T, Shimada Y, Tanimoto T. Evaluation of Pharmaceutical Company Payments and Conflict of Interest Disclosures Among Oncology Clinical Practice Guideline Authors in Japan. JAMA Netw Open. 2019;2(4):e192834.', '10.1001/jamanetworkopen.2019.2834');
export const BREMS = r('Brems JH, Davis AE, Clayton EW. Analysis of conflict of interest policies among organizations producing clinical practice guidelines. PLoS One. 2021;16(4):e0249267.', '10.1371/journal.pone.0249267');
