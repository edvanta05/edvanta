/**
 * Fuentes de la Unidad 5 (clases 29 a 35). Abiertas entre el 22 y el 23-dic-2026.
 * A las normas y guías se les pasa el artículo o numeral que cita cada clase.
 *
 * Leído completo: ICH Q10; ICH Q12 (capítulos 1 a 10 y apéndice 2); Decretos 334 de
 * 2022, 322 y 1474 de 2023; memoria justificativa del proyecto de 2026. Leído en las
 * partes citadas: ICH Q9(R1), preguntas y respuestas Q8/Q9/Q10 (R5), OMS TRS 986
 * Anexo 2 (numeral 1), Resolución 1160 de 2016 (Anexo 1, numerales 1, 4, 8, 10 y 17;
 * Anexo 3, numeral 1), Resolución 1403 de 2007 (artículos 4 y 17 a 19; Manual) y
 * Decreto 780 de 2016 (artículos 2.5.3.10.12 y 2.5.3.10.14).
 *
 * Artículos en texto completo: Knudsen 2019, Sallam 2024 (los dos), Lv 2025,
 * Shannon 2023, Deavin 2024. Solo el resumen: Barris 2025 y 2026, Hammoudeh 2021,
 * Charoo 2019, Concordet 2019, Viard 2019, Tyrer 1970, Kacimi 2026, Patel 2015,
 * Friedli 2018, Takahashi 2023, Hove 2026, Kerr 2026, Kwon 2023, Aboneh 2016,
 * Karauda 2026, Finn 2024, Agbar 2023 y Boukhaldi 2026. De los artículos de donde
 * salen las imágenes se leyó lo que explica cada figura; el de las medias tabletas
 * (Fahelelbom 2016), en los resultados de peso. Los DOI se copiaron de PubMed.
 *
 * No se abrieron: las guías vigentes del INVIMA (invima.gov.co no abre desde aquí) ni
 * ISO 9001:2026, que es de pago.
 */
import { readFileSync } from 'node:fs';

const IMAGENES = JSON.parse(readFileSync(new URL('./imagenes.json', import.meta.url), 'utf8'));
/** Imagen de revista: medidas y crédito salen de imagenes.json, sin copiarlos a mano. */
export const revista = (nombre, despuesDe, alt, pie, cambios = '') => {
  const src = `/img/clases/${nombre}.webp`;
  const { ancho, alto, credito } = IMAGENES[src];
  return { tipo: 'revista', despuesDe, src, ancho, alto, alt, pie, credito: { ...credito, cambios } };
};

const C = '[citado 22 dic 2026]';
const MS = 'https://www.minsalud.gov.co';
const NN = `${MS}/Normatividad_Nuevo`;
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;
const oficial = (antes, url) => (donde) => ({ cita: `${antes} ${donde}.`, url });
const pres = (titulo, ano, url) => oficial(`Presidencia de la República de Colombia. ${titulo} [Internet]. Bogotá: Minsalud; ${ano} ${C}.`, url);

