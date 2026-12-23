/**
 * Fuentes compartidas por las seis clases de la Unidad 1 de Auditoría de Calidad.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase,
 * porque la referencia siempre lo lleva (docs/FUENTES-ESCUELA-DE-CALIDAD.md).
 *
 * Leído en el texto oficial, completo en lo que se cita:
 *   Resolución 1160 de 2016: arts. 1 a 11, Anexo 1 numerales 1, 2, 7, 8, 9, 14 a 16
 *     y Anexo 3 numerales 1, 7, 8, 9 y 14;
 *   Resolución 2190 de 2020 (modifica los arts. 5, 6 y 10 de la 1160 y deroga la 886
 *     de 2019, que por eso NO se cita como vigente);
 *   Resolución 3619 de 2013: articulado, Anexo 1 numerales 1 a 4 y 9, y su guía;
 *   Resolución 662 de 2022 y Resolución 2334 de 2023 (permanencia de los reglamentos);
 *   Decreto 335 de 2022; Decreto 677 de 1995, Título VIII; Ley 9 de 1979, arts. 575 a 582;
 *   Decreto 780 de 2016, artículos 2.5.3.10.1 a 2.5.3.10.28; Resolución 1403 de 2007:
 *     articulado y las partes citadas del manual; Resolución 2955 de 2007;
 *   OMS TRS 986 Anexo 2, secciones 1, 7, 8 y 15; ICH Q10; ICH Q9(R1), Anexo II.
 *
 * ISO 19011:2026: es de pago y NO se leyó. iso.org no abre desde aquí: lo que se dice de
 * ella sale de lo que muestra el buscador de su ficha, de su vista previa pública
 * (términos e índice) y de una guía de la propia ISO con el IAF sobre la edición 2018.
 * No se citan numerales ni se afirma qué dice la norma dentro de cada principio.
 *
 * invima.gov.co no abrió: no se afirma nada que solo esté allí.
 */
const CITADO = '[citado 22 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;

