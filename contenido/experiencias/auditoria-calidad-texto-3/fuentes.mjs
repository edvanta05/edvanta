/**
 * Fuentes compartidas por las ocho clases de la Unidad 3 de Auditoría de Calidad.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase.
 *
 * Leído en el texto oficial, completo en lo que se cita:
 *   Resolución 1160 de 2016: arts. 2, 5 y 6; Anexo 1, numerales 7, 8, 11.4, 11.6, 11.8,
 *     14 a 17 en lo citado; Anexo 3 (guía de inspección), capítulos 7, 8, 11, 14, 15 y 16.
 *     La numeración de la guía NO coincide con la del manual: se cita cada una aparte.
 *   Resolución 3619 de 2013: Anexo 1, numeral 2.4.
 *   Decreto 335 de 2022: artículo 13.
 *   OMS TRS 986 Anexo 2, secciones 7 y 8; ICH Q10, numeral 2.7; ICH Q9(R1), Anexo II.
 *
 * ISO 19011:2026 e ISO/IEC TS 17012:2024: son de pago y NO se leyeron. iso.org no abre desde
 * aquí: lo que se dice de ellas sale de lo que muestra el buscador de su vista previa pública
 * (prólogo, términos e índice). No se citan numerales.
 *
 * invima.gov.co no abrió: no se afirma nada que solo esté allí.
 *
 * Artículos leídos completos: MBAH, IRUNGU, CASAROTO, POTTIER, BORGONJE, THIELMANN, NEWTON, ARMAN,
 *   SASAI, SARA, GRANDAL y SKUROWSKI. Leídos por apartados: NAHOULI (método, resultados y límites),
 *   HABTU (resumen y observaciones citadas) y TSOSIE (materiales).
 * Leído por apartados: SAKUDA (observación y consulta de autenticidad de las muestras).
 * Solo el resumen de PubMed: HUNKA.
 */
const CITADO = '[citado 23 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;

// Normas colombianas
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R2190 = norma('Ministerio de Salud y Protección Social. Resolución 2190 de 2020, por la cual se modifica la Resolución 1160 de 2016 [Internet]. Bogotá: Minsalud; 2020', `${DIJ}/resolucion-2190-de-2020.pdf`);
export const R3619 = norma('Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos [Internet]. Bogotá: Minsalud; 2013', `${DIJ}/resolucion-3619-de-2013.pdf`);
export const D335 = norma('Presidencia de la República de Colombia. Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de buenas prácticas ante el INVIMA [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20335%20de%202022.pdf`);

// Guías oficiales
export const OMS = norma('Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014', 'https://www.who.int/publications/m/item/trs986-annex2');
export const Q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008', 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf');
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf');

