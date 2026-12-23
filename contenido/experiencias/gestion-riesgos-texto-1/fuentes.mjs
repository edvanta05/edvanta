/**
 * Fuentes compartidas por las seis clases de la Unidad 1 de Gestión de Riesgos.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase,
 * porque la referencia siempre lo lleva (docs/FUENTES-ESCUELA-DE-CALIDAD.md).
 *
 * Leído completo: ICH Q9(R1), con las correcciones de enero de 2025; OMS TRS 981,
 *   Anexo 2; Resolución 2190 de 2020; Decreto 335 de 2022, en lo que se cita.
 * Leído en lo que se cita: ICH Q8(R2), partes I y II; ICH Q10, secciones 1 a 3 y anexos;
 *   preguntas y respuestas Q8, Q9 y Q10 (R5); OMS TRS 986, Anexo 2, sección 1;
 *   Resolución 1229 de 2013, arts. 1 a 13 y 34; Resolución 1403 de 2007, sistema de gestión.
 *
 * Resolución 1160 de 2016: se buscaron en TODO el texto «riesgo», «gestión de riesgos»,
 *   «administración del riesgo» e «ICH». Nombra el riesgo en puntos concretos, pero no usa
 *   la expresión «gestión de riesgos» ni pide un sistema de gestión de riesgos como tal.
 *   El PDF es un escaneo con reconocimiento de texto: puede tener letras mal leídas.
 *
 * Resolución 886 de 2019: derogada por el artículo 4 de la 2190 de 2020. No se cita como vigente.
 *
 * ISO 31000: es de pago y NO se leyó. Del buscador salen los hechos públicos: la edición
 *   vigente es la de 2018 y la tercera está en elaboración. La ficha de ISO la
 *   muestra como borrador de comité; otra lista la pone en consulta pública desde noviembre de
 *   2026. No se pudo confirmar en iso.org, que no abre desde aquí: la clase solo dice «borrador».
 *   No se citan numerales ni se afirma qué dice por dentro.
 *
 * invima.gov.co no abrió: no se afirma nada que solo esté allí.
 */
const CITADO = '[citado 23 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;
const ICH = 'https://database.ich.org/sites/default/files';

