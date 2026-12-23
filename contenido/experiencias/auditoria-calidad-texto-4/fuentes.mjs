/**
 * Fuentes compartidas por las siete clases de la Unidad 4 de Auditoría de Calidad.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase.
 *
 * Leído en el texto oficial, completo en lo que se cita:
 *   Resolución 1160 de 2016: Anexo 1, numerales 1.2, 1.3, 2.1, 5, 7, 8, 15 y 16; Anexo 2, 4.10 y
 *     4.23 a 4.25; Anexo 3, criterios de calificación y capítulos 1, 7, 8, 15 y 16; Anexo 4,
 *     criterios y capítulo 6. Los artículos que modificó la Resolución 2190 de 2020 no se usan aquí.
 *     La Resolución 886 de 2019 está derogada y NO se cita;
 *   Resolución 3619 de 2013: Anexo técnico 1, numerales 1.3, 2.4, 2.5 y 4;
 *   Decreto 335 de 2022: artículo 6;
 *   Resolución 1403 de 2007: manual, numerales 3.2 y 3.6.1 del almacenamiento;
 *   OMS TRS 986 Anexo 2, secciones 1, 2 y 8; ICH Q10, secciones 2, 3.2 y 4;
 *   ICH Q9(R1), secciones 3 a 5, Anexo I y Anexo II.1 y II.2.
 *
 * ISO 19011:2026 (4.ª edición, mayo de 2026): es de pago y NO se leyó. iso.org no abre desde
 * aquí. Lo que se dice de ella sale de lo que muestra el buscador de su ficha y de su vista
 * previa pública. No se citan numerales ni se afirma qué dice por dentro. Las dos guías del
 * Auditing Practices Group son anteriores a esta edición y tampoco abrieron: se cita solo lo
 * que muestra de ellas el buscador.
 *
 * invima.gov.co no abrió: no se afirma nada que solo esté allí.
 *
 * Artículos: en texto completo se leyeron Lloyd 2015, Peerally 2017, Viegas 2017, Bizimana 2021, Mahmoud 2025
 * y Rodríguez-Rodríguez 2016. De los demás se leyó el resumen de PubMed y, cuando hay figura,
 * la figura y su leyenda.
 */
import { readFileSync } from 'node:fs';

const CITADO = '[citado 22 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;

// Normas colombianas
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R3619 = norma('Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos [Internet]. Bogotá: Minsalud; 2013', `${DIJ}/resolucion-3619-de-2013.pdf`);
export const D335 = norma('Presidencia de la República de Colombia. Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de buenas prácticas ante el INVIMA [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20335%20de%202022.pdf`);
export const R1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minprotección; 2007', `${DIJ}/Resoluci%C3%B3n_1403_de_2007.pdf`);

// Guías oficiales
export const OMS = norma('Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014', 'https://www.who.int/publications/m/item/trs986-annex2');
export const Q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008', 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf');
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf');

