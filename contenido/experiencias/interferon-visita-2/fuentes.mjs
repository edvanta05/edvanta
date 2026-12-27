/**
 * Referencias de la unidad 2 del Curso de interferón alfa-2b en colirio para
 * visitadores médicos. Las citas se armaron con los datos de PubMed el
 * 27-dic-2026; las normas se leyeron ese mismo día en la compilación
 * jurídica del INVIMA. Cada clase importa las que cita y las numera según su
 * propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* De la unidad 1: la revisión de referencia, el metaanálisis y las normas de la preparación magistral. */
export { YEOH, KOZMA, PATEL, DEC2200, RES444 } from '../interferon-visita-1/fuentes.mjs';

export const RES1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico, se adopta el Manual de Condiciones Esenciales y Procedimientos y se dictan otras disposiciones. Título II, capítulo II, numerales 5.1.1 y 5.1.3, y capítulo III, numerales 2 a 2.3. Diario Oficial 46639; 25 de mayo de 2007.', 'resolucion_minproteccion_1403_2007');

/* Farmacología del interferón alfa-2b. */
export const XIONG = r('Xiong F, Wang Q, Wu GH, Liu WZ, Wang B, Chen YJ. Direct and indirect effects of IFN-α2b in malignancy treatment: not only an archer but also an arrow. Biomark Res. 2022;10(1):69.', '10.1186/s40364-022-00415-y');
export const SHI = r('Shi W, Yao X, Fu Y, Wang Y. Interferon-α and its effects on cancer cell apoptosis. Oncol Lett. 2022;24(1):235.', '10.3892/ol.2022.13355');
export const PARK = r('Park J, Han J, Chung TY, Lim DH, Choi CY. Pegylated interferon alpha 2a for the treatment of ocular surface squamous neoplasia. Cornea. 2022;41(10):1271-1275.', '10.1097/ICO.0000000000003086');

/* Estudios clínicos con interferón alfa-2b en gotas. */
export const SRIPAWADKUL = r('Sripawadkul W, Reyes-Capo D, Zein M, Wylegala A, Albayyat G, Galor A, et al. Long term study of topical interferon α-2b eye drops as primary treatment of ocular surface squamous neoplasia. Ocul Surf. 2023;28:108-114.', '10.1016/j.jtos.2022.12.009');
export const GHAFFARI = r('Ghaffari R, Barijani S, Alivand A, Latifi G, Ghassemi H, Zarei-Ghanavati M, et al. Recombinant interferon alpha-2b as primary treatment for ocular surface squamous neoplasia. J Curr Ophthalmol. 2021;33(3):260-265.', '10.4103/2452-2325.329089');
export const SHIELDS = r('Shields CL, Constantinescu AB, Paulose SA, Yaghy A, Dalvin LA, Shields JA, et al. Primary treatment of ocular surface squamous neoplasia with topical interferon alpha-2b: comparative analysis of outcomes based on original tumor configuration. Indian J Ophthalmol. 2021;69(3):563-567.', '10.4103/ijo.IJO_1665_20');
export const VILALTELLA = r('Vilaltella M, Huerva V. The regression time of ocular surface squamous neoplasia using topical interferon alfa-2b does not depend on the initial tumor size. Arq Bras Oftalmol. 2022;85(2):109-114.', '10.5935/0004-2749.20220018');
export const GENG = r('Geng W, Wang JS, Shi BJ, Xie HT, Zhang MC. Topical chemotherapy for treating ocular surface squamous neoplasia with a combination of interferon α-2b and 5-fluorouracil. Ophthalmol Ther. 2022;11(4):1563-1576.', '10.1007/s40123-022-00535-6');
export const SAN_ROMAN = r('San Román Llorens JJ, Fernández-Gurria M, Artaechevarria Artieda J, Alejandre Alba N, García Sandoval B, Jiménez-Alfaro Morote I. Efficacy, safety and cost-effectiveness of 5-fluorouracil versus interferon α-2b as adjuvant therapy after surgery in ocular surface squamous neoplasia in a southern European tertiary hospital. Int Ophthalmol. 2024;44(1):184.', '10.1007/s10792-024-03105-w');

/* Revisiones y protocolos de manejo. */
export const ALVAREZ = r('Alvarez OP, Zein M, Galor A, Karp CL. Management of ocular surface squamous neoplasia: Bowman Club Lecture 2021. BMJ Open Ophthalmol. 2021;6(1):e000842.', '10.1136/bmjophth-2021-000842');
export const TSATSOS = r('Tsatsos M, Delimitrou C, Tsinopoulos I, Ziakas N. Update in the diagnosis and management of ocular surface squamous neoplasia (OSSN). J Clin Med. 2025;14(5):1699.', '10.3390/jcm14051699');
export const DARYABARI = r('Daryabari SH, Aghamollaei H, Hassanpour SR, Rezaei J, Hosseini Imeni SM, Sepandi M, et al. Formulation of treatment protocol for ocular surface squamous neoplasia. Int Ophthalmol. 2026;46(1):212.', '10.1007/s10792-026-04080-0');

/* Estabilidad de proteínas y colirios magistrales sin conservante. */
export const AKBARIAN = r('Akbarian M, Chen SH. Instability challenges and stabilization strategies of pharmaceutical proteins. Pharmaceutics. 2022;14(11):2533.', '10.3390/pharmaceutics14112533');
export const VICARIO = r('Vicario-de-la-Torre M, Puebla-García V, Ybañez-García L, López-Cano JJ, González-Cela-Casamayor MA, Brugnera M, et al. Topical insulin eye drops: stability and safety of two compounded formulations for treating persistent corneal epithelial defects. Pharmaceutics. 2024;16(5):580.', '10.3390/pharmaceutics16050580');
export const KLANG = r('Klang V, Brenner S, Grabner J, Unzeitig P, Nguyen Hoang MV, Lummerstorfer M, et al. Microbial and chemical stability of unpreserved atropine sulfate 0.01% w/w eye drops: a pilot study on the impact of dispenser type and storage temperature over 12 weeks of daily use after compounding. Life (Basel). 2025;15(11):1646.', '10.3390/life15111646');
export const CHANTRA = r('Chantra S, Hathaisaard P, Grzybowski A, Ruamviboonsuk P. Microbial contamination of multiple-dose preservative-free hospital ophthalmic preparations in a tertiary care hospital. Adv Ophthalmol Pract Res. 2022;2(1):100046.', '10.1016/j.aopr.2022.100046');
export const LEE = r('Lee JH, Kang MJ, Sim HE, Hwang JH. Microbial contamination of preservative-free artificial tears based on instillation techniques. Pathogens. 2022;11(5):592.', '10.3390/pathogens11050592');
