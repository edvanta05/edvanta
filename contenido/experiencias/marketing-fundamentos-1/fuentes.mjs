/**
 * Referencias de la unidad 1 del Curso de Fundamentos del Marketing
 * Farmacéutico. Los artículos se copiaron de PubMed el 23-dic-2026; las normas
 * se leyeron completas en la compilación jurídica del INVIMA ese mismo día.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Normas colombianas. */
export const LEY9 = norma('Congreso de la República de Colombia. Ley 9 de 1979, por la cual se dictan medidas sanitarias. Artículo 458. Diario Oficial 35308; 16 de julio de 1979.', 'ley_0009_1979');
export const LEY100 = norma('Congreso de la República de Colombia. Ley 100 de 1993, por la cual se crea el sistema de seguridad social integral. Artículos 156 y 177. Diario Oficial 41148; 23 de diciembre de 1993.', 'ley_0100_1993');
export const DEC2200 = norma('Ministerio de la Protección Social. Decreto 2200 de 2005, por el cual se reglamenta el servicio farmacéutico. Artículos 3, 16, 19, 20, 22 y 23, compilados en el Decreto 780 de 2016. Diario Oficial 45954; 29 de junio de 2005.', 'decreto_2200_2005');
export const RES886 = norma('Ministerio de la Protección Social. Resolución 886 de 2004, por la cual se adoptan los criterios para la clasificación de los medicamentos de venta libre. Diario Oficial 45514; 7 de abril de 2004.', 'resolucion_minproteccion_0886_2004');
export const RES4320 = norma('Ministerio de la Protección Social. Resolución 4320 de 2004, por la cual se reglamenta la publicidad de los medicamentos y productos fitoterapéuticos de venta sin prescripción facultativa o de venta libre. Derogada por la Resolución 1896 de 2023.', 'resolucion_minproteccion_4320_2004');
export const DEC334 = norma('Ministerio de Salud y Protección Social. Decreto 334 de 2022, capítulo V: información, publicidad y promoción de medicamentos y productos fitoterapéuticos. Diario Oficial 51970; 8 de marzo de 2022.', 'decreto_0334_2022');
export const RES1896 = norma('Ministerio de Salud y Protección Social. Resolución 1896 de 2023, por la cual se regula la información no publicitaria, promoción, publicidad y comercialización de medicamentos y productos fitoterapéuticos. Diario Oficial 52588; 23 de noviembre de 2023.', 'resolucion_minsaludps_1896_2023');
export const RES2881 = norma('Ministerio de Salud y Protección Social. Resolución 2881 de 2018, por la cual se crea el Registro de Transferencias de Valor del Sector Salud. Diario Oficial 50645; 5 de julio de 2018.', 'resolucion_minsaludps_2881_2018');

/* Historia de la publicidad de medicamentos. */
export const AGUDELO = r('Agudelo-González ÁL. «Si usted es mujer lea esto que le conviene»: la publicidad de medicamentos de patentes dirigidos a las madres en la prensa colombiana, 1903-1945. Hist Cienc Saude Manguinhos. 2024;31:e2024011.', '10.1590/S0104-59702024000100011');

/* Efecto de la promoción en la prescripción y su escala. */
export const SPURLING = r('Spurling GK, Mansfield PR, Montgomery BD, Lexchin J, Doust J, Othman N, et al. Information from pharmaceutical companies and the quality, quantity, and cost of physicians\' prescribing: a systematic review. PLoS Med. 2010;7(10):e1000352.', '10.1371/journal.pmed.1000352');
export const MINTZES = r('Mintzes B, Lexchin J, Grundy Q, Fabbri A, Spurling GK, Qureshi R, et al. Pharmaceutical industry information and promotional strategies aimed at prescribers. Cochrane Database Syst Rev. 2026;10(10):CD013423.', '10.1002/14651858.CD013423.pub3');
export const SCHWARTZ = r('Schwartz LM, Woloshin S. Medical Marketing in the United States, 1997-2016. JAMA. 2019;321(1):80-96.', '10.1001/jama.2018.19320');
export const LEE = r('Lee C, Tsui A, Xu S, Apollonio DE. Evaluation of the strategies opioid manufacturers used to recruit health professionals and encourage overprescribing: an analysis of industry documents. BMC Public Health. 2024;24(1):2153.', '10.1186/s12889-024-19642-z');

/* Información al usuario de venta libre. */
export const HARBEN = r('Harben AL, Kashy DA, Esfahanian S, Liu L, Bix L, Becker MW. Using change detection to objectively evaluate whether novel over-the-counter drug labels can increase attention to critical health information among older adults. Cogn Res Princ Implic. 2021;6(1):40.', '10.1186/s41235-021-00307-z');

/* El mapa de actores en Colombia. */
export const VACCA = { cita: 'Vacca CP, Niño CY, Reveiz L. [Restriction of antibiotic sales in pharmacies in Bogotá, Colombia: a descriptive study]. Rev Panam Salud Publica. 2011;30(6):586-91.', url: 'https://pubmed.ncbi.nlm.nih.gov/22358407/' };
export const TSUJI = r('Tsuji T, Nagata K, Sasaki K, Matsukane R, Ishida S, Kawashiri T, et al. Analysis of the thinking process of pharmacists in response to changes in the dispensing environment using the eye-tracking method. J Pharm Health Care Sci. 2022;8(1):23.', '10.1186/s40780-022-00254-x');
export const LONDONO = r('Londoño Agudelo E, García Fariñas A, Pérez Ospina V, Taborda Pérez C, Villacrés Landeta T, Battaglioli T, et al. Out-of-pocket expenditure for hypertension care: a population-based study in low-income urban Medellin, Colombia. Glob Health Action. 2020;13(1):1806527.', '10.1080/16549716.2020.1806527');
export const CATCH = r('Tulloch-Reid MK, Lewis S, Lindsay C, Geng S, Lanza P, Duncan J, et al. Health Systems and Self-Reported Medication Adherence in Patients with Hypertension: A cross-sectional comparison of Jamaica and Colombia. Res Sq. 2025:rs.3.rs-7454001. Preprint.', '10.21203/rs.3.rs-7454001/v1');

/* Tres mercados: venta libre, prescripción y genéricos. */
export const DEC677 = norma('Ministerio de Salud. Decreto 677 de 1995, por el cual se reglamenta el régimen de registros y licencias y el control de calidad de medicamentos. Artículos 72 y 97. Diario Oficial 41827; 28 de abril de 1995.', 'decreto_0677_1995');
export const KAPLAN = r('Kaplan WA, Wirtz VJ, Stephens P. The market dynamics of generic medicines in the private sector of 19 low and middle income countries between 2001 and 2011: a descriptive time series analysis. PLoS One. 2013;8(9):e74399.', '10.1371/journal.pone.0074399');
export const MAIA = r('Maia ACN, Liborio DS. A sobrevivência da Antiguidade nas capas e propagandas de medicamentos da revista Eu Sei Tudo, 1917-1958. Hist Cienc Saude Manguinhos. 2026;33:e2026004.', '10.1590/S0104-59702026000100004');
