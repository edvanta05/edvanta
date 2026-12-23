/**
 * Fuentes compartidas por las ocho clases de la Unidad 3 de Gestión de Riesgos.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase,
 * porque la referencia siempre lo lleva (docs/FUENTES-ESCUELA-DE-CALIDAD.md).
 *
 * Leído completo: ICH Q9(R1), con las correcciones de enero de 2025, y OMS TRS 981, Anexo 2.
 * Leído en lo que se cita: Resolución 1160 de 2016, Anexos 1 y 2.
 *
 * Artículos leídos completos: Shebl 2012, Ofek, Madi (introducción, defectos y conclusiones),
 *   Aydin, Joo, Vatanpour, Ma, Abecassis y Wong.
 * Solo resumen: Dean Franklin, Salim, Dolan, Paksu, Menshawey, Hfaiedh, Redmayne, Cox, Lane,
 *   Ong, Ditter, Tamaki, van der Galiën y Ziegler.
 *
 * IEC 60812, 61025, 61882 y 31010: son de pago y NO se leyeron. De la tienda de la IEC salen
 *   los hechos públicos: 60812 va por la tercera edición, de 2018; 61025 por la segunda, de 2006,
 *   con otra en preparación; 31010 por la segunda, de 2019. Lo demás que se dice de ellas lo dice ICH Q9. Sin numerales.
 * OMS TRS 908, Anexo 7 (HACCP): no abrió desde aquí. Los siete pasos se citan por ICH Q9.
 * invima.gov.co no abrió: no se afirma nada que solo esté allí.
 */
const CITADO = '[citado 23 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });

// Norma colombiana
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', 'https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf');

// Guías oficiales
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf');
export const TRS981 = norma('Organización Mundial de la Salud. WHO guidelines on quality risk management. Serie de Informes Técnicos 981, Anexo 2 [Internet]. Ginebra: OMS; 2013', 'https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs981-annex2-who-quality-risk-management.pdf');

// IEC: solo la página pública de la tienda
export const IEC60812 = norma('International Electrotechnical Commission. IEC 60812:2018, Failure modes and effects analysis (FMEA and FMECA). 3.ª edición [Internet]. Ginebra: IEC; 2018', 'https://webstore.iec.ch/en/publication/26359');
export const IEC61025 = norma('International Electrotechnical Commission. IEC 61025:2006, Fault tree analysis (FTA). 2.ª edición [Internet]. Ginebra: IEC; 2006', 'https://webstore.iec.ch/publication/4311');
export const IEC31010 = norma('International Electrotechnical Commission. IEC 31010:2019, Risk management. Risk assessment techniques. 2.ª edición [Internet]. Ginebra: IEC; 2019', 'https://webstore.iec.ch/en/publication/59809');

// AMEF y sus límites
export const SHEBL = doi('Shebl NA, Franklin BD, Barber N. Failure mode and effects analysis outputs: are they valid? BMC Health Serv Res. 2012;12:150.', '10.1186/1472-6963-12-150');
export const FRANKLIN = doi('Dean Franklin B, Shebl NA, Barber N. Failure mode and effects analysis: too little for too much? BMJ Qual Saf. 2012;21(7):607-11.', '10.1136/bmjqs-2011-000723');
export const OFEK = doi('Ofek F, Magnezi R, Kurzweil Y, Gazit I, Berkovitch S, Tal O. Introducing a change in hospital policy using FMEA methodology as a tool to reduce patient hazards. Isr J Health Policy Res. 2016;5:30.', '10.1186/s13584-016-0090-7');
export const SALIM = doi('Salim B, Bouchra O, Moussa B, Naima M, Manal R, Ghita EB, et al. Combined FMEA and cause-effect analysis method for risk assessment of failures impacting hemodialysis water quality. Ther Apher Dial. 2026.', '10.1002/1744-9987.70200');

// Tabletas que se abren en capas (clase 14)
export const MADI = doi('Madi C, Bertels J, Mazel V. Tablet lamination due to air entrapment: new results on the impact of compression cycle. Int J Pharm X. 2026;12:100730.', '10.1016/j.ijpx.2026.100730');