// ISO: solo páginas públicas
export const ISO19011 = norma('International Organization for Standardization. ISO 19011:2026, Guidelines for auditing management systems. 4.ª edición [Internet]. Ginebra: ISO; 2026', 'https://www.iso.org/obp/ui/#iso:std:iso:19011:ed-4:v1:en');
export const TS17012 = norma('International Organization for Standardization, International Electrotechnical Commission. ISO/IEC TS 17012:2024, Conformity assessment. Guidelines for the use of remote auditing methods in auditing management systems [Internet]. Ginebra: ISO; 2024', 'https://www.iso.org/standard/84718.html');

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const MBAH = doi('Mbah H, Ojo E, Ameh J, Musuluma H, Negedu-Momoh OR, Jegede F, et al. Piloting laboratory quality system management in six health facilities in Nigeria. PLoS One. 2014;9(12):e116185.', '10.1371/journal.pone.0116185');
export const HABTU = doi('Habtu TA, Obstfelder AU, Myhre J, Andfossen NB. Navigating safety in practice: a qualitative study of how health care personnel organize medication management in Norwegian home care services. BMC Health Serv Res. 2026;26(1):953.', '10.1186/s12913-026-14761-2');
export const GRANDAL = doi('Grandal-Gonzalez D, Bendicho-Lavilla C, Diaz-Torres E, Sanin-Fontela R, Couce ML, de Castro-López MJ, et al. On-demand hospital manufacturing of baclofen lozenges using pharmaceutical 3D printing. Pharm Res. 2026;43(9):3411-25.', '10.1007/s11095-026-04164-7');
export const BORGONJE = doi('Borgonje PE, Wibier L, Noordman P, Woerdenbag HJ, Gareb B. The development and implementation of airflow visualization studies ("smoke" studies) as a training tool in aseptic hospital compounding facilities. Pharmacy (Basel). 2022;10(5):101.', '10.3390/pharmacy10050101');
export const STRANZINGER = doi('Stranzinger S, Faulhammer E, Li J, Dong R, Zeitler JA, Biserni S, et al. Predicting capsule fill weight from in-situ powder density measurements using terahertz reflection technology. Int J Pharm X. 2019;1:100004.', '10.1016/j.ijpx.2018.100004');
export const IRUNGU = doi('Irungu BN, Koech LC, Ondicho JM, Keter LK. Quality assessment of selected co-trimoxazole suspension brands marketed in Nairobi County, Kenya. PLoS One. 2021;16(9):e0257625.', '10.1371/journal.pone.0257625');
export const SAKUDA = doi('Sakuda M, Yoshida N, Takaoka T, Sanada T, Rahman MS, Tanimoto T, et al. Substandard and falsified medicines in Myanmar. Pharmacy (Basel). 2020;8(1):45.', '10.3390/pharmacy8010045');
export const SANDLER = doi('Sandler Topelius N, Shokraneh F, Bahman M, Lahtinen J, Hassinen N, Airaksinen S, et al. Automated non-sterile pharmacy compounding: a multi-site study in European hospital and community pharmacies with pediatric immediate release propranolol hydrochloride tablets. Pharmaceutics. 2024;16(5):678.', '10.3390/pharmaceutics16050678');
export const CASAROTO = doi('Casaroto E, Generoso JR, Serpa Neto A, Prado M, Gagliardi GM, de Menezes FG, et al. Comparing human to electronic observers to monitor hand hygiene compliance in an intensive care unit. Antimicrob Steward Healthc Epidemiol. 2022;2(1):e161.', '10.1017/ash.2022.303');
export const POTTIER = doi('Pottier F, Groizard C, Briche G, Haraczaj N, Garnier M, Loones V, et al. Personal protective equipment and doffing procedures in out-of-hospital practice: assessment with a contamination simulation. Int J Emerg Med. 2021;14(1):35.', '10.1186/s12245-021-00362-9');
export const NAHOULI = doi("Nahouli Z, Dando CJ, Mackenzie JM, Aresti A. Rapport building and witness memory: actions may 'speak' louder than words. PLoS One. 2021;16(8):e0256084.", '10.1371/journal.pone.0256084');
export const NEWTON = doi('Newton PN, Lee SJ, Goodman C, Fernández FM, Yeung S, Phanouvong S, et al. Guidelines for field surveys of the quality of medicines: a proposal. PLoS Med. 2009;6(3):e52.', '10.1371/journal.pmed.1000052');
export const THIELMANN = doi('Thielmann A, Puth MT, Kersting C, Porz J, Weltermann B. Vaccine cold chain in general practices: a prospective study in 75 refrigerators (Keep Cool study). PLoS One. 2019;14(11):e0224972.', '10.1371/journal.pone.0224972');
export const SHAMMOUT = doi('Shammout H, Hopp B, Smausz T, Bohus J, Jójárt-Laczkovich O, Cseh M, et al. Laser-based QR code marking on double film-coated tablets: balancing marking efficiency and tablet integrity. A step toward safer medicines. Pharmaceutics. 2026;18(1):73.', '10.3390/pharmaceutics18010073');
export const ARMAN = doi('Arman BY, Legge I, Walsby-Tickle J, Bharucha T, Gabel J, Gnegel G, et al. Rapid screening of ethylene glycol and diethylene glycol in raw materials and medicinal syrups using low-cost field deployable assays. Sci Rep. 2025;15(1):39737.', '10.1038/s41598-025-26670-1');
export const TSOSIE = doi('Tsosie H, Thomas J, Strong J, Zavaliangos A. Surface preparation and its effect on sticking. Pharm Res. 2026;43(4):1319-35.', '10.1007/s11095-026-04052-0');
export const SASAI = doi('Sasai M, Okamoto M, Tanigawa S, Okada S, Sugiyama D, Myoui A. Remote audit practice for inspection of structural and equipment standards for cell processing facilities under the act on the safety of regenerative medicine in Japan. Regen Ther. 2024;25:85-91.', '10.1016/j.reth.2023.12.001');
export const SARA = doi('Sara G, Todde G, Caria M. Assessment of video see-through smart glasses for augmented reality to support technicians during milking machine maintenance. Sci Rep. 2022;12(1):15729.', '10.1038/s41598-022-20154-2');
export const SKUROWSKI = doi('Skurowski P, Nurzyńska K, Pawlyta M, Cyran KA. Performance of QR code detectors near Nyquist limits. Sensors (Basel). 2022;22(19):7230.', '10.3390/s22197230');
export const HUNKA = doi('Hunka AD, Vanacore E, Medin I, Gjona E, Kautto AH. Official control in slaughter and game handling: expectations and prerequisites for implementation of remote meat inspection in Sweden. J Food Prot. 2024;87(1):100196.', '10.1016/j.jfp.2023.100196');