// Normas colombianas
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R2190 = norma('Ministerio de Salud y Protección Social. Resolución 2190 de 2020, por la cual se modifica la Resolución 1160 de 2016 [Internet]. Bogotá: Minsalud; 2020', `${DIJ}/resolucion-2190-de-2020.pdf`);
export const R1229 = norma('Ministerio de Salud y Protección Social. Resolución 1229 de 2013, por la cual se establece el modelo de inspección, vigilancia y control sanitario para los productos de uso y consumo humano [Internet]. Bogotá: Minsalud; 2013', `${DIJ}/resolucion-1229-de-2013.pdf`);
export const R1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minprotección; 2007', `${DIJ}/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const R2334 = norma('Ministerio de Salud y Protección Social. Resolución 2334 de 2023, por la cual se determina la permanencia de reglamentos técnicos [Internet]. Bogotá: Minsalud; 2023', `${DIJ}/resolucion_no_2334_de_2023.pdf`);
export const D335 = norma('Presidencia de la República de Colombia. Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de buenas prácticas ante el INVIMA [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20335%20de%202022.pdf`);

// Guías oficiales
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', `${ICH}/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf`);
export const Q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008', `${ICH}/Q10%20Guideline.pdf`);
export const Q8 = norma('International Council for Harmonisation. ICH Q8(R2): Pharmaceutical development [Internet]. Ginebra: ICH; 2009', `${ICH}/Q8%28R2%29%20Guideline.pdf`);
export const QA = norma('International Council for Harmonisation. ICH Q8, Q9 and Q10: Questions and answers (R5) [Internet]. Ginebra: ICH; 2024', `${ICH}/ICH_Q9(R1)_Annex_1_Q8Q9Q10_QAs(R5)_1030.pdf`);
export const TRS981 = norma('Organización Mundial de la Salud. WHO guidelines on quality risk management. Serie de Informes Técnicos 981, Anexo 2 [Internet]. Ginebra: OMS; 2013', 'https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs981-annex2-who-quality-risk-management.pdf');
export const TRS986 = norma('Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014', 'https://www.who.int/publications/m/item/trs986-annex2');

// ISO: solo páginas públicas
export const ISO31000 = norma('International Organization for Standardization. ISO 31000:2018, Risk management: guidelines. 2.ª edición [Internet]. Ginebra: ISO; 2018', 'https://www.iso.org/standard/65694.html');
export const ISO31000B = norma('International Organization for Standardization. ISO 31000, Risk management: ficha del proyecto de la 3.ª edición [Internet]. Ginebra: ISO; 2026', 'https://www.iso.org/standard/88574.html');

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const IZUTSU = doi('Izutsu KI, Ando D, Morita T, Abe Y, Yoshida H. Generic drug shortage in Japan: GMP noncompliance and associated quality issues. J Pharm Sci. 2023;112(7):1763-71.', '10.1016/j.xphs.2023.03.006');
export const SPOERK = doi('Spoerk M, Koutsamanis I, Matić J, Eder S, Patricia Alva Zúñiga C, Poms J, et al. Novel cleaning-in-place strategies for pharmaceutical hot melt extrusion. Pharmaceutics. 2020;12(6):588.', '10.3390/pharmaceutics12060588');
export const PEREZ = doi('Perez P, Bush TR, Hong HG, Pan W, Miller L, Bix L. Reducing levels of medical device contamination through package redesign and opening technique. PLoS One. 2018;13(11):e0206892.', '10.1371/journal.pone.0206892');
export const BLOSSOM = doi('Blossom DB, Kallen AJ, Patel PR, Elward A, Robinson L, Gao G, et al. Outbreak of adverse reactions associated with contaminated heparin. N Engl J Med. 2008;359(25):2674-84.', '10.1056/NEJMoa0806450');
export const ABELN = doi('Abeln K, Cox K, Haggerty L, Privitera MB. Acceptability of multiparticulate dosing using Sympfiny® delivery system with children (age 1-12). Pharmaceutics. 2022;14(11):2524.', '10.3390/pharmaceutics14112524');
export const JAKUBOWSKA = doi('Jakubowska E, Ciepluch N. Blend segregation in tablets manufacturing and its effect on drug content uniformity: a review. Pharmaceutics. 2021;13(11):1909.', '10.3390/pharmaceutics13111909');
export const GILLINGS = doi('Gillings N, Hjelstuen O, Behe M, Decristoforo C, Elsinga PH, Ferrari V, et al. EANM guideline on quality risk management for radiopharmaceuticals. Eur J Nucl Med Mol Imaging. 2022;49(10):3353-64.', '10.1007/s00259-022-05738-4');
export const HOLLA = doi('Hollá K, Kuricová A, Kočkár S, Prievozník P, Dostál F. Risk assessment industry driven approach in occupational health and safety. Front Public Health. 2024;12:1381879.', '10.3389/fpubh.2024.1381879');
export const SEET = doi('Seet WT, Mat Afandi MA, Ishak MF, Hassan MNF, Ahmat N, Ng MH, et al. Quality management overview for the production of a tissue-engineered human skin substitute in Malaysia. Stem Cell Res Ther. 2023;14(1):298.', '10.1186/s13287-023-03536-9');
export const MOISSL = doi('Moissl-Eichinger C, Auerbach AK, Probst AJ, Mahnert A, Tom L, Piceno Y, et al. Quo vadis? Microbial profiling revealed strong effects of cleanroom maintenance and routes of contamination in indoor environments. Sci Rep. 2015;5:9156.', '10.1038/srep09156');
export const SHEBL09 = doi('Shebl NA, Franklin BD, Barber N. Is failure mode and effect analysis reliable? J Patient Saf. 2009;5(2):86-94.', '10.1097/PTS.0b013e3181a6f040');
export const SHEBL12 = doi('Shebl NA, Franklin BD, Barber N. Failure mode and effects analysis outputs: are they valid? BMC Health Serv Res. 2012;12:150.', '10.1186/1472-6963-12-150');
export const SHUKAR = doi('Shukar S, Zahoor F, Hayat K, Saeed A, Gillani AH, Omer S, et al. Drug shortage: causes, impact, and mitigation strategies. Front Pharmacol. 2021;12:693426.', '10.3389/fphar.2021.693426');
export const KIM = doi('Kim JE, Park YJ. QbD consideration for developing a double-layered tablet into a single-layered tablet with telmisartan and amlodipine. Pharmaceutics. 2022;14(2):377.', '10.3390/pharmaceutics14020377');
export const MATEUS = doi('Mateus D, Marto J, Trindade P, Gonçalves H, Salgado A, Machado P, et al. Improved morphine-loaded hydrogels for wound-related pain relief. Pharmaceutics. 2019;11(2):76.', '10.3390/pharmaceutics11020076');
export const LALIC = doi('Lalić-Popović M, Švonja Parezanović G, Todorović N, Zeković Z, Pavlić B, Milošević N, et al. The effect of humidity on the dissolution kinetics and tablet properties of immediate-release tablet formulation containing lamotrigine. Pharmaceutics. 2022;14(10):2096.', '10.3390/pharmaceutics14102096');