// Aerosol nasal y análisis preliminar (clase 15)
export const HFAIEDH = doi('Hfaiedh N, Kabiche S, Delescluse C, Balde IB, Merlin S, Carret S, et al. Performing a preliminary hazard analysis applied to administration of injectable drugs to infants. J Eval Clin Pract. 2017;23(4):875-81.', '10.1111/jep.12748');
export const PAKSU = { cita: 'Paksu MŞ, Paksu Ş, Akkuş T, Baysal K. One drop can be beneficial, one swig can be deadly: tetrahydrozoline intoxication. Turk J Pediatr. 2012;54(6):658-60.', url: 'https://pubmed.ncbi.nlm.nih.gov/23692795/' };
export const DOLAN = doi('Dolan SA, Dowell E, LiPuma JJ, Valdez S, Chan K, James JF. An outbreak of Burkholderia cepacia complex associated with intrinsically contaminated nasal spray. Infect Control Hosp Epidemiol. 2011;32(8):804-10.', '10.1086/660876');
export const AYDIN = doi('Aydin E, Hizal E, Akkuzu B, Azap O. Risk of contamination of nasal sprays in otolaryngologic practice. BMC Ear Nose Throat Disord. 2007;7:2.', '10.1186/1472-6815-7-2');
export const STINSON = doi('Stinson RJ, Sadofsky LR. Part 1 - imidazolines and the changing face of nasal decongestants. Front Pharmacol. 2025;16:1655252.', '10.3389/fphar.2025.1655252');
export const MENSHAWEY = doi('Menshawey E, Menshawey R. More than meets the eye: a scoping review on the non-medical uses of THZ eye drops. Forensic Sci Med Pathol. 2024;20(2):569-78.', '10.1007/s12024-023-00680-9');

// Matrices, ranking y humedad (clase 16)
export const MA = doi('Ma AP, Robertson SG, Glass BD. Telmisartan tablets repackaged into dose administration aids: physicochemical stability under tropical conditions. Pharmaceutics. 2022;14(8):1667.', '10.3390/pharmaceutics14081667');
export const REDMAYNE = doi('Redmayne N, Robertson S, Kockler J, Llewelyn V, Haywood A, Glass B. Repackaged sodium valproate tablets: meeting quality and adherence to ensure seizure control. Seizure. 2015;31:108-11.', '10.1016/j.seizure.2015.07.007');
export const COX = doi("Cox LA Jr. What's wrong with risk matrices? Risk Anal. 2008;28(2):497-512.", '10.1111/j.1539-6924.2008.01030.x');
export const VATANPOUR = doi('Vatanpour S, Hrudey SE, Dinu I. Can public health risk assessment using risk matrices be misleading? Int J Environ Res Public Health. 2015;12(8):9575-88.', '10.3390/ijerph120809575');
export const LANE = doi('Lane K, Hrudey SE. A critical review of risk matrices used in water safety planning: improving risk matrix construction. J Water Health. 2023;21(12):1795-811.', '10.2166/wh.2023.129');

// Vidrio en ampolletas (clase 17)
export const JOO = doi('Joo GE, Sohng KY, Park MY. The effect of different methods of intravenous injection on glass particle contamination from ampules. Springerplus. 2016;5:15.', '10.1186/s40064-015-1632-0');
export const DITTER = doi('Ditter D, Mahler HC, Gohlke L, Nieto A, Roehl H, Huwyler J, et al. Impact of vial washing and depyrogenation on surface properties and delamination risk of glass vials. Pharm Res. 2018;35(7):146.', '10.1007/s11095-018-2421-6');

// Árbol de fallas y blísteres parecidos (clase 18)
export const ABECASSIS = doi('Abecassis ZA, McElroy LM, Patel RM, Khorzad R, Carroll C, Mehrotra S. Applying fault tree analysis to the prevention of wrong-site surgery. J Surg Res. 2015;193(1):88-94.', '10.1016/j.jss.2014.08.062');
export const ONG = doi('Ong MS, Coiera E. Safety through redundancy: a case study of in-hospital patient transfers. Qual Saf Health Care. 2010;19(5):e32.', '10.1136/qshc.2009.035972');
export const TAMAKI = doi('Tamaki H, Satoh H, Hori S, Sawada Y. [Questionnaire survey for pharmacists to identify factors associated with confusion errors involving similar-appearing press-through package (blister pack)]. Yakugaku Zasshi. 2018;138(10):1305-12.', '10.1248/yakushi.18-00021');

// Contaminación y HACCP (clase 19)
export const WONG = doi('Wong SCY, Wong SC, Chen JHK, Poon RWS, Hung DLL, Chiu KHY, et al. Polyclonal Burkholderia cepacia complex outbreak in peritoneal dialysis patients caused by contaminated aqueous chlorhexidine. Emerg Infect Dis. 2020;26(9):1987-97.', '10.3201/eid2609.191746');
export const GALIEN = doi('van der Galiën R, Langen AL, Jacobs LJM, Hagen B, Flahive K, Chatterjee SD, et al. Setup of a contamination control strategy using the hazard analysis critical control point (HACCP) methodology. PDA J Pharm Sci Technol. 2023;77(4):317-28.', '10.5731/pdajpst.2022.012783');
export const ZIEGLER = doi('Ziegler I, Borbély-Jakab J, Sugó L, Kovács RJ. Revision of viable environmental monitoring in a development pilot plant based on quality risk assessment: a case study. PDA J Pharm Sci Technol. 2017;71(3):234-44.', '10.5731/pdajpst.2016.007096');