// Normas colombianas
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R2190 = norma('Ministerio de Salud y Protección Social. Resolución 2190 de 2020, por la cual se modifica la Resolución 1160 de 2016 [Internet]. Bogotá: Minsalud; 2020', `${DIJ}/resolucion-2190-de-2020.pdf`);
export const R3619 = norma('Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos [Internet]. Bogotá: Minsalud; 2013', `${DIJ}/resolucion-3619-de-2013.pdf`);
export const R662 = norma('Ministerio de Salud y Protección Social. Resolución 662 de 2022, por la cual se modifica el artículo 3 de la Resolución 3619 de 2013 [Internet]. Bogotá: Minsalud; 2022', `${DIJ}/resolucion-662-de-2022.pdf`);
export const R2334 = norma('Ministerio de Salud y Protección Social. Resolución 2334 de 2023, por la cual se determina la permanencia de reglamentos técnicos [Internet]. Bogotá: Minsalud; 2023', `${DIJ}/resolucion_no_2334_de_2023.pdf`);
export const D335 = norma('Presidencia de la República de Colombia. Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de buenas prácticas ante el INVIMA [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20335%20de%202022.pdf`);
export const D677 = norma('Presidencia de la República de Colombia. Decreto 677 de 1995, por el cual se reglamenta el régimen de registros y licencias, el control de calidad y la vigilancia sanitaria de medicamentos [Internet]. Bogotá: Minsalud; 1995', `${MS}/Normatividad_Nuevo/DECRETO%200677%20DE%201995.pdf`);
export const LEY9 = norma('Congreso de la República de Colombia. Ley 9 de 1979, por la cual se dictan medidas sanitarias [Internet]. Bogotá: Minsalud; 1979', `${MS}/Normatividad_Nuevo/LEY%200009%20DE%201979.pdf`);
export const D780 = norma('Presidencia de la República de Colombia. Decreto 780 de 2016, Único Reglamentario del Sector Salud y Protección Social [Internet]. Bogotá: Minsalud; 2016', `${DIJ}/decreto-780-unico-modificado-2016.pdf`);
export const R1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minprotección; 2007', `${DIJ}/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const R2955 = norma('Ministerio de la Protección Social. Resolución 2955 de 2007, por la cual se modifican algunos numerales del manual adoptado por la Resolución 1403 de 2007 [Internet]. Bogotá: Minprotección; 2007', `${DIJ}/Resoluci%C3%B3n_2955_de_2007.pdf`);
export const CONCEPTO = norma('Ministerio de Salud y Protección Social. Concepto jurídico 201611602113111 de 2016, sobre la vigencia del Decreto 2200 de 2005 y la Resolución 1403 de 2007 [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Concepto%20Jur%C3%ADdico%20201611602113111%20de%202016.pdf`);
export const EXPOST677 = norma('Ministerio de Salud y Protección Social, INVIMA. Evaluaciones ex post. Decreto 677 de 1995. Reporte final de evaluación [Internet]. Bogotá: Minsalud; 2021', `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/VS/MET/fortalecimiento-gobernanza-regulatoria-colombia-evaluaciones-basadas-evidencia.pdf`);

// Guías oficiales
export const OMS = norma('Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014', 'https://www.who.int/publications/m/item/trs986-annex2');
export const Q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008', 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf');
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf');

// ISO: solo páginas públicas
export const ISO19011 = norma('International Organization for Standardization. ISO 19011:2026, Guidelines for auditing management systems. 4.ª edición [Internet]. Ginebra: ISO; 2026', 'https://www.iso.org/obp/ui/#iso:std:iso:19011:ed-4:v1:en');
export const APG = norma('ISO, International Accreditation Forum. Auditing Practices Group: guidance on ISO 19011:2018 [Internet]. Ginebra: ISO; 2023', 'https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-ISO_19011_2018.pdf');

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const DU = doi('Du M, Song L, Wang Y, Suo J, Bai Y, Xing Y, et al. Investigation and control of an outbreak of urinary tract infections caused by Burkholderia cepacian-contaminated anesthetic gel. Antimicrob Resist Infect Control. 2021;10(1):1.', '10.1186/s13756-020-00855-x');
export const YU = doi('Yu M, Wang S, Zhong Y, Yuan L, An L, Feng D, et al. A new selective culture medium for isolation of Burkholderia cepacia complex in pharmaceutical industry. Front Microbiol. 2025;16:1631983.', '10.3389/fmicb.2025.1631983');
export const IRUNGU = doi('Irungu BN, Koech LC, Ondicho JM, Keter LK. Quality assessment of selected co-trimoxazole suspension brands marketed in Nairobi County, Kenya. PLoS One. 2021;16(9):e0257625.', '10.1371/journal.pone.0257625');
export const SANNI = doi('Sanni AM, Opalade AA, Shamirian A, Mattson S, Driscoll E, St Martin M, et al. Analytical microscopy techniques using coaxial and oblique illuminations to detect thin glass particulates generated from glass vials for parenteral drug products. Appl Microsc. 2024;54(1):9.', '10.1186/s42649-024-00101-3');
export const BILLAH = doi('Billah MM, Zaman K, Estivariz CF, Snider CJ, Anand A, Hampton LM, et al. Cold-chain adaptability during introduction of inactivated polio vaccine in Bangladesh, 2015. J Infect Dis. 2017;216(suppl 1):S114-21.', '10.1093/infdis/jiw591');
export const JAMBON = doi('Jambon A, Forat M, Marchand C, Morel C, Merienne C, Filali S, et al. Comparing visual inspection methods for parenteral products in hospital pharmacy: between reliability, cost, and operator formation considerations. Eur J Hosp Pharm. 2025;32(6):564-71.', '10.1136/ejhpharm-2024-004143');
export const DJOBET = doi('Djobet MPN, Singhe D, Lohoue J, Kuaban C, Ngogang J, Tambo E. Antiretroviral therapy supply chain quality control and assurance in improving people living with HIV therapeutic outcomes in Cameroon. AIDS Res Ther. 2017;14(1):19.', '10.1186/s12981-017-0147-x');
export const WANG = doi('Wang YC, Tsan CY, Chen MC. Implementation of an automated dispensing cabinet system and its impact on drug administration: longitudinal study. JMIR Form Res. 2021;5(9):e24542.', '10.2196/24542');
export const NEWTON = doi('Newton PN, Green MD, Mildenhall DC, Plançon A, Nettey H, Nyadong L, et al. Poor quality vital anti-malarials in Africa - an urgent neglected public health priority. Malar J. 2011;10:352.', '10.1186/1475-2875-10-352');
