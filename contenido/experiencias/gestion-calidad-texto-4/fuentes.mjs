/**
 * Fuentes de la Unidad 4 (clases 22 a 28). Abiertas entre el 22 y el 23-dic-2026.
 * A las normas y guías se les pasa el numeral que cita cada clase.
 *
 * Leído completo: ICH Q10. Leído en las partes citadas: ICH Q12 (apéndice 2),
 * preguntas y respuestas Q8/Q9/Q10 (R5), OMS TRS 986 Anexo 2 (numerales 1, 5, 8 y 16),
 * Resolución 1160 de 2016 (Anexo 1, numerales 1, 2, 5, 6, 8, 14, 15 y 16; Anexo 3),
 * Resolución 1403 de 2007 (artículos 17 y 18; Manual, numeral 7) y Decreto 780 de 2016
 * (artículos 2.5.3.10.12 y 2.5.3.10.14).
 *
 * Artículos en texto completo: Fellows 2022, Maguire 2023, Agkavanaki 2026,
 * Alaghawani 2025. En las partes que se citan: Mahmood 2026, Aceves-Gonzalez 2024,
 * Bahlmann 2025, Nandi 2021, Streich 2025, Schnoor 2015, Alfarsi 2021, Zhang 2025,
 * Kreiser 2022 y Tsosie 2026. Solo el resumen: Mannion 2012, Medina 2015,
 * Barlas 2017 y Weir 1988.
 *
 * ISO: iso.org no abre desde aquí y ISO 9001:2026 es de pago: NO se leyó. Lo que se
 * dice de ISO sale de los extractos que el buscador mostró de sus documentos públicos
 * y del índice de la vista previa del organismo esloveno de normalización (SIST).
 *
 * FDA: fda.gov tampoco abre. Las métricas se definen con Fellows 2022, un estudio
 * financiado por la FDA, y no con un documento propio de la agencia.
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
const C23 = '[citado 23 dic 2026]';
const MS = 'https://www.minsalud.gov.co';
const oficial = (antes, url) => (donde) => ({ cita: `${antes} ${donde}. Disponible en:`, url });

export const Q10 = oficial(`International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008 ${C}.`, 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf');
export const Q12 = oficial(`International Council for Harmonisation. ICH Q12: Technical and regulatory considerations for pharmaceutical product lifecycle management [Internet]. Ginebra: ICH; 2019 ${C}.`, 'https://database.ich.org/sites/default/files/Q12_Guideline_Step4_2019_1119.pdf');
export const QA = oficial(`International Council for Harmonisation. Q8, Q9 and Q10 questions and answers (R5) [Internet]. Ginebra: ICH; 2024 ${C}.`, 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Annex_1_Q8Q9Q10_QAs(R5)_1030.pdf');
export const OMS = oficial(`Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014 ${C}.`, 'https://www.who.int/publications/m/item/trs986-annex2');
export const R1160 = oficial(`Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los Manuales de Buenas Prácticas de Manufactura y las Guías de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016 ${C}.`, `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R1403 = oficial(`Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minprotección; 2007 ${C}.`, `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const D780 = oficial(`Presidencia de la República de Colombia. Decreto 780 de 2016, Único Reglamentario del Sector Salud y Protección Social [Internet]. Bogotá: Minsalud; 2016 ${C}.`, `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/decreto-780-unico-modificado-2016.pdf`);

// ISO: solo documentos públicos
export const ISO_USO = { cita: `International Organization for Standardization. ISO 9001:2026, how to use it [Internet]. Ginebra: ISO; 2026 ${C23}. Folleto público PUB100373. Disponible en:`, url: 'https://www.iso.org/files/live/sites/isoorg/files/store/en/PUB100373.pdf' };
export const ISO_PROCESOS = { cita: `International Organization for Standardization. The process approach in ISO 9001:2015 [Internet]. Ginebra: ISO; 2015 ${C23}. Documento público, hecho para la edición anterior. Disponible en:`, url: 'https://www.iso.org/iso/iso9001_2015_process_approach.pdf' };
export const ISO_ESTRUCTURA = { cita: `International Organization for Standardization. ISO/IEC harmonized structure with guidance for use [Internet]. Ginebra: ISO; 1 jul 2026 ${C23}. Apartado 9.3. Disponible en:`, url: 'https://www.iso.org/home.isoDocumentsDownload.do?t=2EVmNRpfMEK8NcTL_uoAJceDlxYmmqpQWNk3r1MeLNWCXk6i10vZ-R5FEjIK-UOe' };
export const ISO_INDICE = { cita: `Slovenski inštitut za standardizacijo. SIST EN ISO 9001:2026 [Internet]. Liubliana: SIST; 2026 ${C23}. Vista previa: índice. Disponible en:`, url: 'https://standards.iteh.ai/catalog/standards/sist/a94506d5-aeee-49d0-bc53-6157ec1a0d45/sist-en-iso-9001-2026' };
export const ISO_AUDITORES = { cita: `ISO y Foro Internacional de Acreditación, Grupo de Prácticas de Auditoría. Policy, objectives and management review [Internet]. Ginebra: ISO ${C23}. Disponible en:`, url: 'https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-PolicyObjectivesManagementReview.pdf' };

// PubMed. Los DOI están copiados de cada ficha.
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const FELLOWS = doi('Fellows M, Friedli T, Li Y, Maguire J, Rakala N, Ritz M, et al. Benchmarking the quality practices of global pharmaceutical manufacturing to advance supply chain resilience. AAPS J. 2022;24(6):111.', '10.1208/s12248-022-00761-7');
export const MAGUIRE = doi('Maguire J, Fisher A, Harouaka D, Rakala N, Lundi C, Yambot M, et al. Lessons from CDER’s Quality Management Maturity Pilot Programs. AAPS J. 2023;25(1):14.', '10.1208/s12248-022-00777-z');
export const AGKAVANAKI = doi('Agkavanaki AM, Lagiou A, Bourazani M. Quality indicators as tools for clinical governance in healthcare: a narrative review. Cureus. 2026;18(10):e118226.', '10.7759/cureus.118226');
export const MANNION = doi('Mannion R, Braithwaite J. Unintended consequences of performance measurement in healthcare: 20 salutary lessons from the English National Health Service. Intern Med J. 2012;42(5):569-74.', '10.1111/j.1445-5994.2012.02766.x');
export const MEDINA = doi('Medina C, Richmond FJ. Incentivizing quality in the manufacture of pharmaceuticals: industry views on quality metrics and ratings. Ther Innov Regul Sci. 2015;49(5):730-8.', '10.1177/2168479015589821');
export const BARLAS = { cita: 'Barlas S. Drug industry groups oppose FDA “quality metrics” plan: the agency wants to use manufacturing data to attack drug shortages. P T. 2017;42(7):446-72.', url: 'https://pubmed.ncbi.nlm.nih.gov/28674472/' };

// Artículos de donde salen imágenes o cifras
export const MAHMOOD = doi('Mahmood T, Rehman SU, Niamat A, Lee SJ, Park KR. Artificial intelligence-based quality control of pharmaceutical tablets: a visual dataset and benchmark for automated defect detection. Pharmaceutics. 2026;18(10):1287.', '10.3390/pharmaceutics18101287');
export const BAHLMANN = doi('Bahlmann L, Finke JH, Kwade A. Process characterisation of continuous ring layer wet granulation at small scale. Int J Pharm X. 2025;10:100454.', '10.1016/j.ijpx.2025.100454');
export const ACEVES = doi('Aceves-Gonzalez C, Caro-Rojas A, Rey-Galindo JA, Aristizabal-Ruiz L, Hernández-Cruz K. Estimating the impact of label design on reducing the risk of medication errors by applying HEART in drug administration. Eur J Clin Pharmacol. 2024;80(4):575-88.', '10.1007/s00228-024-03619-3');
export const NANDI = doi('Nandi U, Trivedi V, Ross SA, Douroumis D. Advances in twin-screw granulation processing. Pharmaceutics. 2021;13(5):624.', '10.3390/pharmaceutics13050624');
export const ALAGHAWANI = doi('Alaghawani NA, Mohamed A, Makhlouf A, Kerkeni H, Al Shaikh L, Alinier G, et al. Time-based tracking of temperature and humidity of emergency medical service rapid response vehicles in Qatar: a prospective observational study. BMC Emerg Med. 2025;25(1):98.', '10.1186/s12873-025-01255-3');
export const STREICH = doi('Streich S, Ladurner R, Grashorn SM, Liese J, Hirt B, Neckel PH. Exploring entry pathways of microorganisms into an anatomical dissection course. Sci Rep. 2025;15:43022.', '10.1038/s41598-025-30667-1');
export const SCHNOOR = doi('Schnoor J, Rogalski C, Frontini R, Engelmann N, Heyde CE. Case report of a medication error by look-alike packaging: a classic surrogate marker of an unsafe system. Patient Saf Surg. 2015;9:12.', '10.1186/s13037-014-0047-0');
export const ALFARSI = doi('Alfarsi A, Caillet C, Fawbert G, Lawrence S, Krüse J, McSweeney S, et al. Sounding out falsified medicines from genuine medicines using Broadband Acoustic Resonance Dissolution Spectroscopy (BARDS). Sci Rep. 2021;11:12643.', '10.1038/s41598-021-90323-2');
export const ZHANG = doi('Zhang M, Liu W, He L, Wang D. Unsupervised tablet defect detection method based on diffusion model. Sensors (Basel). 2025;25(17):5254.', '10.3390/s25175254');
export const KREISER = doi('Kreiser MJ, Wabel C, Wagner KG. Impact of vertical blender unit parameters on subsequent process parameters and tablet properties in a continuous direct compression line. Pharmaceutics. 2022;14(2):278.', '10.3390/pharmaceutics14020278');
export const TSOSIE = doi('Tsosie H, Thomas J, Strong J, Zavaliangos A. Surface preparation and its effect on sticking. Pharm Res. 2026;43(4):1319-35.', '10.1007/s11095-026-04052-0');
export const WEIR = doi('Weir MR. Intravascular injuries from intramuscular penicillin. Clin Pediatr (Phila). 1988;27(2):85-90.', '10.1177/000992288802700205');
