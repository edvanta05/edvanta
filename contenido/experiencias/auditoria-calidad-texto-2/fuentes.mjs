/**
 * Fuentes compartidas por las cinco clases de la Unidad 2 de Auditoría de Calidad.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase.
 *
 * Leído en el texto oficial, completo en lo que se cita:
 *   Resolución 1160 de 2016: Anexo 1, numerales 7, 8, 9 y 10, y guía de inspección, capítulo 8
 *     (los artículos 5, 6 y 10 los modificó la Resolución 2190 de 2020; no se citan aquí);
 *   Resolución 3619 de 2013: Anexo 1, numerales 1.3, 2.4 y 2.5;
 *   OMS TRS 986 Anexo 2, sección 8; OMS TRS 981 Anexo 2, numerales 4.5.1, 5.2.1 y 5.2.2;
 *   ICH Q9(R1): secciones 3 a 5, Anexo I.8 y Anexo II.1 y II.5; ICH Q10: secciones 2, 3.2.4 y 4.
 *
 * ISO 19011:2026: es de pago y NO se leyó. iso.org no abre desde aquí. Lo que se dice de ella
 * sale de lo que muestra el buscador de su ficha y de su vista previa pública (alcance,
 * términos, prólogo) y del índice que publica en su muestra el organismo esloveno de
 * normalización. Nunca se citan numerales ni se afirma qué dice la norma por dentro.
 *
 * invima.gov.co no abrió: no se afirma nada que solo esté allí.
 */
const CITADO = '[citado 22 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;

export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R3619 = norma('Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos [Internet]. Bogotá: Minsalud; 2013', `${DIJ}/resolucion-3619-de-2013.pdf`);
export const OMS = norma('Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014', 'https://www.who.int/publications/m/item/trs986-annex2');
export const OMSRIESGO = norma('Organización Mundial de la Salud. WHO guidelines on quality risk management. Serie de Informes Técnicos 981, Anexo 2 [Internet]. Ginebra: OMS; 2013', 'https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs981-annex2-who-quality-risk-management.pdf');
export const Q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008', 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf');
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf');
export const ISO19011 = norma('International Organization for Standardization. ISO 19011:2026, Guidelines for auditing management systems. 4.ª edición [Internet]. Ginebra: ISO; 2026', 'https://www.iso.org/obp/ui/#iso:std:iso:19011:ed-4:v1:en');
export const SIST = norma('Slovenski inštitut za standardizacijo. SIST EN ISO 19011:2026, muestra pública con el índice [Internet]. Liubliana: SIST; 2026', 'https://standards.iteh.ai/catalog/standards/sist/c950606f-ad9a-46f2-a8f8-a2c9fb0fad57/sist-en-iso-19011-2026');

const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });

/* Leídos completos. */
export const HANSKAMP2 = doi('Hanskamp-Sebregts M, Zegers M, Boeijen W, Wollersheim H, van Gurp PJ, Westert GP. Process evaluation of the effects of patient safety auditing in hospital care (part 2). Int J Qual Health Care. 2019;31(6):433-41.', '10.1093/intqhc/mzy173');
export const GEYER = doi('Geyer ARC, Sousa VD, Silveira D. Quality of medicines: Deficiencies found by Brazilian Health Regulatory Agency (ANVISA) on good manufacturing practices international inspections. PLoS One. 2018;13(8):e0202084.', '10.1371/journal.pone.0202084');
export const ALMQVIST = doi('Almqvist V, Berg C, Kautto AH, Hultgren J. Evaluating remote post-mortem veterinary meat inspections on pig carcasses using pre-recorded video material. Acta Vet Scand. 2023;65(1):15.', '10.1186/s13028-023-00678-x');
export const BASTANI = doi('Bastani P, Jammeh A, Lamar F, Malenfant JH, Adewuyi P, Cavanaugh AM, et al. Acute kidney injury among children likely associated with diethylene glycol-contaminated medications - The Gambia, June-September 2022. MMWR Morb Mortal Wkly Rep. 2023;72(9):217-22.', '10.15585/mmwr.mm7209a1');
export const ROBSON = doi('Robson SG, Tangen JM. The invisible 800-pound gorilla: expertise can increase inattentional blindness. Cogn Res Princ Implic. 2023;8(1):33.', '10.1186/s41235-023-00486-x');
export const WESKE = doi('Weske U, Boselie P, van Rensen ELJ, Schneider MME. Using regulatory enforcement theory to explain compliance with quality and patient safety regulations: the case of internal audits. BMC Health Serv Res. 2018;18(1):62.', '10.1186/s12913-018-2865-8');
export const ZAND = doi('Zand F, Sanaei A, Asmarian N, Zarei F, Tabatabai A, Zandi R, et al. Comparison of overtly and covertly observed hand antisepsis adherence in the intensive care units of a referral hospital in Iran. GMS Hyg Infect Control. 2025;20:Doc64.', '10.3205/dgkh000593');
export const WOOD = doi('Wood SF, Podrasky J, McMonagle MA, Raveendran J, Bysshe T, Hogenmiller A, et al. Influence of pharmaceutical marketing on Medicare prescriptions in the District of Columbia. PLoS One. 2017;12(10):e0186060.', '10.1371/journal.pone.0186060');
export const SCHWAPPACH = doi('Schwappach D, Sendlhofer G, Kamolz LP, Köle W, Brunner G. Speaking up culture of medical students within an academic teaching hospital: Need of faculty working in patient safety. PLoS One. 2019;14(9):e0222461.', '10.1371/journal.pone.0222461');

