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
