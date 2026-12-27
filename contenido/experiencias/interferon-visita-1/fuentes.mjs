/**
 * Referencias de la unidad 1 del Curso de interferón alfa-2b en colirio para
 * visitadores médicos. Las citas se armaron con los datos de PubMed el
 * 26-dic-2026; las normas se leyeron ese mismo día en la compilación
 * jurídica del INVIMA. Cada clase importa las que cita y las numera según su
 * propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Normas colombianas y revisión Cochrane sobre la información de la industria. */
export { DEC334, RES1896, MINTZES } from '../marketing-fundamentos-1/fuentes.mjs';
export const DEC2200 = norma('Ministerio de la Protección Social. Decreto 2200 de 2005, por el cual se reglamenta el servicio farmacéutico. Artículo 3, definición de preparación magistral, modificada por el artículo 1 del Decreto 2330 de 2006. Diario Oficial 45954; 29 de junio de 2005.', 'decreto_2200_2005');
export const RES444 = norma('Ministerio de la Protección Social. Resolución 444 de 2008, por la cual se adopta el Instrumento de Verificación de Cumplimiento de Buenas Prácticas de Elaboración de preparaciones magistrales. Diario Oficial 46902; 14 de febrero de 2008.', 'resolucion_minproteccion_0444_2008');

/* La enfermedad: definición, frecuencia y factores de riesgo. */
export const YEOH = r('Yeoh CHY, Lee JJR, Lim BXH, Sundar G, Mehta JS, Chan ASY, et al. The management of ocular surface squamous neoplasia (OSSN). Int J Mol Sci. 2022;24(1):713.', '10.3390/ijms24010713');
export const HOLLHUMER_2023 = r('Höllhumer R, Michelow P, Williams S. Demographics, clinical presentation and risk factors of ocular surface squamous neoplasia at a tertiary hospital, South Africa. Eye (Lond). 2023;37(17):3602-3608.', '10.1038/s41433-023-02565-1');
export const MEIDE = r('Meide EVH, Ferguson TJ, Karp CL, Lum F, Terveen DC. US incidence and demographics of ocular surface squamous neoplasia in the IRIS Registry 2014-2021. Ophthalmology. 2025;132(9):988-994.', '10.1016/j.ophtha.2025.04.014');
export const DE_LA_PARRA = r('De La Parra-Colin P, Pichardo-Bahena R, Méndez-Martínez R, García-Carrancá A, Barrientos-Gutiérrez T, Santamaría-Olmedo M, et al. Association of high-risk human papillomavirus with ocular surface squamous neoplasia: a case-control study in Mexico. Salud Publica Mex. 2022;64(2):209-217.', '10.21149/12796');
export const KOZMA = r('Kozma K, Dömötör ZR, Csutak A, Szabó L, Hegyi P, Erőss B, et al. Topical pharmacotherapy for ocular surface squamous neoplasia: systematic review and meta-analysis. Sci Rep. 2022;12(1):14221.', '10.1038/s41598-022-18545-6');
export const PATEL = r('Patel U, Karp CL, Dubovy SR. Update on the management of ocular surface squamous neoplasia. Curr Ophthalmol Rep. 2021;9(1):7-15.', '10.1007/s40135-020-00260-y');

/* Diagnóstico: citología, tomografía de coherencia óptica y sus límites. */
export const VENKATESWARAN = r('Venkateswaran N, Sripawadkul W, Karp CL. The role of imaging technologies for ocular surface tumors. Curr Opin Ophthalmol. 2021;32(4):369-378.', '10.1097/ICU.0000000000000771');
export const CHONG = r('Chong YJ, Azzopardi M, Hussain G, Recchioni A, Gandhewar J, Loizou C, et al. Clinical applications of anterior segment optical coherence tomography: an updated review. Diagnostics (Basel). 2024;14(2):122.', '10.3390/diagnostics14020122');
export const BASKAN = r('Başkan C, Kılıcarslan A. How can we diagnose ocular surface squamous neoplasia with optical coherence tomography? Cureus. 2023;15(3):e36320.', '10.7759/cureus.36320');
export const FUST = r('Füst Á, Tóth J, Imre L, Nagy ZZ. Non-malignant conjunctival epithelial masses with ocular surface squamous neoplasia-like optical coherence tomography features. Int Ophthalmol. 2021;41(5):1827-1834.', '10.1007/s10792-021-01743-y');
export const PHIRI = r('Phiri CG, Munene RM, Gichuhi S, Muchiri LW. Evaluation of impression cytology for diagnosis of ocular surface squamous neoplasia in two Kenyan tertiary hospitals. Cancer Invest. 2025;43(4):237-243.', '10.1080/07357907.2025.2492031');
export const GREENFIELD = r('Greenfield JA, Scherer R, Alba D, De Arrigunaga S, Alvarez O, Palioura S, et al. Detection of ocular surface squamous neoplasia using artificial intelligence with anterior segment optical coherence tomography. Am J Ophthalmol. 2025;273:182-191.', '10.1016/j.ajo.2025.02.019');

/* Tratamiento: cirugía y medicamentos tópicos. */
export const HOLLHUMER_2021 = r('Höllhumer R, Williams S, Michelow P. Ocular surface squamous neoplasia: management and outcomes. Eye (Lond). 2021;35(6):1562-1573.', '10.1038/s41433-021-01422-3');
export const MONROY = r('Monroy D, Serrano A, Galor A, Karp CL. Medical treatment for ocular surface squamous neoplasia. Eye (Lond). 2023;37(5):885-893.', '10.1038/s41433-023-02434-x');
