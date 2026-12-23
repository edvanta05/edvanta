/**
 * Fuentes compartidas por las seis clases de la Unidad 2 de Gestión de Riesgos.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase,
 * porque la referencia siempre lo lleva (docs/FUENTES-ESCUELA-DE-CALIDAD.md).
 *
 * Leído completo: ICH Q9(R1), con las correcciones de enero de 2025, y OMS TRS 981, Anexo 2.
 * Leído en lo que se cita: Resolución 1160 de 2016 (Anexo 1 y guía de inspección). El PDF
 *   es un escaneo con reconocimiento de texto: puede tener letras mal leídas.
 *
 * Artículos leídos completos: Hruska, Hecker, Liu Q, Daehn, Morelli, Romanowski,
 *   Tamura, Yamaguchi, Kubota, Ruepp, Shabangu, Masada, Vromans y Haeuser.
 *   De Mahmood se leyeron la introducción, los métodos del conjunto de fotos y los límites.
 * Solo resumen: Wani, Rietveld, Cohen Sedgh, Abe, Tangiisuran, Gates y Serebrova.
 *
 * ISO 31000, 9001 y 19011: son de pago y no se citan en esta unidad.
 * invima.gov.co no abrió: no se afirma nada que solo esté allí.
 */
const CITADO = '[citado 23 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const ICH = 'https://database.ich.org/sites/default/files';

// Norma colombiana
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);

// Guías oficiales
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', `${ICH}/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf`);
export const TRS981 = norma('Organización Mundial de la Salud. WHO guidelines on quality risk management. Serie de Informes Técnicos 981, Anexo 2 [Internet]. Ginebra: OMS; 2013', 'https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs981-annex2-who-quality-risk-management.pdf');

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });

// Clase 7: fragmentos de tapón
export const HRUSKA = doi('Hruska JL, Saasouh W, Alhamda MS. Coring revisited: a case report and literature review. Cureus. 2022;14(9):e29750.', '10.7759/cureus.29750');
export const HECKER = doi('Hecker A, Di Maro A, Liechti EF, Klenke FM. Avoiding unconscious injection of vial-derived rubber particles during intra-articular drug administration. Osteoarthr Cartil Open. 2021;3(2):100164.', '10.1016/j.ocarto.2021.100164');
export const WANI = doi('Wani T, Wadhwa A, Tobias JD. The incidence of coring with blunt versus sharp needles. J Clin Anesth. 2014;26(2):152-4.', '10.1016/j.jclinane.2013.10.007');

// Clase 8: cristales en parches
export const LIUQ = doi('Liu Q, Li X, Liu B, Kong J, Wang Q, Gao Z. Using polymers as crystal inhibitors to prevent the crystallization of the rotigotine patch. Pharmaceutics. 2024;16(5):630.', '10.3390/pharmaceutics16050630');
export const RIETVELD = doi('Rietveld IB, Céolin R. Rotigotine: unexpected polymorphism with predictable overall monotropic behavior. J Pharm Sci. 2015;104(12):4117-22.', '10.1002/jps.24626');

// Clase 9: colirios
export const DAEHN = doi('Daehn T, Schneider A, Knobloch J, Hellwinkel OJC, Spitzer MS, Kromer R. Contamination of multi dose eyedrops in the intra and perioperative context. Sci Rep. 2021;11(1):20364.', '10.1038/s41598-021-99892-8');
export const MORELLI = doi('Morelli MK, Kloosterboer A, Fulton SA, Furin J, Newman N, Omar AF, et al. Investigating and treating a corneal ulcer due to extensively drug-resistant Pseudomonas aeruginosa. Antimicrob Agents Chemother. 2023;67(7):e0027723.', '10.1128/aac.00277-23');
export const ROMANOWSKI = doi('Romanowski EG, Zegans ME, Shanks RMQ. Could a preservative have prevented the extremely-drug resistant Pseudomonas aeruginosa artificial tears associated eye infection outbreak of 2023? Curr Eye Res. 2026;51(2):99-107.', '10.1080/02713683.2025.2553642');