/* Leído solo el resumen (y la leyenda de la figura, cuando se usa). */
export const GALVEZ = doi('Galvez-Martin P, Sabata R, Verges J, Zugaza JL, Ruiz A, Clares B. Mesenchymal stem cells as therapeutics agents: quality and environmental regulatory aspects. Stem Cells Int. 2016;2016:9783408.', '10.1155/2016/9783408');
export const BOUCHARD = doi('Bouchard C, Jean O. Tracer methodology: an appropriate tool for assessing compliance with accreditation standards? Int J Health Plann Manage. 2017;32(4):e299-e315.', '10.1002/hpm.2376');
export const RENTZ = doi('Rentz ED, Lewis L, Mujica OJ, Barr DB, Schier JG, Weerasekera G, et al. Outbreak of acute renal failure in Panama in 2006: a case-control study. Bull World Health Organ. 2008;86(10):749-56.', '10.2471/blt.07.049965');
export const ARMAN = doi('Arman BY, Legge I, Walsby-Tickle J, Bharucha T, Gabel J, Gnegel G, et al. Rapid screening of ethylene glycol and diethylene glycol in raw materials and medicinal syrups using low-cost field deployable assays. Sci Rep. 2025;15(1):39737.', '10.1038/s41598-025-26670-1');
export const DECASSAI = doi('De Cassai A, Negro S, Geraldini F, Boscolo A, Sella N, Munari M, et al. Inattentional blindness in anesthesiology: A gorilla is worth one thousand words. PLoS One. 2021;16(9):e0257508.', '10.1371/journal.pone.0257508');
export const STOIMENOVA = doi('Stoimenova AH, Kirilov BJ, Gueorguiev SR, Petkova-Gueorguieva ES, Ognianov SG. Good Manufacturing Practice for medicinal products in Bulgaria: an analysis of regulatory inspection findings. Folia Med (Plovdiv). 2020;62(1):165-71.', '10.3897/folmed.62.e49802');
export const GREENFIELD = doi('Greenfield D, Pawsey M, Naylor J, Braithwaite J. Researching the reliability of accreditation survey teams: lessons learnt when things went awry. Health Inf Manag. 2013;42(1):4-10.', '10.1177/183335831304200101');
export const SRIGLEY = doi('Srigley JA, Furness CD, Baker GR, Gardam M. Quantification of the Hawthorne effect in hand hygiene compliance monitoring using an electronic monitoring system: a retrospective cohort study. BMJ Qual Saf. 2014;23(12):974-80.', '10.1136/bmjqs-2014-003080');
export const CHAROO = doi('Charoo NA, Khan MA, Rahman Z. Data integrity issues in pharmaceutical industry: Common observations, challenges and mitigations strategies. Int J Pharm. 2023;631:122503.', '10.1016/j.ijpharm.2022.122503');
export const KROMPHOLZ = doi('Krompholz M, Blanc T, Lu H, Christensen P, Ginot F, Járvás G, et al. Improvement of peak integration in capillary electrophoresis: Reference data set No. 1. Electrophoresis. 2026;47(4):276-94.', '10.1002/elps.70077');