// Norma colombiana
export const R1160 = oficial(`Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los Manuales de Buenas Prácticas de Manufactura y las Guías de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016 ${C}.`, `${NN}/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R1403 = oficial(`Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico y se adopta el Manual de Condiciones Esenciales y Procedimientos [Internet]. Bogotá: Minprotección; 2007 ${C}.`, `${DIJ}/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const D780 = pres('Decreto 780 de 2016, Único Reglamentario del Sector Salud y Protección Social', 2016, `${DIJ}/decreto-780-unico-modificado-2016.pdf`);
export const D334 = pres('Decreto 334 de 2022, por el cual se establecen disposiciones para la renovación, modificación y suspensión de registros sanitarios de medicamentos y se dictan otras relacionadas', 2022, `${NN}/Decreto%20No.%20334%20de%202022.pdf`);
export const D322 = pres('Decreto 322 de 2023, por el cual se modifican los artículos 6, 19, 23, 25, 28 y 29 del Decreto 334 de 2022', 2023, `${DIJ}/decreto-322-de-2023.pdf`);
export const D1474 = pres('Decreto 1474 de 2023, por el cual se modifican los artículos 5 del Decreto 2086 de 2010 y 8 y 18 del Decreto 334 de 2022', 2023, `${DIJ}/decreto-1474-de-2023.pdf`);
export const PROYECTO = { cita: `Ministerio de Salud y Protección Social. Memoria justificativa del proyecto de decreto que modifica el Decreto 334 de 2022 [Internet]. Bogotá: Minsalud; 15 jul 2026 ${C}. Proyecto en consulta: no es norma vigente.`, url: `${MS}/Normativa/anexosproyectos/Memoria%20justificativa%20Modificacion%20D%20334%202022VF20260715105846_20260804083708.pdf` };

// Guías oficiales (en inglés; se parafrasean)
export const Q10 = oficial(`International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008 ${C}.`, 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf');
export const Q12 = oficial(`International Council for Harmonisation. ICH Q12: Technical and regulatory considerations for pharmaceutical product lifecycle management [Internet]. Ginebra: ICH; 2019 ${C}.`, 'https://database.ich.org/sites/default/files/Q12_Guideline_Step4_2019_1119.pdf');
export const Q9 = oficial(`International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023 ${C}.`, 'https://database.ich.org/sites/default/files/ICH_Q9%28R1%29_Guideline_Step4_2025_0115.pdf');
export const QA = oficial(`International Council for Harmonisation. Q8, Q9 and Q10 questions and answers (R5) [Internet]. Ginebra: ICH; 2024 ${C}.`, 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Annex_1_Q8Q9Q10_QAs(R5)_1030.pdf');
export const OMS = oficial(`Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014 ${C}.`, 'https://www.who.int/publications/m/item/trs986-annex2');
export const ISO9001 = { cita: `International Organization for Standardization. ISO 9001:2026. Quality management systems — Requirements [Internet]. Ginebra: ISO; 2026 ${C}. Página pública de la norma; el texto completo es de pago.`, url: 'https://www.iso.org/standard/9001' };

// PubMed. Los DOI están copiados de cada ficha.
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
// Ciclo PHVA
export const TAYLOR = doi('Taylor MJ, McNicholas C, Nicolay C, Darzi A, Bell D, Reed JE. Systematic review of the application of the plan-do-study-act method to improve quality in healthcare. BMJ Qual Saf. 2014;23(4):290-8.', '10.1136/bmjqs-2013-001862');
export const KNUDSEN = doi('Knudsen SV, Laursen HVB, Johnsen SP, Bartels PD, Ehlers LH, Mainz J. Can quality improvement improve the quality of care? A systematic review of reported effects and methodological rigor in plan-do-study-act projects. BMC Health Serv Res. 2019;19(1):683.', '10.1186/s12913-019-4482-6');
export const NAKATANI = doi('Nakatani K, Nakagami-Yamaguchi E, Shinoda Y, Tomita S, Nakatani T. Improving the safety of high-concentration potassium chloride injection. BMJ Open Qual. 2019;8(2):e000666.', '10.1136/bmjoq-2019-000666');
export const FAHELELBOM = doi('Fahelelbom KMS, Al-Tabakha MMM, Eissa NAM, Javadi J. Evaluation of certain pharmaceutical quality attributes of lisinopril split tablets. Sci Pharm. 2016;84(4):646-53.', '10.3390/scipharm84040646');
export const LUTE = doi('Lute SV, Dhenge RM, Salman AD. Twin screw granulation: effects of properties of primary powders. Pharmaceutics. 2018;10(2):68.', '10.3390/pharmaceutics10020068');
// Lean y Kaizen
export const SALLAM_REV = doi('Sallam M. Enhancing hospital pharmacy operations through Lean and Six Sigma strategies: a systematic review. Cureus. 2024;16(3):e57176.', '10.7759/cureus.57176');
export const SALLAM_5S = doi('Sallam M, Allam D, Kassem R. Improving efficiency in hospital pharmacy services: an integrated strategy using the OCTAGON-P framework and Lean 5S management practices. Cureus. 2024;16(3):e56965.', '10.7759/cureus.56965');
export const LV = doi('Lv L, Yao Y, Zhang M, Xin C. Impact of implementing the Lean management on internal errors at an outpatient hospital pharmacy in China. Patient Prefer Adherence. 2025;19:139-47.', '10.2147/PPA.S486478');
export const HAMMOUDEH = doi('Hammoudeh S, Amireh A, Jaddoua S, Nazer L, Jazairy E, Al-Dewiri R. The impact of Lean management implementation on waiting time and satisfaction of patients and staff at an outpatient pharmacy of a comprehensive cancer center in Jordan. Hosp Pharm. 2021;56(6):737-44.', '10.1177/0018578720954147');
export const SHANNON = doi('Shannon N, Trubetskaya A, Iqbal J, McDermott O. A total productive maintenance & reliability framework for an active pharmaceutical ingredient plant utilising design for Lean Six Sigma. Heliyon. 2023;9(10):e20516.', '10.1016/j.heliyon.2023.e20516');
// Cambios
export const TYRER = doi('Tyrer JH, Eadie MJ, Sutherland JM, Hooper WD. Outbreak of anticonvulsant intoxication in an Australian city. Br Med J. 1970;4(5730):271-3.', '10.1136/bmj.4.5730.271');
export const CHAROO = doi('Charoo NA, Ali AA, Buha SK, Rahman Z. Lesson learnt from recall of valsartan and other angiotensin II receptor blocker drugs containing NDMA and NDEA impurities. AAPS PharmSciTech. 2019;20(5):166.', '10.1208/s12249-019-1376-1');
export const CONCORDET = doi('Concordet D, Gandia P, Montastruc JL, Bousquet-Mélou A, Lees P, Ferran A, et al. Levothyrox new and old formulations: are they switchable for millions of patients? Clin Pharmacokinet. 2019;58(7):827-33.', '10.1007/s40262-019-00747-3');
export const VIARD = doi('Viard D, Parassol-Girard N, Romani S, Van Obberghen E, Rocher F, Berriri S, et al. Spontaneous adverse event notifications by patients subsequent to the marketing of a new formulation of Levothyrox amidst a drug media crisis: atypical profile as compared with other drugs. Fundam Clin Pharmacol. 2019;33(4):463-70.', '10.1111/fcp.12446');
export const DEAVIN = doi('Deavin A, Hossain A, Colmagne-Poulard I, Wong KC, Perea-Vélez M, Cappellini S, et al. A global industry survey on post-approval change management and use of reliance. Ther Innov Regul Sci. 2024;58(6):1094-107.', '10.1007/s43441-024-00681-y');
export const KACIMI = doi('Kacimi K, Dave SK, Roberts SW. Global health authorities review and approval trends for CMC post approval changes 2018-2024. PDA J Pharm Sci Technol. 2026;80(6):787-93.', '10.5731/pdajpst.2025-000081.1');
// Cultura de calidad
export const PATEL = doi('Patel P, Baker D, Burdick R, Chen C, Hill J, Holland M, et al. Quality culture survey report. PDA J Pharm Sci Technol. 2015;69(5):631-42.', '10.5731/pdajpst.2015.01078');
export const FRIEDLI = doi('Friedli T, Buess P, Köhler S, Chen C, Mendivil S, Baker D. The impact of quality culture on operational performance: an empirical study from the pharmaceutical industry. PDA J Pharm Sci Technol. 2018;72(5):531-42.', '10.5731/pdajpst.2018.008771');
export const TAKAHASHI = doi('Takahashi S, Takarada T, Ito K, Shikano M, Sakurai S. Quality culture and knowledge management in the Japanese pharmaceutical industry: a cross-sectional study and case report. PDA J Pharm Sci Technol. 2023;77(5):350-75.', '10.5731/pdajpst.2022.012797');
export const HOVE = doi('Hove G. Quality culture revisited: human behavior as the missing link in pharmaceutical quality management systems. PDA J Pharm Sci Technol. 2026.', '10.5731/pdajpst.2026-000018.1');
export const KERR = doi('Kerr J, Polonsky M. Evaluating the PDA Quality Culture Assessment Tool as a foundation to advance quality management maturity. AAPS J. 2026;28(3).', '10.1208/s12248-026-01234-x');
export const KWON = doi('Kwon KE, Nam DR, Lee MS, Kim SJ, Lee JE, Jung SY. Status of patient safety culture in community pharmacy settings: a systematic review. J Patient Saf. 2023;19(6):353-61.', '10.1097/PTS.0000000000001147');
export const ABONEH = doi('Aboneh EA, Look KA, Stone JA, Lester CA, Chui MA. Psychometric properties of the AHRQ Community Pharmacy Survey on Patient Safety Culture: a factor analysis. BMJ Qual Saf. 2016;25(5):355-63.', '10.1136/bmjqs-2015-004001');
export const KARAUDA = doi('Karauda D, Świtalski J, Gibek K, Augustynowicz A. Cross-cultural adaptation and psychometric evaluation of the Polish Community Pharmacy Survey on Patient Safety Culture. Drug Healthc Patient Saf. 2026;18:643781.', '10.2147/DHPS.S643781');
export const FINN = doi('Finn M, Walsh A, Rafter N, Mellon L, Chong HY, Naji A, et al. Effect of interventions to improve safety culture on healthcare workers in hospital settings: a systematic review of the international literature. BMJ Open Qual. 2024;13(2):e002506.', '10.1136/bmjoq-2023-002506');
export const AGBAR = doi('Agbar F, Zhang S, Wu Y, Mustafa M. Effect of patient safety education interventions on patient safety culture of health care professionals: systematic review and meta-analysis. Nurse Educ Pract. 2023;67:103565.', '10.1016/j.nepr.2023.103565');
// Implementar un sistema
export const BARRIS = doi('Barris Blundell D, García-Agua Soler N. Quality management in Spanish community pharmacy: implementation of ISO 9001. J Eval Clin Pract. 2025;31(6):e14240.', '10.1111/jep.14240');
export const BARRIS2 = doi('Barris-Blundell D, Benítez-Pacheco G, Mercado-Cano MÁ, Hidalgo-Hidalgo MJ, Ismaiel-Bani Almarjeh A. Comparative analysis of quality indicators in two ISO 9001:2015-certified community pharmacies (2020-2025). Farm Comunitarios. 2026;18(4):e302.', '10.33620/FC.2173-9218.2026.34');
export const BOUKHALDI = doi('Boukhaldi J, Kechkar H, Errami A, Benhsaien I, Kamal N, Bousfiha AA, et al. ISO 9001 in hospitals: a systematic review and implementation framework for clinical services in emerging countries. Int J Qual Health Care. 2026;38(1):mzag006.', '10.1093/intqhc/mzag006');
// Artículos de donde salen las imágenes
export const YANG = doi('Yang Y, Zheng N, Wang X, Ivone R, Shan W, Shen J. Rapid preparation of spherical granules via the melt centrifugal atomization technique. Pharmaceutics. 2019;11(5):198.', '10.3390/pharmaceutics11050198');
export const BASILE = doi('Basile K, Martínez M, Lucaci JD, Goldblatt C, Beer I. Enhancing operational efficiency and service delivery through a robotic dispensing system: a case study from a retail pharmacy in Brazil. Pharmacy (Basel). 2024;12(5):130.', '10.3390/pharmacy12050130');
export const HONG = doi('Hong X, Han X, Li X, Li J, Wang Z, Zheng A. Binder jet 3D printing of compound LEV-PN dispersible tablets: an innovative approach for fabricating drug systems with multicompartmental structures. Pharmaceutics. 2021;13(11):1780.', '10.3390/pharmaceutics13111780');
export const THANAWUTH = doi('Thanawuth K, Limmatvapirat S, Rojviriya C, Sriamornsak P. Controlled release of felodipine from 3D-printed tablets with constant surface area: influence of surface geometry. Pharmaceutics. 2023;15(2):467.', '10.3390/pharmaceutics15020467');
export const HARDTER = doi('Härdter N, Geidobler R, Presser I, Winter G. Accelerated production of biopharmaceuticals via microwave-assisted freeze-drying (MFD). Pharmaceutics. 2023;15(5):1342.', '10.3390/pharmaceutics15051342');
export const FRANZE = doi('Franzé S, Selmin F, Samaritani E, Minghetti P, Cilurzo F. Lyophilization of liposomal formulations: still necessary, still challenging. Pharmaceutics. 2018;10(3):139.', '10.3390/pharmaceutics10030139');
export const GOMEZ = doi('Gómez de Quero Córdoba M, Vicario Merino Á, Mayoral Gonzalo N, Raventós Torner R, Cuesta Martínez MR, Malumbres Talavera J, et al. Dispositivo de irradiación ultravioleta como herramienta pedagógica para mejorar el lavado de manos en estudiantes de enfermería. An Sist Sanit Navar. 2025;48(3):e1139.', '10.23938/ASSN.1139');
export const ROOSTAR = doi('Roostar K, Meos A, Laidmäe I, Aruväli J, Räikkönen H, Peltonen L, et al. Towards a customized oral drug therapy for pediatric applications: chewable propranolol gel tablets printed by an automated extrusion-based material deposition method. Pharmaceutics. 2025;17(7):881.', '10.3390/pharmaceutics17070881');
export const ASHRAF = doi('Ashraf AR, Rádli R, Vörösházi Z, Fittler A. Code-based versus AutoML methods for pill recognition in clinical settings: comparative performance study. JMIR Med Inform. 2026;14:e79160.', '10.2196/79160');