// Clase 10: blísteres
export const TAMURA = doi('Tamura T, Okamoto H, Suzuki T, Nakanishi Y, Sugiyama D. Evaluation of the extent of damage to the esophageal wall caused by press-through package ingestion. PeerJ. 2019;7:e6763.', '10.7717/peerj.6763');
export const YAMAGUCHI = doi('Yamaguchi T. Small intestinal press-through package perforation. J Gen Fam Med. 2022;23(3):191-2.', '10.1002/jgf2.519');
export const KUBOTA = doi('Kubota D, Tsuji Y, Hayakawa Y, Fujishiro M. A ring-shaped gas sign: a case of the accidental ingestion of a press-through package. Clin J Gastroenterol. 2025;18(1):53-6.', '10.1007/s12328-024-02060-4');

// Clase 11: nitrosaminas
export const RUEPP = doi('Ruepp R, Frötschl R, Bream R, Filancia M, Girard T, Spinei A, et al. The EU response to the presence of nitrosamine impurities in medicines. Front Med (Lausanne). 2021;8:782536.', '10.3389/fmed.2021.782536');
export const SHABANGU = doi('Shabangu PP, Kuwana RJ, Dube A. Collaborative reliance in medicine safety and quality regulation: investigation of experiences in handling N-nitrosamine impurities among ZaZiBoNa participating countries. Front Med (Lausanne). 2022;9:975032.', '10.3389/fmed.2022.975032');
export const MASADA = doi('Masada S, Tsuji G, Arai R, Uchiyama N, Demizu Y, Tsutsumi T, et al. Rapid and efficient high-performance liquid chromatography analysis of N-nitrosodimethylamine impurity in valsartan drug substance and its products. Sci Rep. 2019;9(1):11852.', '10.1038/s41598-019-48344-5');
export const SEDGH = doi('Cohen Sedgh R, Moon J, Jackevicius CA. Neoplasm reports in Food and Drug Administration Adverse Event Reporting System following angiotensin receptor blocker recalls. Circ Cardiovasc Qual Outcomes. 2021;14(8):e007476.', '10.1161/CIRCOUTCOMES.120.007476');
export const ABE = doi('Abe Y, Yamamoto E, Yoshida H, Usui A, Tomita N, Kanno H, et al. Temperature-dependent formation of N-nitrosodimethylamine during the storage of ranitidine reagent powders and tablets. Chem Pharm Bull (Tokyo). 2020;68(10):1008-12.', '10.1248/cpb.c20-00431');
export const VROMANS = doi('Vromans RD, Pauws SC, Bol N, van de Poll-Franse LV, Krahmer EJ. Communicating tailored risk information of cancer treatment side effects: only words or also numbers? BMC Med Inform Decis Mak. 2020;20(1):277.', '10.1186/s12911-020-01296-7');

// Clase 12: subjetividad y formalidad
export const MAHMOOD = doi('Mahmood T, Rehman SU, Niamat A, Lee SJ, Park KR. Artificial intelligence-based quality control of pharmaceutical tablets: a visual dataset and benchmark for automated defect detection. Pharmaceutics. 2026;18(10):1287.', '10.3390/pharmaceutics18101287');
export const TANGIISURAN = doi('Tangiisuran B, Auyeung V, Cheek L, Rajkumar C, Davies G. Inter-rater reliability of the assessment of adverse drug reactions in the hospitalised elderly. J Nutr Health Aging. 2013;17(8):700-5.', '10.1007/s12603-013-0011-1');
export const GATES = doi('Gates PJ, Baysari MT, Mumford V, Raban MZ, Westbrook JI. Standardising the classification of harm associated with medication errors: the Harm Associated with Medication Error Classification (HAMEC). Drug Saf. 2019;42(8):931-9.', '10.1007/s40264-019-00823-4');
export const SEREBROVA = doi('Serebrova S, Kurguzova D, Krasnykh L, Vasilenko G, Drozdov V, Lazareva N, et al. Potential factors of Helicobacter pylori resistance to clarithromycin. Drug Metab Pers Ther. 2022;37(4):383-91.', '10.1515/dmpt-2021-0193');
export const HAEUSER = doi('Haeuser C, Goldbach P, Huwyler J, Friess W, Allmendinger A. Be aggressive! Amorphous excipients enabling single-step freeze-drying of monoclonal antibody formulations. Pharmaceutics. 2019;11(11):616.', '10.3390/pharmaceutics11110616');