// ISO: solo lo que muestran sus páginas públicas
export const ISO19011 = norma('International Organization for Standardization. ISO 19011:2026, Guidelines for auditing management systems. 4.ª edición [Internet]. Ginebra: ISO; 2026', 'https://www.iso.org/obp/ui/#iso:std:iso:19011:ed-4:v1:en');
export const APG = norma('ISO, International Accreditation Forum. Auditing Practices Group: guidance on ISO 19011:2018 [Internet]. Ginebra: ISO; 2023', 'https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-ISO_19011_2018.pdf');
export const APGINFORME = norma('ISO, International Accreditation Forum. Auditing Practices Group: writing audit reports [Internet]. Ginebra: ISO; 2023', 'https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-AuditReports.pdf');

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const IVERS = doi('Ivers N, Yogasingam S, Lacroix M, Brown KA, Antony J, Soobiah C, et al. Audit and feedback: effects on professional practice. Cochrane Database Syst Rev. 2026;6(6):CD000259.', '10.1002/14651858.CD000259.pub5');
export const FLODGREN = doi('Flodgren G, Gonçalves-Bradley DC, Pomey MP. External inspection of compliance with standards for improved healthcare outcomes. Cochrane Database Syst Rev. 2016;12(12):CD008992.', '10.1002/14651858.CD008992.pub3');
export const LLOYD = doi('Lloyd J, Lydon P, Ouhichi R, Zaffran M. Reducing the loss of vaccines from accidental freezing in the cold chain: the experience of continuous temperature monitoring in Tunisia. Vaccine. 2015;33(7):902-7.', '10.1016/j.vaccine.2014.10.080');
export const RATHORE = doi('Rathore AS, Li Y, Chhabra H, Lohiya A. FDA warning letters: a retrospective analysis of letters issued to pharmaceutical companies from 2010-2020. J Pharm Innov. 2022:1-10.', '10.1007/s12247-022-09678-2');
export const TSOSIE = doi('Tsosie H, Thomas J, Strong J, Zavaliangos A. Surface preparation and its effect on sticking. Pharm Res. 2026;43(4):1319-35.', '10.1007/s11095-026-04052-0');
export const BREHAUT = doi('Brehaut JC, Colquhoun HL, Eva KW, Carroll K, Sales A, Michie S, et al. Practice feedback interventions: 15 suggestions for optimizing effectiveness. Ann Intern Med. 2016;164(6):435-41.', '10.7326/M15-2248');
export const BOYD = doi("Boyd A, Addicott R, Robertson R, Ross S, Walshe K. Are inspectors' assessments reliable? Ratings of NHS acute hospital trust services in England. J Health Serv Res Policy. 2017;22(1):28-36.", '10.1177/1355819616669736');
export const STOIMENOVA = doi('Stoimenova AH, Kirilov BJ, Gueorguiev SR, Petkova-Gueorguieva ES, Ognianov SG. Good Manufacturing Practice for medicinal products in Bulgaria: an analysis of regulatory inspection findings. Folia Med (Plovdiv). 2020;62(1):165-71.', '10.3897/folmed.62.e49802');
export const JAMEEL = doi('Jameel F, Alexeenko A, Bhambhani A, Sacha G, Zhu T, Tchessalov S, et al. Recommended best practices for lyophilization validation 2021 Part II: process qualification and continued process verification. AAPS PharmSciTech. 2021;22(8):266.', '10.1208/s12249-021-02107-6');
export const FELFELI = doi('Felfeli T, Lane NM, Mandelcorn ED. Guiding syringe selection for intravitreal injections: injectability and stability analysis of compounded pegcetacoplan (SYFOVRE) and the broader implications for high-viscosity ophthalmic therapies. Int J Retina Vitreous. 2026;12(1):63.', '10.1186/s40942-026-00832-3');
export const LARMENE = doi('Larmené-Beld KHM, Keers RN, Taxis K. A survey about label enhancement methods for parenteral medication in European hospital pharmacies. Eur J Clin Pharmacol. 2020;76(11):1567-71.', '10.1007/s00228-020-02916-x');
export const PEREZ = doi('Perez M, Décaudin B, Abou Chahla W, Nelken B, Storme L, Masse M, et al. Effectiveness of in-line filters to completely remove particulate contamination during a pediatric multidrug infusion protocol. Sci Rep. 2018;8(1):7714.', '10.1038/s41598-018-25602-6');
export const LANDIS = doi('Landis-Lewis Z, Flynn A, Janda A, Shah N. A scalable service to improve health care quality through precision audit and feedback: proposal for a randomized controlled trial. JMIR Res Protoc. 2022;11(5):e34990.', '10.2196/34990');
export const FOSTER = doi('Foster M, Presseau J, Podolsky E, McIntyre L, Papoulias M, Brehaut JC. How well do critical care audit and feedback interventions adhere to best practice? Development and application of the REFLECT-52 evaluation tool. Implement Sci. 2021;16(1):81.', '10.1186/s13012-021-01145-9');
export const BIZIMANA = doi('Bizimana T, Hagen N, Gnegel G, Kayumba PC, Heide L. Quality of oxytocin and misoprostol in health facilities of Rwanda. PLoS One. 2021;16(1):e0245054.', '10.1371/journal.pone.0245054');
export const PEERALLY = doi('Peerally MF, Carr S, Waring J, Dixon-Woods M. The problem with root cause analysis. BMJ Qual Saf. 2017;26(5):417-22.', '10.1136/bmjqs-2016-005511');
export const CARD = doi("Card AJ. The problem with '5 whys'. BMJ Qual Saf. 2017;26(8):671-7.", '10.1136/bmjqs-2016-005849');
export const HIBBERT = doi('Hibbert PD, Thomas MJW, Deakin A, Runciman WB, Braithwaite J, Lomax S, et al. Are root cause analyses recommendations effective and sustainable? An observational study. Int J Qual Health Care. 2018;30(2):124-31.', '10.1093/intqhc/mzx181');
export const ZERILLO = doi('Zerillo JA, Tardiff SA, Flood D, Sokol-Hessner L, Weiss A. Putting the "action" in RCA2: an analysis of intervention strength after adverse events. Jt Comm J Qual Patient Saf. 2024;50(7):492-9.', '10.1016/j.jcjq.2024.03.012');
export const MARTIN = doi('Martin-Delgado J, Martínez-García A, Aranaz JM, Valencia-Martín JL, Mira JJ. How much of root cause analysis translates into improved patient safety: a systematic review. Med Princ Pract. 2020;29(6):524-31.', '10.1159/000508677');
export const SHAH = doi('Shah F, Falconer EA, Cimiotti JP. Does root cause analysis improve patient safety? A systematic review at the Department of Veterans Affairs. Qual Manag Health Care. 2022;31(4):231-41.', '10.1097/QMH.0000000000000344');
export const MONICOD = doi('Rodríguez-Rodríguez JC, Quesada-Arencibia A, Moreno-Díaz R, García CR. A character segmentation proposal for high-speed visual monitoring of expiration codes on beverage cans. Sensors (Basel). 2016;16(4):527.', '10.3390/s16040527');
export const MAHMOUD = doi("Mahmoud HD, Kent SC, Ibrahim FE, Mohamed N, Abdulahi FA, O'Neal MN, et al. Optimising neonatal bubble continuous positive airway pressure: a Somaliland quality initiative. Afr J Prim Health Care Fam Med. 2025;17(1):e1-14.", '10.4102/phcfm.v17i1.4742');
export const VIEGAS = doi("Viegas SO, Azam K, Madeira C, Aguiar C, Dolores C, Mandlaze AP, et al. Mozambique's journey toward accreditation of the National Tuberculosis Reference Laboratory. Afr J Lab Med. 2017;6(2):491.", '10.4102/ajlm.v6i2.491');

// Imágenes de revista: el crédito sale de imagenes.json, que escribe scripts/imagenes-revista.py
const IMAGENES = JSON.parse(readFileSync(new URL('./imagenes.json', import.meta.url), 'utf8'));
export const revista = (nombre, despuesDe, alt, pie, cambios = '') => {
  const src = `/img/clases/${nombre}.webp`;
  const { ancho, alto, credito } = IMAGENES[src];
  return { tipo: 'revista', despuesDe, src, ancho, alto, alt, pie, credito: { ...credito, cambios } };
};
